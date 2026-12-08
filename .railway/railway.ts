import { defineRailway, github, group, image, postgres, preserve, project, service, volume } from "railway/iac";

// Archipelago — one Railway project for the whole monorepo.
//
// Support stack (Postgres/Valkey/umami) ported 1:1 from the old `blog` project.
// Secrets stay out of git: portable umami vars are set via CLI after apply
// (preserve() declares ownership without writing values), and DATABASE_URL /
// REDIS_URL are rebuilt against the NEW database credentials once the
// templates generate them.
//
// App services deploy from this repo with explicit workspace-scoped commands
// (single root lockfile — do NOT set a root directory). Custom domains are
// intentionally absent until the Phase 4 cutover.

export default defineRailway(() => {
  const region = "us-east4-eqdc4a";

  // --- support stack (from blog project) ---
  const Postgres = postgres("Postgres", {
    region,
    volume: { allowOnlineResize: true, region, sizeMB: 5000 },
  });
  Postgres.deploy = {
    limitOverride: { containers: { cpu: 2, memoryBytes: 2000000000 } },
    multiRegionConfig: { [region]: { numReplicas: 1 } },
  };
  Postgres.networking = { privateNetworkEndpoint: "postgres", tcpProxies: { "5432": {} } };

  const postgresVolume = volume("postgres-volume", {
    alerts: { usage: { "100": {}, "80": {}, "95": {} } },
    allowOnlineResize: true,
    region,
    sizeMB: 5000,
  });
  const valkeyVolume = volume("valkey-volume", {
    alerts: { usage: { "100": {}, "80": {}, "95": {} } },
    allowOnlineResize: true,
    region,
    sizeMB: 5000,
  });

  const Valkey = service("Valkey", {
    source: image("valkey/valkey:latest"),
    build: { buildEnvironment: "V3", builder: "RAILPACK" },
    start: "/bin/sh -c \"exec docker-entrypoint.sh valkey-server --port ${VALKEY_PORT} --requirepass ${VALKEY_PASSWORD}\"",
    replicas: { [region]: 1 },
    deploy: { limitOverride: { containers: { cpu: 2, memoryBytes: 2000000000 } } },
    networking: { privateNetworkEndpoint: "valkey", tcpProxies: { "6379": {} } },
    volumeMounts: { "/data": valkeyVolume },
    env: {
      VALKEY_HOST: preserve(),
      VALKEY_PASSWORD: preserve(),
      VALKEY_PORT: preserve(),
      VALKEY_PORT: preserve(),
      VALKEY_PUBLIC_HOST: preserve(),
      VALKEY_PUBLIC_PORT: preserve(),
      VALKEY_PUBLIC_URL: preserve(),
      VALKEY_URL: preserve(),
      VALKEY_USER: preserve(),
    },
  });

  const umami = service("umami", {
    source: image("umamisoftware/umami:postgresql-latest"),
    build: { buildEnvironment: "V3", builder: "RAILPACK" },
    healthcheck: "/api/heartbeat",
    replicas: { [region]: 1 },
    deploy: { limitOverride: { containers: { cpu: 2, memoryBytes: 2000000000 } }, sleepApplication: true },
    // Cutover: cdn: { enabled: true } requires a public domain — re-add with the domains.
    env: {
      APP_SECRET: preserve(),
      DATABASE_TYPE: preserve(),
      DATABASE_URL: preserve(),
      HASH_SALT: preserve(),
      HOSTNAME: preserve(),
      HOST_URL: preserve(),
      PRISMA_SCHEMA_DISABLE_ADVISORY_LOCK: preserve(),
      REDIS_URL: preserve(),
    },
  });

  const Umami = group("Umami", [Valkey, Postgres, umami]);

  // --- apps (monorepo) ---
  const poe2Tools = service("poe2-tools", {
    source: github("The-Adult-In-The-Room/archipelago", { branch: "main" }),
    build: {
      buildEnvironment: "V3",
      builder: "RAILPACK",
      buildCommand: "npm run build -w apps/poe2-tools",
    },
    start: "npm run start -w apps/poe2-tools",
    replicas: { [region]: 1 },
    deploy: { limitOverride: { containers: { cpu: 2, memoryBytes: 3000000000 } }, sleepApplication: true },
  });

  const portfolio = service("portfolio", {
    source: github("The-Adult-In-The-Room/archipelago", { branch: "main" }),
    build: {
      buildEnvironment: "V3",
      builder: "RAILPACK",
      buildCommand: "npm run build -w apps/portfolio",
    },
    start: "npm run start -w apps/portfolio",
    replicas: { [region]: 1 },
    deploy: { limitOverride: { containers: { cpu: 2, memoryBytes: 2000000000 } }, sleepApplication: true },
  });

  const blog = service("blog", {
    source: github("The-Adult-In-The-Room/archipelago", { branch: "main" }),
    build: {
      buildEnvironment: "V3",
      builder: "RAILPACK",
      buildCommand: "npm run build -w apps/blog",
    },
    start: "npm run start -w apps/blog",
    replicas: { [region]: 1 },
    deploy: { limitOverride: { containers: { cpu: 2, memoryBytes: 2000000000 } }, sleepApplication: true },
    // Cutover: cdn + domains together ({ domain: "its-giving-winning.com", port: 8080 }).
  });

  const Apps = group("apps", [poe2Tools, portfolio, blog]);

  return project("archipelago", {
    variables: { managed: true },
    resources: [Apps, postgresVolume, valkeyVolume, Umami],
  });
});

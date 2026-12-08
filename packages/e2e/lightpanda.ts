import { CDPServer } from "@lightpanda/browser";
import type { Browser } from "@playwright/test";
import { chromium } from "@playwright/test";

/**
 * Playwright `browser` fixture backed by a per-worker Lightpanda CDP server,
 * on a free port. `CDPServer.launch` waits for readiness and `close()` stops
 * the process.
 *
 * Axe accessibility scans (and other large CDP payloads) can exceed the
 * default 1 MB websocket message limit and kill the connection; pass e.g.
 * `["--cdp-max-message-size", String(16 * 1024 * 1024)]` to raise it.
 */
export function createBrowserFixture(args?: string[]) {
  return async (
    // biome-ignore lint/correctness/noEmptyPattern: Playwright fixture signature requires object destructuring.
    {},
    use: (browser: Browser) => Promise<void>,
  ) => {
    const server = args
      ? await CDPServer.launch({ args })
      : await CDPServer.launch();
    try {
      const browser = await chromium.connectOverCDP(server.wsEndpoint);
      await use(browser);
      await browser.close();
    } finally {
      await server.close();
    }
  };
}

import { render, screen } from "@testing-library/react";
import {
  currencyCategories,
  currencyCategoryLabels,
} from "#/constants/currency";
import CategoryTabs from "./CategoryTabs";

vi.mock("@tanstack/react-router", () =>
  import("#/test-utils/routerMocks").then((m) => m.routerMock),
);

describe("<CategoryTabs />", () => {
  describe("GIVEN the CategoryTabs component is rendered", () => {
    beforeEach(() => {
      render(<CategoryTabs currentLeague="standard" currentType="Currency" />);
    });

    test("THEN the navigation is displayed", () => {
      expect(screen.getByTestId("category-tabs")).toBeDefined();
    });

    test("THEN all category tabs are displayed", () => {
      const tabs = screen.getByTestId("category-tabs");
      expect(tabs.querySelectorAll("a")).toHaveLength(
        currencyCategories.length,
      );
      for (const category of currencyCategories) {
        expect(
          screen.getByText(currencyCategoryLabels[category]),
        ).toBeDefined();
      }
    });
  });

  describe("GIVEN the current category tab", () => {
    test("THEN the active tab has the active styling", () => {
      render(<CategoryTabs currentLeague="standard" currentType="Runes" />);
      const activeTab = screen.getByText("Runes").closest("a");
      expect(activeTab?.className).toContain("bg-primary-a50");
    });

    test("THEN inactive tabs do not have the active styling", () => {
      render(<CategoryTabs currentLeague="standard" currentType="Runes" />);
      const inactiveTab = screen.getByText("Currency").closest("a");
      expect(inactiveTab?.className).not.toContain("bg-primary-a50");
    });
  });

  describe("GIVEN a category tab link", () => {
    test("THEN it replaces history instead of pushing", () => {
      render(<CategoryTabs currentLeague="standard" currentType="Currency" />);
      const tab = screen.getByText("Runes").closest("a");
      expect(tab?.getAttribute("data-replace")).toBe("true");
    });
  });
});

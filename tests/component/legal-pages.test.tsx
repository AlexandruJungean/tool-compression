import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import AccessibilityPage from "@/app/accessibility/page";
import CookiesPage from "@/app/cookies/page";
import LegalNoticePage from "@/app/legal/page";
import PrivacyPage from "@/app/privacy/page";
import TermsPage from "@/app/terms/page";
import { LEGAL } from "@/lib/legal";

const pages = [
  { name: "privacy", Page: PrivacyPage, heading: "Privacy Policy", romanian: "Politica de confidențialitate" },
  { name: "terms", Page: TermsPage, heading: "Terms of Use", romanian: "Termeni de utilizare" },
  { name: "cookies", Page: CookiesPage, heading: "Cookie Policy", romanian: "Politica de cookie-uri" },
  { name: "legal", Page: LegalNoticePage, heading: "Legal Notice", romanian: "Mențiuni legale" },
  {
    name: "accessibility",
    Page: AccessibilityPage,
    heading: "Accessibility Statement",
    romanian: "Declarație de accesibilitate",
  },
] as const;

describe("legal pages", () => {
  for (const { name, Page, heading, romanian } of pages) {
    it(`renders a complete bilingual ${name} document`, () => {
      render(<Page />);
      expect(screen.getByRole("heading", { level: 1, name: heading })).toBeInTheDocument();
      expect(screen.getByRole("heading", { name: romanian })).toBeInTheDocument();
      expect(screen.getAllByText(LEGAL.contactEmail).length).toBeGreaterThan(0);
      expect(screen.getByRole("link", { name: "Sari la varianta în limba română" })).toHaveAttribute(
        "href",
        "#versiunea-romana",
      );
    });
  }
});

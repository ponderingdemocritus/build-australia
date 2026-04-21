import { readFileSync } from "node:fs";
import { fileURLToPath } from "node:url";
import { dirname, resolve } from "node:path";

const __dirname = dirname(fileURLToPath(import.meta.url));
const headerSource = readFileSync(
  resolve(__dirname, "../src/components/Header.astro"),
  "utf8",
);

test("navbar logo renders in a fixed-size contain box", () => {
  const logoLink = headerSource.match(
    /<a[^>]*aria-label="Build Australia home"[\s\S]*?<\/a>/,
  )?.[0];

  expect(logoLink).toBeDefined();
  expect(logoLink).toContain("w-12 h-[38px]");
  expect(logoLink).toContain("object-contain");
  expect(logoLink).not.toContain("object-cover");
  expect(logoLink).not.toMatch(/\bml-(5|10)\b/);
});

test("header action buttons use the same fixed height", () => {
  const hrefIndex = headerSource.indexOf('href="/get-involved"');
  const linkStart = headerSource.lastIndexOf("<a", hrefIndex);
  const linkEnd = headerSource.indexOf("</a", hrefIndex);
  const getInvolvedLink =
    hrefIndex >= 0 && linkStart >= 0 && linkEnd >= 0
      ? headerSource.slice(linkStart, linkEnd)
      : undefined;

  expect(getInvolvedLink).toBeDefined();
  expect(getInvolvedLink).toContain("h-[38px]");
  expect(getInvolvedLink).toContain("items-center");
  expect(getInvolvedLink).not.toContain("h-fit");
  expect(getInvolvedLink).not.toContain("py-[14px]");
});

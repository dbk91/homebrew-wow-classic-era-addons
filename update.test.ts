import { expect, test } from "bun:test";
import { ADDONS, FLAVORS } from "./addons.ts";
import { assertSafe, parseInterfaces, parseVersion, renderCask } from "./update.ts";

test("parseVersion strips tag prefixes only", () => {
  expect(parseVersion("v4.11.48")).toBe("4.11.48");
  expect(parseVersion("1.4.61")).toBe("1.4.61");
  expect(parseVersion("bundle/v12.23.1+v1.1.20")).toBe("12.23.1+v1.1.20");
});

test("parseInterfaces reads comma-separated numbers", () => {
  expect(parseInterfaces("## Title: X 99999\r\n## Interface: 11509, 16001\r\n")).toEqual(["11509", "16001"]);
});

test("flavors match only their own interface numbers", () => {
  const match = (n: string) => Object.entries(FLAVORS).filter(([, f]) => f.interface.test(n)).map(([k]) => k);
  expect(match("16001")).toEqual(["forever"]);
  expect(match("11509")).toEqual(["classic-era"]);
  expect(match("50504")).toEqual(["classic"]);
  expect(match("120107")).toEqual(["retail"]);
});

test("assertSafe rejects Ruby interpolation and quotes", () => {
  expect(() => assertSafe("#{system('id')}")).toThrow();
  expect(() => assertSafe('a"b')).toThrow();
});

test("renderCask targets the flavor's AddOns folder", () => {
  const cask = renderCask(ADDONS[0]!, "forever", "1.2", "abc", "https://x.test/v1.2/A-1.2.zip", ["A"]);
  expect(cask).toContain('url "https://x.test/v#{version}/A-#{version}.zip"');
  expect(cask).toContain('addons_dir = "/Applications/World of Warcraft/_forever_/Interface/AddOns"');
  expect(cask).toContain('artifact "A", target: "#{addons_dir}/A"');
});

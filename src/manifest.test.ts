import { describe, expect, it } from "vitest";
import { readFileSync } from "node:fs";

interface ExtensionManifest {
  manifest_version: number;
  name: string;
  permissions?: string[];
  host_permissions?: string[];
  icons?: Record<string, string>;
  background?: {
    service_worker?: string;
    type?: string;
  };
  action?: {
    default_popup?: string;
    default_icon?: Record<string, string>;
  };
}

function readManifest(): ExtensionManifest {
  const raw = readFileSync(
    "public/manifest.json",
    "utf8"
  ).replace(/^\uFEFF/, "");

  return JSON.parse(raw) as ExtensionManifest;
}

describe("extension manifest", () => {
  it("uses Manifest V3", () => {
    const manifest = readManifest();

    expect(manifest.manifest_version).toBe(3);
  });

  it("keeps the expected extension permissions", () => {
    const manifest = readManifest();

    expect(new Set(manifest.permissions)).toEqual(
      new Set([
        "activeTab",
        "scripting",
        "webRequest",
        "storage"
      ])
    );
  });

  it("keeps host permissions scoped to normal web pages", () => {
    const manifest = readManifest();

    expect(new Set(manifest.host_permissions)).toEqual(
      new Set([
        "http://*/*",
        "https://*/*"
      ])
    );
  });

  it("defines the background service worker", () => {
    const manifest = readManifest();

    expect(manifest.background).toEqual({
      service_worker: "background.js",
      type: "module"
    });
  });

  it("defines the popup entrypoint", () => {
    const manifest = readManifest();

    expect(manifest.action?.default_popup).toBe("index.html");
  });
  it("defines extension and toolbar icons", () => {
    const manifest = readManifest();
    const expectedIcons = {
      "16": "icons/icon16.png",
      "32": "icons/icon32.png",
      "48": "icons/icon48.png",
      "128": "icons/icon128.png"
    };

    expect(manifest.icons).toEqual(expectedIcons);
    expect(manifest.action?.default_icon).toEqual(expectedIcons);
  });
});

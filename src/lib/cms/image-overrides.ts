import "server-only";
import fs from "node:fs";
import path from "node:path";
import { configured, laravel } from "./server";

export const imageOverridesFile = path.join(process.cwd(), "src/data/website/images.json");

export function readLocalImageOverrides(): Record<string, string> {
  try {
    return JSON.parse(fs.readFileSync(imageOverridesFile, "utf8"));
  } catch {
    return {};
  }
}

export async function readImageOverrides(): Promise<Record<string, string>> {
  const local = readLocalImageOverrides();
  if (!configured()) return local;
  try {
    const response = await laravel("/images");
    if (response.ok) return { ...await response.json(), ...local };
  } catch {
    // Existing local assignments still work when Laravel is unavailable.
  }
  return local;
}

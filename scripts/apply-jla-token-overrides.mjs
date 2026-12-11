#!/usr/bin/env node
// Applies the JLA Asociados brand after the upstream DS token export.
// Keeping this in the regeneration path prevents a DS update restoring violet.
import { readFileSync, writeFileSync } from "node:fs"
import { dirname, join, resolve } from "node:path"
import { fileURLToPath, pathToFileURL } from "node:url"

const ROOT = join(dirname(fileURLToPath(import.meta.url)), "..")
export const JLA_TOKENS_OUT = resolve(ROOT, "packages/app/src/components/ui/teros-tokens.ts")

export function applyJlaTokenOverrides(file = JLA_TOKENS_OUT) {
  let source = readFileSync(file, "utf8")
  const replacements = new Map([
    ["#FAF9FC", "#FAF8F5"],
    ["#F2F0F7", "#F5F5F7"],
    ["#E5DFEF", "#E6E6E6"],
    ["#CFC5E2", "#C9C9CE"],
    ["#968FA7", "#666666"],
    ["#797386", "#666666"],
    ["#575263", "#666666"],
    ["#342F3D", "#2F2F41"],
    ["#201C27", "#141414"],
    ["#3E3849", "#2F2F41"],
    ["#E7DCFF", "#FCE9E9"],
    ["#9C6BFF", "#D99726"],
    ["#6F27FF", "#D42129"],
    ["#1C0252", "#BB1B36"],
    ["rgba(111,39,255", "rgba(212,33,41"],
    ["rgba(156,107,255", "rgba(217,151,38"],
  ])
  for (const [from, to] of replacements) source = source.replaceAll(from, to)
  source = source.replace('"700": "#666666"', '"700": "#2F2F41"')
  source = source.replace('"text2": "#2F2F41"', '"text2": "#666666"')

  source = source.replace(
    /const OVERRIDE: Record<string, string> = \{[\s\S]*?\};/,
    `const OVERRIDE: Record<string, string> = {
    [palette.purple["200"].toUpperCase()]: "#141414",
    [palette.purple["300"].toUpperCase()]: "#FFFFFF",
    [palette.purple["500"].toUpperCase()]: "#FFFFFF",
  };`,
  )
  if (!source.includes("// JLA Asociados overrides are applied")) {
    source = source.replace(
      "// The token bridge the Teros app reads:",
      "// JLA Asociados overrides are applied by scripts/apply-jla-token-overrides.mjs.\n// The token bridge the Teros app reads:",
    )
  }
  writeFileSync(file, source)
}

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) {
  applyJlaTokenOverrides()
}

#!/usr/bin/env node
// Builds the inline Font Awesome subset in style.css from the icons used in
// snippets/webnav.jsx. Run `npm run icons` after adding or changing icons;
// CI runs `npm run icons:check` to catch a stale subset.
import { mkdir, readFile, writeFile } from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";
import subsetFont from "subset-font";

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const FA_VERSION = "7.3.1";
const CACHE_DIR = path.join(ROOT, "scripts", ".cache", `fontawesome-${FA_VERSION}`);
const MARKUP_PATH = path.join(ROOT, "snippets", "webnav.jsx");
const STYLE_PATH = path.join(ROOT, "style.css");
const START_MARKER = "/* FA-SUBSET:START */";
const END_MARKER = "/* FA-SUBSET:END */";
const FALLBACK_ICON = "link";
const CDN = `https://cdn.jsdelivr.net/npm/@fortawesome/fontawesome-free@${FA_VERSION}`;

const FAMILIES = {
  "fa-solid": {
    file: "fa-solid-900.woff2",
    url: `${CDN}/webfonts/fa-solid-900.woff2`,
    family: "Font Awesome 7 Free",
    weight: 900,
  },
  "fa-brands": {
    file: "fa-brands-400.woff2",
    url: `${CDN}/webfonts/fa-brands-400.woff2`,
    family: "Font Awesome 7 Brands",
    weight: 400,
  },
  "fa-regular": {
    file: "fa-regular-400.woff2",
    url: `${CDN}/webfonts/fa-regular-400.woff2`,
    family: "Font Awesome 7 Free",
    weight: 400,
  },
};
const FAMILY_CLASSES = Object.keys(FAMILIES);
const UTILITY_CLASSES = new Set([
  "fa-fw", "fa-width-auto", "fa-width-fixed", "fa-ul", "fa-li", "fa-border",
  "fa-pull-left", "fa-pull-right", "fa-pull-start", "fa-pull-end", "fa-spin",
  "fa-spin-reverse", "fa-spin-pulse", "fa-pulse", "fa-beat", "fa-bounce",
  "fa-fade", "fa-shake", "fa-flip", "fa-flip-horizontal", "fa-flip-vertical",
  "fa-rotate-90", "fa-rotate-180", "fa-rotate-270", "fa-inverse", "fa-2xs",
  "fa-xs", "fa-sm", "fa-lg", "fa-xl", "fa-2xl",
]);
const checkOnly = process.argv.includes("--check");

function fail(message) {
  console.error(`build-icons: ${message}`);
  process.exit(1);
}

async function fetchCached(name, url) {
  const cachePath = path.join(CACHE_DIR, name);
  try {
    return await readFile(cachePath);
  } catch {
    const response = await fetch(url);
    if (!response.ok) fail(`failed to download ${url} (${response.status})`);
    const buffer = Buffer.from(await response.arrayBuffer());
    await mkdir(CACHE_DIR, { recursive: true });
    await writeFile(cachePath, buffer);
    return buffer;
  }
}

function splitRules(css) {
  const rules = [];
  let depth = 0;
  let start = 0;
  for (let i = 0; i < css.length; i++) {
    if (css[i] === "{") depth++;
    else if (css[i] === "}") {
      depth--;
      if (depth === 0) {
        rules.push(css.slice(start, i + 1));
        start = i + 1;
      }
    }
  }
  return rules;
}

function parseIconRules(css) {
  const rules = new Map();
  const source = css.replace(/\/\*[\s\S]*?\*\//g, "");
  for (const rule of splitRules(source)) {
    const match = /^([^{}]+)\{--fa:"([^"]*)"\}$/.exec(rule.trim());
    if (!match) continue;
    for (const selector of match[1].split(",")) {
      const classMatch = /^\.fa-([a-z0-9-]+)$/.exec(selector.trim());
      if (classMatch) rules.set(classMatch[1], match[2]);
    }
  }
  return rules;
}

function valueToCodePoints(value) {
  const codePoints = [];
  for (let i = 0; i < value.length; i++) {
    if (value[i] === "\\") {
      let hex = "";
      let j = i + 1;
      while (j < value.length && hex.length < 6 && /[0-9a-fA-F]/.test(value[j])) {
        hex += value[j];
        j++;
      }
      if (!hex) {
        codePoints.push(value.codePointAt(j));
        i = j;
        continue;
      }
      if (j < value.length && /\s/.test(value[j])) j++;
      codePoints.push(parseInt(hex, 16));
      i = j - 1;
    } else {
      const codePoint = value.codePointAt(i);
      codePoints.push(codePoint);
      if (codePoint > 0xffff) i++;
    }
  }
  return codePoints;
}

function isUtilityClass(token) {
  return UTILITY_CLASSES.has(token) || /^fa-(?:\d+x|rotate-\d+|flip-.*)$/.test(token);
}

function extractUsages(markup) {
  const usages = new Map();
  let count = 0;
  for (const match of markup.matchAll(/<i\b[^>]*\bclass="([^"]+)"[^>]*>/g)) {
    const tokens = match[1].split(/\s+/).filter(Boolean);
    const family = tokens.find((token) => FAMILY_CLASSES.includes(token));
    if (!family) {
      if (tokens.some((token) => token.startsWith("fa-"))) {
        fail(`icon <i> is missing a fa-solid/fa-brands/fa-regular class: ${match[0]}`);
      }
      continue;
    }
    const iconTokens = tokens.filter(
      (token) =>
        token.startsWith("fa-") && !FAMILY_CLASSES.includes(token) && !isUtilityClass(token)
    );
    if (iconTokens.length !== 1) {
      fail(`expected exactly one icon class in ${match[0]}, found ${iconTokens.length}`);
    }
    const icon = iconTokens[0].slice(3);
    if (!usages.has(icon)) usages.set(icon, new Set());
    usages.get(icon).add(family);
    count++;
  }
  return { usages, count };
}

const [cssBuffer, metadataBuffer] = await Promise.all([
  fetchCached("all.min.css", `${CDN}/css/all.min.css`),
  fetchCached(
    "icons.json",
    `https://raw.githubusercontent.com/FortAwesome/Font-Awesome/${FA_VERSION}/metadata/icons.json`
  ),
]);
const iconRules = parseIconRules(cssBuffer.toString("utf8"));
const metadata = JSON.parse(metadataBuffer.toString("utf8"));
const aliasMap = new Map();
for (const [name, entry] of Object.entries(metadata)) {
  for (const alias of (entry.aliases && entry.aliases.names) || []) {
    aliasMap.set(alias, name);
  }
}

const markup = await readFile(MARKUP_PATH, "utf8");
const { usages, count } = extractUsages(markup);
if (usages.size === 0) fail("no Font Awesome icons found in snippets/webnav.jsx");

const warnings = [];
const familyCodePoints = new Map(FAMILY_CLASSES.map((family) => [family, new Set()]));

for (const [icon, families] of usages) {
  const cssValue = iconRules.get(icon);
  if (cssValue === undefined) {
    fail(`unknown Font Awesome icon "${icon}"; it has no rule in Font Awesome Free ${FA_VERSION}`);
  }
  const canonical = metadata[icon] ? icon : aliasMap.get(icon);
  const entry = canonical ? metadata[canonical] : undefined;
  if (!entry) {
    fail(`unknown Font Awesome icon "${icon}"; it is not part of Font Awesome Free ${FA_VERSION}`);
  }
  const codePoints = valueToCodePoints(cssValue);
  for (const family of families) {
    for (const codePoint of codePoints) familyCodePoints.get(family).add(codePoint);
    if (!entry.styles.includes(family.slice(3))) {
      warnings.push(
        `${family} fa-${icon} is not available in Font Awesome Free ${FA_VERSION} (available: ${entry.styles.join(", ")}); keeping the rule so rendering stays unchanged`
      );
    }
  }
}

const fallbackValue = iconRules.get(FALLBACK_ICON);
if (fallbackValue === undefined) fail(`fallback icon "${FALLBACK_ICON}" is missing from Font Awesome CSS`);
for (const codePoint of valueToCodePoints(fallbackValue)) {
  for (const set of familyCodePoints.values()) set.add(codePoint);
}

const fontData = {};
for (const [family, config] of Object.entries(FAMILIES)) {
  const original = await fetchCached(config.file, config.url);
  const text = [...familyCodePoints.get(family)]
    .sort((a, b) => a - b)
    .map((codePoint) => String.fromCodePoint(codePoint))
    .join("");
  const subset = await subsetFont(original, text, { targetFormat: "woff2" });
  fontData[family] = {
    base64: Buffer.from(subset).toString("base64"),
    originalBytes: original.length,
    subsetBytes: subset.length,
  };
}

const sortedIcons = [...usages.keys()].sort();
const baseRule =
  '.fa,.fa-brands,.fa-classic,.fa-regular,.fa-solid,.fab,.far,.fas{--_fa-family:var(--fa-family,var(--fa-style-family,"Font Awesome 7 Free"));-webkit-font-smoothing:antialiased;-moz-osx-font-smoothing:grayscale;display:var(--fa-display,inline-block);font-family:var(--_fa-family);font-feature-settings:normal;font-style:normal;font-synthesis:none;font-variant:normal;font-weight:var(--fa-style,900);line-height:1;text-align:center;text-rendering:auto;width:var(--fa-width,1.25em)}';
const fallbackRule = `var(--fa,"${fallbackValue}")`;

const block = [
  START_MARKER,
  `/* Font Awesome Free ${FA_VERSION} subset — generated by scripts/build-icons.mjs from snippets/webnav.jsx. Do not edit by hand.`,
  `   License: https://fontawesome.com/license/free (Icons: CC BY 4.0, Fonts: SIL OFL 1.1, Code: MIT License). */`,
  ...FAMILY_CLASSES.map((family) => {
    const config = FAMILIES[family];
    return `@font-face{font-family:"${config.family}";font-style:normal;font-weight:${config.weight};font-display:block;src:url(data:font/woff2;base64,${fontData[family].base64}) format("woff2")}`;
  }),
  `:host,:root{--fa-family-brands:"Font Awesome 7 Brands";--fa-family-classic:"Font Awesome 7 Free"}`,
  baseRule,
  `.fa-brands{--fa-family:var(--fa-family-brands);--fa-style:400}`,
  `.fa-regular{--fa-style:400}`,
  `.fa-solid{--fa-style:900}`,
  `:is(.fa-solid,.fa-regular,.fa-brands):before{content:${fallbackRule}/""}`,
  `@supports not (content:""/""){:is(.fa-solid,.fa-regular,.fa-brands):before{content:${fallbackRule}}}`,
  ...sortedIcons.map((icon) => `.fa-${icon}{--fa:"${iconRules.get(icon)}"}`),
  END_MARKER,
].join("\n");

const style = await readFile(STYLE_PATH, "utf8");
const startIndex = style.indexOf(START_MARKER);
const endIndex = style.indexOf(END_MARKER);

for (const warning of warnings) console.warn(`build-icons: warning: ${warning}`);

if (startIndex === -1 || endIndex === -1 || endIndex < startIndex) {
  fail(`style.css is missing the ${START_MARKER} / ${END_MARKER} markers`);
}

if (checkOnly) {
  const current = style.slice(startIndex, endIndex + END_MARKER.length).replace(/\r\n/g, "\n");
  if (current !== block) {
    const currentIcons = new Set(
      [...current.matchAll(/\.fa-([a-z0-9-]+)\{--fa:/g)].map((match) => match[1])
    );
    const expectedIcons = new Set(sortedIcons);
    const missing = sortedIcons.filter((icon) => !currentIcons.has(icon));
    const stale = [...currentIcons].filter((icon) => !expectedIcons.has(icon));
    console.error("build-icons: style.css icon subset is out of date. Run `npm run icons` to regenerate it.");
    if (missing.length) console.error(`  new icons: ${missing.join(", ")}`);
    if (stale.length) console.error(`  removed icons: ${stale.join(", ")}`);
    process.exit(1);
  }
  console.log(
    `build-icons: up to date (${usages.size} icons across ${count} uses, inline fonts ${Math.round(
      Object.values(fontData).reduce((sum, item) => sum + item.subsetBytes, 0) / 1024
    )} KB)`
  );
} else {
  const updated = style.slice(0, startIndex) + block + style.slice(endIndex + END_MARKER.length);
  await writeFile(STYLE_PATH, updated);
  const originalBytes = Object.values(fontData).reduce((sum, item) => sum + item.originalBytes, 0);
  const subsetBytes = Object.values(fontData).reduce((sum, item) => sum + item.subsetBytes, 0);
  console.log(
    `build-icons: wrote ${usages.size} icons across ${count} uses to style.css ` +
      `(fonts ${Math.round(originalBytes / 1024)} KB -> ${Math.round(subsetBytes / 1024)} KB)`
  );
}

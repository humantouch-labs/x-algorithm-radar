#!/usr/bin/env node
import fs from "node:fs";
import { lintDraft } from "../lib/linter.mjs";

const args = process.argv.slice(2);
let mode = "post";
let asJson = false;
let filePath = "";
const rest = [];

for (let i = 0; i < args.length; i++) {
  const a = args[i];
  if (a === "--reply" || a === "-r") mode = "reply";
  else if (a === "--post" || a === "-p") mode = "post";
  else if (a === "--json") asJson = true;
  else if (a === "--file" || a === "-f") filePath = args[++i] || "";
  else if (a === "--help" || a === "-h") {
    console.log("Usage: x-lint [--post|--reply] [--json] [--file draft.txt] [text...]");
    process.exit(0);
  } else rest.push(a);
}

let text = "";
if (filePath) text = fs.readFileSync(filePath, "utf8");
else if (rest.length) text = rest.join(" ");
else if (!process.stdin.isTTY) text = fs.readFileSync(0, "utf8");

if (!text.trim()) {
  console.error("Provide draft text via argument, --file, or stdin. Run with --help for usage.");
  process.exit(1);
}

const res = lintDraft(text, { mode });
if (asJson) {
  console.log(JSON.stringify(res, null, 2));
  process.exit(0);
}

console.log(`\nX-Algorithm Pre-Flight Lint (${res.mode.toUpperCase()})`);
console.log(`Score: ${res.score}/100 (Grade ${res.grade}) | ${res.stats.chars} chars, ${res.stats.lines} paragraphs, ${res.stats.urls} URLs, ${res.stats.hashtags} hashtags\n`);

if (res.issues.length) {
  console.log("Findings:");
  for (const it of res.issues) {
    console.log(`  [${it.severity.toUpperCase()} -${it.weight}] ${it.enTitle} / ${it.zhTitle}`);
    console.log(`    -> ${it.enFix}`);
    if (it.matches.length) console.log(`    -> Matched: ${it.matches.join(", ")}`);
  }
  console.log("");
} else {
  console.log("Zero algorithm red flags found.\n");
}
if (res.passes.length) {
  console.log("Passed checks:");
  for (const p of res.passes) console.log(`  [OK] ${p.enText}`);
}

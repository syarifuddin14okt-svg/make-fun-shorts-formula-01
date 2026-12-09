// Best AI Shorts Formula — Lock Hook, Caption & Retention
// Revision: first draft ran long, so prose was cut to labelled fragments
// (HOOK/CAP/BEATS/TOOLS/SERIES) to fit every lock inside 280 characters.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LIMIT = 280;
const entry = "30s HOOK0-2s:[06:00 alarm, wallet moved]+'AI farmed while I slept—one thing broke';CAP:3-5w,42px bold,yellow key#,safe-zone,word-pop;BEATS:2-8 02:00 claim,8-16 03:30 swap,16-24 05:00 fail,24-30 balance+tomorrow?;TOOLS:CapCut9:16,autoCap,0.3s cuts,-14LUFS;SERIES:ledger+loop→next";

if (!entry.trim()) throw new Error("entry must not be blank");
const count = [...entry].length;
if (count > LIMIT) throw new Error(`entry is ${count} chars, limit is ${LIMIT}`);

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), entry, "utf8");
console.log(`entry.txt written: ${count}/${LIMIT} characters`);

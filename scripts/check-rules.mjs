#!/usr/bin/env node
/**
 * Zero-dependency linter for Shadowrocket (.conf) and Loon (.list / .plugin) rule files.
 * Checks syntax validity and catches duplicate rules.
 *
 * Usage: node scripts/check-rules.mjs shadowrocket/lazy-ai-adblock.conf loon/ai-streaming-rules.list
 */
import fs from 'node:fs';

const VALID_TYPES = new Set([
  'DOMAIN',
  'DOMAIN-SUFFIX',
  'DOMAIN-KEYWORD',
  'IP-CIDR',
  'IP-CIDR6',
  'GEOIP',
  'USER-AGENT',
  'URL-REGEX',
  'FINAL',
]);

const files = process.argv.slice(2);
if (files.length === 0) {
  console.error('Usage: node scripts/check-rules.mjs <file1> [file2 ...]');
  process.exit(1);
}

let hasError = false;
for (const file of files) {
  const lines = fs.readFileSync(file, 'utf8').split(/\r?\n/);
  const isSectioned = file.endsWith('.conf') || file.endsWith('.plugin');
  let inRules = !isSectioned;
  const seen = new Set();
  let count = 0;

  lines.forEach((raw, idx) => {
    const line = raw.trim();
    if (!line || line.startsWith('#') || line.startsWith(';')) return;
    if (line.startsWith('[') && line.endsWith(']')) {
      inRules = line.toLowerCase() === '[rule]';
      return;
    }
    if (!inRules) return;

    const parts = line.split(',').map((s) => s.trim());
    const type = parts[0];
    if (!VALID_TYPES.has(type)) {
      console.error(`[ERR] ${file}:${idx + 1} unknown rule type "${type}"`);
      hasError = true;
      return;
    }
    const key = `${type}:${parts[1] || ''}`.toLowerCase();
    if (seen.has(key)) {
      console.error(`[ERR] ${file}:${idx + 1} duplicate rule "${line}"`);
      hasError = true;
      return;
    }
    seen.add(key);
    count++;
  });

  console.log(`[PASS] ${file}: ${count} valid unique rules checked.`);
}

if (hasError) process.exit(1);

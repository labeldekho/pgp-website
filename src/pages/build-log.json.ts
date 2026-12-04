import type { APIRoute } from 'astro';
import { loadContent } from '../content/loader';

export const GET: APIRoute = () => {
  const { buildLog } = loadContent();

  const skippedCount = buildLog.skipped.length;
  const tabSummary = Object.entries(buildLog.tabs)
    .map(([tab, s]) => `${tab}: ${s.accepted}/${s.total}`)
    .join(', ');

  console.log(`\n[pgp-build-log] ${buildLog.timestamp}`);
  console.log(`  Tabs: ${tabSummary}`);
  if (skippedCount > 0) {
    console.log(`  ⚠ ${skippedCount} row(s) skipped:`);
    for (const s of buildLog.skipped) {
      console.log(`    ${s.tab} row ${s.row}: ${s.reasons.join('; ')}`);
    }
  } else {
    console.log(`  ✓ All rows valid\n`);
  }

  return new Response(JSON.stringify(buildLog, null, 2), {
    headers: { 'Content-Type': 'application/json' },
  });
};

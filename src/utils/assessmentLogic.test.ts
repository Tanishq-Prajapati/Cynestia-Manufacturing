import test from 'node:test';
import assert from 'node:assert/strict';
import {
  buildAssessmentScopePreview,
  filterCapabilities,
  filterInsightsByCategory,
} from './assessmentLogic';

test('filterCapabilities returns all 10 areas when query is empty and horizon is All', () => {
  const results = filterCapabilities('', 'All');
  assert.equal(results.length, 10);
});

test('filterCapabilities narrows results by keyword and horizon', () => {
  const byQuery = filterCapabilities('procurement', 'All');
  assert.ok(byQuery.length >= 1);
  assert.ok(byQuery.some((item) => item.id === 'procurement-supply-chain'));

  const byUniqueQuery = filterCapabilities('supply chain', 'All');
  assert.equal(byUniqueQuery.length, 1);
  assert.equal(byUniqueQuery[0].id, 'procurement-supply-chain');

  const byHorizon = filterCapabilities('', 'Longer-Term');
  assert.ok(byHorizon.length >= 2);
  assert.ok(byHorizon.every((item) => item.horizonFit === 'Longer-Term'));
});

test('filterInsightsByCategory filters articles accurately', () => {
  const all = filterInsightsByCategory('All');
  assert.equal(all.length, 4);

  const strategyOnly = filterInsightsByCategory('Operational Strategy');
  assert.equal(strategyOnly.length, 1);
  assert.equal(
    strategyOnly[0].slug,
    'diagnosis-before-technology-in-manufacturing'
  );
});

test('buildAssessmentScopePreview sequences selected areas across horizons', () => {
  const preview = buildAssessmentScopePreview({
    selectedCapabilityIds: [
      'operational-efficiency',
      'procurement-supply-chain',
      'systems-integration',
    ],
    primaryFriction: 'handoffs',
    disruptionTolerance: 'low',
  });

  assert.equal(preview.selectedCount, 3);
  assert.equal(preview.sequencedHorizons.length, 3);
  assert.equal(preview.sequencedHorizons[0].horizon, 'Immediate');
  assert.equal(preview.sequencedHorizons[1].horizon, 'Medium-Term');
  assert.equal(preview.sequencedHorizons[2].horizon, 'Longer-Term');
  assert.ok(preview.investigationTracks.length > 0);
  assert.match(preview.primaryAuditAngle, /handoff/i);
});

test('buildAssessmentScopePreview provides fallback tracks when nothing is selected', () => {
  const preview = buildAssessmentScopePreview({
    selectedCapabilityIds: [],
    primaryFriction: 'manual-work',
    disruptionTolerance: 'moderate',
  });

  assert.equal(preview.selectedCount, 0);
  assert.ok(preview.sequencedHorizons.length >= 1);
  assert.ok(preview.investigationTracks.length > 0);
});

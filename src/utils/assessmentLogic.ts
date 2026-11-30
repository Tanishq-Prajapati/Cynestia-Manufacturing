import {
  CAPABILITY_AREAS,
  INSIGHT_ARTICLES,
  type CapabilityArea,
  type InsightArticle,
} from '../data/siteContent';

export interface AssessmentInput {
  selectedCapabilityIds: string[];
  primaryFriction: 'handoffs' | 'manual-work' | 'visibility' | 'capacity';
  disruptionTolerance: 'low' | 'moderate' | 'comprehensive';
}

export interface SequencedRecommendation {
  horizon: 'Immediate' | 'Medium-Term' | 'Longer-Term';
  horizonLabel: string;
  items: CapabilityArea[];
  focusGuidance: string;
}

export interface AssessmentPlanPreview {
  selectedCount: number;
  investigationTracks: string[];
  sequencedHorizons: SequencedRecommendation[];
  primaryAuditAngle: string;
}

export function filterCapabilities(
  query: string,
  horizonFilter: 'All' | 'Immediate' | 'Medium-Term' | 'Longer-Term'
): CapabilityArea[] {
  const normalizedQuery = query.trim().toLowerCase();

  return CAPABILITY_AREAS.filter((area) => {
    const matchesHorizon =
      horizonFilter === 'All' || area.horizonFit === horizonFilter;

    if (!matchesHorizon) {
      return false;
    }

    if (!normalizedQuery) {
      return true;
    }

    const searchable = [
      area.title,
      area.summary,
      area.underlyingChallenge,
      ...area.inefficienciesToInvestigate,
      ...area.improvementOpportunities,
    ]
      .join(' ')
      .toLowerCase();

    return searchable.includes(normalizedQuery);
  });
}

export function filterInsightsByCategory(
  category: 'All' | InsightArticle['category']
): InsightArticle[] {
  if (category === 'All') {
    return INSIGHT_ARTICLES;
  }
  return INSIGHT_ARTICLES.filter((article) => article.category === category);
}

export function buildAssessmentScopePreview(
  input: AssessmentInput
): AssessmentPlanPreview {
  const selectedAreas = CAPABILITY_AREAS.filter((area) =>
    input.selectedCapabilityIds.includes(area.id)
  );

  const effectiveAreas =
    selectedAreas.length > 0 ? selectedAreas : [CAPABILITY_AREAS[0], CAPABILITY_AREAS[1]];

  const frictionAngleMap: Record<AssessmentInput['primaryFriction'], string> = {
    handoffs:
      'Audit prioritizes inter-departmental handoff criteria, approval queues, and schedule release readiness.',
    'manual-work':
      'Audit prioritizes eliminating duplicate data entry, spreadsheet workarounds, and manual document handling.',
    visibility:
      'Audit prioritizes connecting floor status, inventory accuracy, and job-costing visibility for leadership.',
    capacity:
      'Audit prioritizes work-center constraints, changeover staging, and hidden schedule bottlenecks.',
  };

  const immediateItems = effectiveAreas.filter(
    (a) => a.horizonFit === 'Immediate'
  );
  const mediumItems = effectiveAreas.filter(
    (a) => a.horizonFit === 'Medium-Term'
  );
  const longerItems = effectiveAreas.filter(
    (a) => a.horizonFit === 'Longer-Term'
  );

  const sequencedHorizons: SequencedRecommendation[] = [];

  if (immediateItems.length > 0) {
    sequencedHorizons.push({
      horizon: 'Immediate',
      horizonLabel: 'Horizon 01 — Immediate Operational Relief',
      items: immediateItems,
      focusGuidance:
        input.disruptionTolerance === 'low'
          ? 'Targeted workflow adjustments and manual-work reduction with minimal floor disruption.'
          : 'Rapid stabilization of high-friction daily workflows to free team bandwidth early.',
    });
  }

  if (mediumItems.length > 0) {
    sequencedHorizons.push({
      horizon: 'Medium-Term',
      horizonLabel: 'Horizon 02 — Structural Process & Planning Alignment',
      items: mediumItems,
      focusGuidance:
        'Cross-functional scheduling, supplier coordination, and capacity cadence improvements.',
    });
  }

  if (longerItems.length > 0) {
    sequencedHorizons.push({
      horizon: 'Longer-Term',
      horizonLabel: 'Horizon 03 — Systems Integration & Scalable Architecture',
      items: longerItems,
      focusGuidance:
        input.disruptionTolerance === 'comprehensive'
          ? 'Coordinated systems integration, custom internal tools, and unified operational data pipelines.'
          : 'Phased systems connectivity layered cleanly atop stabilized workflows.',
    });
  }

  const investigationTracks = Array.from(
    new Set(
      effectiveAreas.flatMap((area) => area.inefficienciesToInvestigate.slice(0, 2))
    )
  ).slice(0, 6);

  return {
    selectedCount: selectedAreas.length,
    investigationTracks,
    sequencedHorizons,
    primaryAuditAngle: frictionAngleMap[input.primaryFriction],
  };
}

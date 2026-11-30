export interface OperationalChallenge {
  id: string;
  index: string;
  title: string;
  symptom: string;
  operationalImplication: string;
  relatedCapabilityId: string;
}

export interface MethodologyStage {
  stageNumber: string;
  id: string;
  title: string;
  shortTitle: string;
  principle: string;
  summary: string;
  whatWeExamine: string[];
  outcome: string;
}

export interface CapabilityArea {
  id: string;
  index: string;
  title: string;
  shortLabel: string;
  summary: string;
  underlyingChallenge: string;
  whyItMatters: string;
  inefficienciesToInvestigate: string[];
  improvementOpportunities: string[];
  implementationApproach: string;
  horizonFit: 'Immediate' | 'Medium-Term' | 'Longer-Term';
}

export interface InsightArticle {
  slug: string;
  title: string;
  subtitle: string;
  category:
    | 'Operational Strategy'
    | 'Process & Productivity'
    | 'Systems & Integration'
    | 'Practical AI in Manufacturing';
  readingTime: string;
  dateLabel: string;
  summary: string;
  marginNote: string;
  keyTakeaways: string[];
  paragraphs: string[];
}

export const FIRM_CONTACT = {
  brandName: 'Cynestia',
  email: 'tanishq@cynestia.com',
  linkedinUrl: 'https://www.linkedin.com/in/tanishqprajapati/',
  linkedinLabel: 'LinkedIn — Tanishq Prajapati',
  focusRegion: 'United States Manufacturing',
};

export const IMAGE_ASSETS = {
  heroFacility: {
    src: '/src/assets/images/hero_manufacturing_architecture_1796032048780.jpg',
    alt: 'Modern precision manufacturing plant interior with natural clerestory daylight, orderly machining bays, and steel structural columns',
    caption: 'Fig. 01 — Structured floor layout and unobstructed material flow inside a precision production facility.',
  },
  executiveReview: {
    src: '/src/assets/images/operations_executive_review_1796032049266.jpg',
    alt: 'Manufacturing operations leaders reviewing production workflow diagrams at an oak table overlooking a plant floor',
    caption: 'Fig. 02 — Operational diagnosis begins by mapping actual departmental workflows alongside plant leadership.',
  },
  precisionWorkstation: {
    src: '/src/assets/images/precision_fabrication_floor_1796032049616.jpg',
    alt: 'Precision machined metal components and inspection calipers arranged on a dark slate workbench',
    caption: 'Fig. 03 — Quality verification and documentation workflows grounded in shop-floor realities.',
  },
  logisticsBay: {
    src: '/src/assets/images/supply_logistics_bay_1796032049336.jpg',
    alt: 'Orderly manufacturing material staging and warehouse bay illuminated by morning daylight',
    caption: 'Fig. 04 — Synchronized procurement, inventory staging, and outbound production readiness.',
  },
};

export const OPERATIONAL_CHALLENGES: OperationalChallenge[] = [
  {
    id: 'disconnected-processes',
    index: '01',
    title: 'Disconnected Business Processes',
    symptom:
      'Sales commitments, engineering revisions, procurement schedules, and floor execution operate on separate spreadsheets and tribal knowledge.',
    operationalImplication:
      'Orders stall between handoffs, schedules require constant manual reconciliation, and leadership lacks a dependable view of true plant capacity.',
    relatedCapabilityId: 'process-workflow',
  },
  {
    id: 'manual-coordination',
    index: '02',
    title: 'Excessive Manual Work & Re-Entry',
    symptom:
      'Experienced planners, supervisors, and coordinators spend hours copying figures between ERP modules, email threads, PDFs, and floor logs.',
    operationalImplication:
      'Skilled staff spend their week maintaining administrative records rather than resolving production constraints or improving vendor performance.',
    relatedCapabilityId: 'administrative-efficiency',
  },
  {
    id: 'workflow-bottlenecks',
    index: '03',
    title: 'Workflow Bottlenecks & Capacity Drift',
    symptom:
      'Work-in-process accumulates ahead of key work centers while downstream stations wait on materials, tooling, or quality sign-offs.',
    operationalImplication:
      'Lead times lengthen unpredictably and overtime rises even when nominal machine utilization appears acceptable.',
    relatedCapabilityId: 'productivity-capacity',
  },
  {
    id: 'underutilized-systems',
    index: '04',
    title: 'Underutilized Business Systems',
    symptom:
      'Core ERP, MRP, quality, or scheduling platforms were configured years ago and no longer match current product mixes or plant workflows.',
    operationalImplication:
      'Teams work around the software instead of through it, prompting requests for new tools when the underlying gap is process alignment.',
    relatedCapabilityId: 'systems-integration',
  },
  {
    id: 'limited-visibility',
    index: '05',
    title: 'Limited Operational Visibility',
    symptom:
      'Plant managers and executives learn about margin erosion, scrap spikes, or supplier delays days or weeks after the shift has ended.',
    operationalImplication:
      'Operational decisions rely on retrospective reporting rather than timely visibility across cost, throughput, and schedule adherence.',
    relatedCapabilityId: 'data-driven-operations',
  },
  {
    id: 'cost-inconsistency',
    index: '06',
    title: 'Process Inconsistencies & Hidden Cost',
    symptom:
      'Different shifts, estimators, or lines follow informal variations of quoting, setup, inspection, and replenishment routines.',
    operationalImplication:
      'Quality variance, expedited freight, and rework quietly erode operating margins across otherwise healthy product lines.',
    relatedCapabilityId: 'operational-efficiency',
  },
];

export const METHODOLOGY_STAGES: MethodologyStage[] = [
  {
    stageNumber: '01',
    id: 'understand',
    title: 'Understand',
    shortTitle: 'Understand the Business',
    principle: 'Context before prescription.',
    summary:
      'Every manufacturer operates with distinct margins, customer expectations, equipment constraints, and workforce realities. We begin by understanding how the business actually runs before recommending any change.',
    whatWeExamine: [
      'Commercial objectives, margin pressures, and growth plans',
      'Organizational structure across executive, plant, and departmental leads',
      'End-to-end operational workflows from quoting through shipment',
      'Existing ERP, MRP, scheduling, quality, and spreadsheet tools in daily use',
    ],
    outcome:
      'A grounded operational baseline reflecting real floor and office dynamics rather than generic industry assumptions.',
  },
  {
    stageNumber: '02',
    id: 'diagnose',
    title: 'Diagnose and Audit',
    shortTitle: 'Diagnose & Audit',
    principle: 'Investigate root causes, not surface symptoms.',
    summary:
      'We conduct a structured, business-focused assessment across relevant operations to pinpoint where time, capacity, working capital, or information flow is leaking.',
    whatWeExamine: [
      'Cross-departmental handoffs, approval queues, and recurring bottlenecks',
      'Repetitive manual workarounds, duplicate data entry, and shadow spreadsheets',
      'Cost drivers including rework, expediting, idle changeover time, and inventory drift',
      'Gaps between existing system capabilities and actual operational requirements',
    ],
    outcome:
      'A documented operational audit isolating high-friction bottlenecks and quantifying where practical improvements exist.',
  },
  {
    stageNumber: '03',
    id: 'strategy',
    title: 'Strategy and Prioritization',
    shortTitle: 'Strategy & Prioritization',
    principle: 'Sequence change to protect ongoing production.',
    summary:
      'Changing everything simultaneously disrupts a working plant. We evaluate each uncovered opportunity against commercial impact, feasibility, and disruption risk to establish a clear, staged roadmap.',
    whatWeExamine: [
      'Expected business value and operational return on investment',
      'Implementation complexity, resource capacity, and shop-floor disruption',
      'Immediate operational relief versus medium-term and longer-term initiatives',
      'Whether process redesign alone solves the issue before new software is considered',
    ],
    outcome:
      'A sequenced transformation roadmap aligned with leadership priorities, budget discipline, and plant bandwidth.',
  },
  {
    stageNumber: '04',
    id: 'implementation',
    title: 'Implementation',
    shortTitle: 'Implement Improvements',
    principle: 'Technology serves the operational objective.',
    summary:
      'We take responsibility for turning strategy into working operational improvements—combining process redesign, systems integration, custom internal tools, intelligent automation, or targeted AI where warranted.',
    whatWeExamine: [
      'Workflow modernization and standard operating cadence alignment',
      'Systems integration, data connectivity, and custom operational software',
      'Intelligent automation and practical AI-enabled workflows where justified',
      'Team enablement and adoption on the floor and in administrative offices',
    ],
    outcome:
      'Deployed, durable operational improvements tied directly to a clearly defined business objective.',
  },
  {
    stageNumber: '05',
    id: 'optimization',
    title: 'Optimization and Continuous Improvement',
    shortTitle: 'Optimize Continuously',
    principle: 'Sustained performance as requirements evolve.',
    summary:
      'Manufacturing operations are never static. As product mix, volume, and supply conditions shift, we remain available as a continuous improvement partner rather than disappearing after launch.',
    whatWeExamine: [
      'Post-implementation operational performance against baseline expectations',
      'Workflow friction emerging as throughput or order complexity scales',
      'Secondary improvement opportunities uncovered once primary bottlenecks clear',
      'Targeted refinements to systems, reporting, and cross-team coordination',
    ],
    outcome:
      'Compounding operational discipline supported by an ongoing advisory and implementation partnership when needed.',
  },
];

export const PRIORITIZATION_CRITERIA = [
  {
    label: 'Business & Financial Impact',
    description: 'Direct effect on throughput, operating cost, margin protection, or working capital.',
  },
  {
    label: 'Operational Disruption',
    description: 'Degree of change required from active production teams, planners, and supervisors.',
  },
  {
    label: 'Implementation Complexity',
    description: 'System dependencies, data readiness, and cross-departmental coordination effort.',
  },
  {
    label: 'Resource & Capital Fit',
    description: 'Internal team bandwidth required alongside expected return and long-term scalability.',
  },
];

export const CAPABILITY_AREAS: CapabilityArea[] = [
  {
    id: 'operational-efficiency',
    index: '01',
    title: 'Operational Efficiency',
    shortLabel: 'Operational Efficiency',
    summary:
      'Eliminating systemic waste, redundant coordination, and avoidable operating expense across plant and office functions.',
    underlyingChallenge:
      'Rising labor, material, and overhead costs compress margins while daily firefighting masks where operational hours are actually lost.',
    whyItMatters:
      'Small structural inefficiencies compound across shifts and product lines, quietly reducing profitability even when order books are full.',
    inefficienciesToInvestigate: [
      'Frequent schedule disruptions caused by late information or missing prerequisites',
      'Recurring rework loops and unclear ownership between departments',
      'High administrative overhead supporting routine order execution',
    ],
    improvementOpportunities: [
      'Streamlining end-to-end order-to-delivery coordination',
      'Standardizing high-frequency operational routines across shifts',
      'Replacing manual exception tracking with clear operational triggers',
    ],
    implementationApproach:
      'We map actual labor and material touchpoints, strip out redundant steps through process redesign, and introduce lightweight digital workflows or automation only where they sustainably reduce cycle time.',
    horizonFit: 'Immediate',
  },
  {
    id: 'process-workflow',
    index: '02',
    title: 'Process and Workflow Optimization',
    shortLabel: 'Process & Workflow',
    summary:
      'Aligning cross-departmental handoffs so quoting, engineering, procurement, and production move as one cohesive system.',
    underlyingChallenge:
      'Departments optimize locally while the handoffs between estimating, engineering, purchasing, and shop floor scheduling break down.',
    whyItMatters:
      'Most manufacturing delays occur in the whitespace between departments rather than inside individual machines.',
    inefficienciesToInvestigate: [
      'Engineering change notices not reaching floor travelers or purchasing in time',
      'Informal email and hallway approvals holding up production release',
      'Duplicate status meetings required simply to establish what is ready to run',
    ],
    improvementOpportunities: [
      'Structured stage-gate handoffs from customer quote through production release',
      'Unified exception escalation protocols with clear departmental accountability',
      'Automated document routing and specification validation checks',
    ],
    implementationApproach:
      'We redesign the operational workflow first with department leads, then embed clear routing rules and status visibility directly into existing systems or purpose-built internal tools.',
    horizonFit: 'Immediate',
  },
  {
    id: 'productivity-capacity',
    index: '03',
    title: 'Productivity and Capacity Utilization',
    shortLabel: 'Productivity & Capacity',
    summary:
      'Uncovering hidden capacity inside existing equipment, labor shifts, and changeover routines before committing capital to expansion.',
    underlyingChallenge:
      'Plants often feel capacity-constrained while critical equipment sits idle waiting on material staging, setup verification, or scheduling alignment.',
    whyItMatters:
      'Expanding output through existing assets delivers faster financial return than adding shifts or purchasing new capital equipment prematurely.',
    inefficienciesToInvestigate: [
      'Unplanned changeover delays and inconsistent setup readiness',
      'Bottleneck work centers starved by upstream scheduling mismatches',
      'Lack of reliable visibility into true productive hours versus downtime causes',
    ],
    improvementOpportunities: [
      'Constraint-focused scheduling rules aligned to real work-center capacity',
      'Pre-shift staging and kitting verification workflows',
      'Structured downtime capture and root-cause review cadences',
    ],
    implementationApproach:
      'Following floor-level diagnosis, we align scheduling logic, staging checklists, and operator feedback loops so leadership sees genuine capacity constraints and acts on them promptly.',
    horizonFit: 'Medium-Term',
  },
  {
    id: 'procurement-supply-chain',
    index: '04',
    title: 'Procurement and Supply Chain Operations',
    shortLabel: 'Procurement & Supply Chain',
    summary:
      'Improving supplier coordination, purchasing cadence, and material availability to reduce stockouts and expedited freight.',
    underlyingChallenge:
      'Purchasing teams spend their day chasing late acknowledgments, reconciling supplier price changes, and expediting shortages triggered by disconnected demand signals.',
    whyItMatters:
      'Material delays stall entire production lines and tie up cash in defensive safety stock that still fails to prevent critical shortages.',
    inefficienciesToInvestigate: [
      'Manual RFQ comparison, PO follow-ups, and invoice-to-receipt discrepancy resolution',
      'Static reorder points disconnected from real production schedules and vendor lead times',
      'Poor visibility into incoming shipment delays until parts are needed on the floor',
    ],
    improvementOpportunities: [
      'Automated supplier follow-up and acknowledgment tracking workflows',
      'Dynamic material readiness checks linked directly to upcoming job schedules',
      'Structured vendor performance and lead-time drift monitoring',
    ],
    implementationApproach:
      'We connect production demand signals with purchasing workflows and deploy targeted automation for routine vendor communications, discrepancy flagging, and lead-time tracking.',
    horizonFit: 'Medium-Term',
  },
  {
    id: 'production-planning',
    index: '05',
    title: 'Production and Planning Processes',
    shortLabel: 'Production & Planning',
    summary:
      'Transforming reactive daily rescheduling into dependable, realistic production plans built around floor constraints.',
    underlyingChallenge:
      'Planners build master schedules in spreadsheets outside the ERP because standard MRP assumptions fail to reflect tooling, labor skill, or batching realities.',
    whyItMatters:
      'Unreliable schedules erode on-time delivery, force costly mid-run changeovers, and create constant friction between sales and plant operations.',
    inefficienciesToInvestigate: [
      'Spreadsheets maintained manually alongside ERP work orders',
      'Rush orders overriding sequences without clear impact visibility',
      'Disconnection between finite floor capacity and promised customer ship dates',
    ],
    improvementOpportunities: [
      'Finite-capacity planning models tailored to actual plant constraints',
      'Clear schedule-freeze rules and rush-order impact evaluation',
      'Real-time job readiness verification prior to floor release',
    ],
    implementationApproach:
      'We audit how planners actually sequence work, eliminate manual data gathering, and integrate practical planning interfaces that reflect real machine, tooling, and labor constraints.',
    horizonFit: 'Medium-Term',
  },
  {
    id: 'quality-documentation',
    index: '06',
    title: 'Quality and Documentation Workflows',
    shortLabel: 'Quality & Documentation',
    summary:
      'Streamlining inspection records, compliance documentation, non-conformance handling, and traceability without slowing production.',
    underlyingChallenge:
      'Paper travelers, scattered inspection logs, and manual certificate compilation turn quality compliance into a bottleneck at final shipment and during audits.',
    whyItMatters:
      'Slow non-conformance resolution allows defects to repeat while audit preparation pulls key engineering and quality personnel away from prevention.',
    inefficienciesToInvestigate: [
      'Manual transcription of inspection measurements and material certs',
      'Delayed root-cause tracking on recurring scrap or customer returns',
      'Fragmented documentation across customer specifications and revisions',
    ],
    improvementOpportunities: [
      'Digital inspection capture tied directly to work orders and lot traceability',
      'Automated compliance packet assembly and revision verification',
      'Closed-loop corrective action tracking visible to engineering and floor leads',
    ],
    implementationApproach:
      'We simplify documentation requirements at the point of inspection and build integrated traceability workflows—applying intelligent document extraction where incoming vendor certificates vary in format.',
    horizonFit: 'Immediate',
  },
  {
    id: 'inventory-information',
    index: '07',
    title: 'Inventory and Information Management',
    shortLabel: 'Inventory & Information',
    summary:
      'Ensuring physical stock movements, work-in-process, and system records stay synchronized across receiving, staging, and shipping.',
    underlyingChallenge:
      'Inventory counts in the system diverge from what sits on the rack, forcing physical floor walks before jobs can be promised or kitted.',
    whyItMatters:
      'Inaccurate inventory data drives both excess carrying cost and unexpected line stoppages when parts assumed on hand cannot be located.',
    inefficienciesToInvestigate: [
      'Delayed backflushing, unrecorded scrap, and informal floor material transfers',
      'Excessive cycle-count adjustments without root-cause diagnosis',
      'Difficulty tracking lot-level or WIP locations across multi-step routing',
    ],
    improvementOpportunities: [
      'Low-friction point-of-use material movement recording',
      'Exception-based cycle counting focused on high-impact SKUs',
      'Clear WIP staging visibility between machining, finishing, and assembly',
    ],
    implementationApproach:
      'We identify where inventory records break down physically and procedurally, redesign transaction touchpoints to fit shop-floor pace, and connect scanning or lightweight tracking tools to core records.',
    horizonFit: 'Immediate',
  },
  {
    id: 'systems-integration',
    index: '08',
    title: 'Business Systems and Integration',
    shortLabel: 'Systems & Integration',
    summary:
      'Connecting ERP, CRM, quoting, MES, and financial systems—and building custom operational software where off-the-shelf tools fall short.',
    underlyingChallenge:
      'Manufacturers accumulate overlapping systems over years of growth, leaving critical customer, engineering, and financial data trapped in disconnected silos.',
    whyItMatters:
      'Without reliable system integration, teams become human middleware—manually bridging software gaps with error-prone exports and email attachments.',
    inefficienciesToInvestigate: [
      'Re-keying quotes into ERP sales orders and production BOMs',
      'Legacy systems unable to communicate with modern customer or supplier portals',
      'Expensive software modules paid for but abandoned due to poor workflow fit',
    ],
    improvementOpportunities: [
      'Clean bidirectional integrations uniting quoting, ERP, inventory, and finance',
      'Rationalizing redundant tools to maximize existing software investments',
      'Purpose-built internal operational systems tailored to proprietary workflows',
    ],
    implementationApproach:
      'We assess existing system architecture against operational requirements first, then engineer reliable integrations or custom internal applications that unify workflows without forcing disruptive rip-and-replace projects.',
    horizonFit: 'Longer-Term',
  },
  {
    id: 'administrative-efficiency',
    index: '09',
    title: 'Administrative Efficiency',
    shortLabel: 'Administrative Efficiency',
    summary:
      'Reducing manual burden across quoting, order intake, billing, reporting, and document-heavy commercial workflows.',
    underlyingChallenge:
      'Customer RFQs, complex BOM reviews, order entry, and customer status inquiries consume disproportionate commercial and administrative bandwidth.',
    whyItMatters:
      'Slow quoting turnaround loses profitable bids, while administrative backlogs delay invoicing and strain lean back-office teams.',
    inefficienciesToInvestigate: [
      'Manual extraction of line items and specifications from incoming customer RFQs',
      'Repetitive status updates assembled manually for customers and executives',
      'Invoice matching, packing slip verification, and multi-system reconciliation',
    ],
    improvementOpportunities: [
      'Structured RFQ intake and historical cost-lookup acceleration',
      'Automated document parsing and validation for routine commercial paperwork',
      'Streamlined exception-only review queues for administrative staff',
    ],
    implementationApproach:
      'We audit high-volume office workflows and deploy targeted intelligent automation and AI-assisted document processing under strict human review so staff focus on judgment rather than transcription.',
    horizonFit: 'Immediate',
  },
  {
    id: 'data-driven-operations',
    index: '10',
    title: 'Data-Driven Operations',
    shortLabel: 'Data-Driven Operations',
    summary:
      'Establishing trustworthy operational visibility across job costing, throughput, margin performance, and schedule reliability.',
    underlyingChallenge:
      'Leadership teams receive conflicting numbers from finance, production, and sales because underlying operational definitions and data sources are fragmented.',
    whyItMatters:
      'Sound capital allocation, pricing, and capacity decisions require timely, trusted operational truth rather than weekly spreadsheet reconstructions.',
    inefficienciesToInvestigate: [
      'Variance between quoted job margins and actual post-production cost',
      'Manual weekly KPI compilation taking days of analyst or manager time',
      'Lack of unified data foundations blocking reliable forecasting or AI readiness',
    ],
    improvementOpportunities: [
      'Single-source operational data pipelines linking floor activity with job costing',
      'Decision-oriented executive and plant manager views aligned to daily cadences',
      'Clean structured data foundations enabling practical predictive analysis',
    ],
    implementationApproach:
      'We define the exact operational decisions leadership needs to make, clean and connect the underlying data sources, and establish reliable reporting infrastructure built for long-term scalability.',
    horizonFit: 'Longer-Term',
  },
];

export const INSIGHT_ARTICLES: InsightArticle[] = [
  {
    slug: 'diagnosis-before-technology-in-manufacturing',
    title: 'Why Technology Implementations Stall Without Operational Diagnosis First',
    subtitle:
      'Purchasing software or automation tools before understanding underlying workflow constraints rarely delivers the expected commercial return.',
    category: 'Operational Strategy',
    readingTime: '5 min read',
    dateLabel: 'Executive Briefing',
    summary:
      'When manufacturers experience scheduling friction or margin pressure, the instinct is often to purchase a new software module. Yet layering technology onto unexamined handoffs simply accelerates existing confusion.',
    marginNote:
      'An operational audit isolates whether a bottleneck stems from process design, role clarity, data hygiene, or genuine system limitations.',
    keyTakeaways: [
      'Software cannot compensate for undefined cross-departmental handoffs or inconsistent master data.',
      'Many operational bottlenecks can be relieved through workflow sequencing before capital expenditure is required.',
      'Diagnosis establishes commercial criteria so every subsequent technical investment solves a verified problem.',
    ],
    paragraphs: [
      'Across mid-market manufacturing plants, it is common to encounter capable ERP and scheduling platforms that staff routinely bypass with spreadsheets. When leadership asks why, the surface explanation usually blames the software interface or missing automation features.',
      'A structured operational diagnosis frequently reveals a different root cause. Estimating passes incomplete specifications to engineering; purchasing updates lead times in email rather than the system; supervisors reprioritize jobs verbally on the floor without recording the shift. Under those conditions, introducing a newer platform merely recreates the same workarounds in a different interface.',
      'Beginning with a business-focused operational audit changes the sequence of decisions. Rather than evaluating vendors around feature checklists, leadership maps how orders, materials, and decisions actually move through the plant. Bottlenecks are evaluated by their financial and capacity impact rather than technical novelty.',
      'Once the underlying operational structure is clear, technology choices become straightforward. Some problems resolve through tightened stage-gate handoffs and clearer inventory discipline; others genuinely require systems integration, custom internal tools, or intelligent automation. In both cases, the investment is anchored to a defined commercial outcome.',
    ],
  },
  {
    slug: 'mapping-departmental-handoffs-hidden-capacity',
    title: 'Mapping Departmental Handoffs: Where Hidden Manufacturing Capacity Is Lost',
    subtitle:
      'Throughput limitations often live in the coordination gaps between quoting, engineering, procurement, and floor execution.',
    category: 'Process & Productivity',
    readingTime: '6 min read',
    dateLabel: 'Operational Analysis',
    summary:
      'Equipment run-time receives intense scrutiny on the shop floor, yet significant lead time disappears before a job ever reaches a spindle or assembly bench.',
    marginNote:
      'Focusing solely on machine speed misses the administrative and staging queues that govern total order lead time.',
    keyTakeaways: [
      'Total manufacturing lead time is dominated by wait states between departmental handoffs.',
      'Pre-release readiness checks prevent jobs from stalling mid-route due to missing drawings or materials.',
      'Clear ownership at handoff boundaries reduces expediting across the entire facility.',
    ],
    paragraphs: [
      'When plant leaders seek higher output, attention naturally gravitates toward cycle times on primary equipment. Upgrading tooling or optimizing feeds and speeds produces visible local gains, yet overall on-time delivery often barely moves.',
      'Tracking a production order from initial customer request to final shipment explains why. Hours or days accumulate while quotes await costing inputs, engineering verifies drawing revisions, buyers chase vendor acknowledgments, and supervisors discover missing components only after setup has begun.',
      'These inter-departmental handoffs represent an invisible tax on plant capacity. Skilled planners and floor leads spend substantial portions of their week resolving avoidable surprises instead of managing throughput.',
      'Improving flow begins by making handoff criteria explicit: what information, material confirmation, and quality specification must be complete before an order crosses from one function to the next. Pairing clear operational gates with connected system visibility removes chronic interruptions and recovers usable capacity without adding headcount.',
    ],
  },
  {
    slug: 'evaluating-ai-pragmatically-for-manufacturers',
    title: 'Evaluating AI Pragmatically in Manufacturing Operations',
    subtitle:
      'Distinguishing practical operational applications from speculative hype for industrial executives.',
    category: 'Practical AI in Manufacturing',
    readingTime: '5 min read',
    dateLabel: 'Executive Perspective',
    summary:
      'Artificial intelligence is most valuable in manufacturing when applied selectively to high-friction information bottlenecks—not positioned as a universal replacement for operational discipline.',
    marginNote:
      'The right question is never where to add AI, but where structured judgment is slowed down by unstructured paperwork and fragmented records.',
    keyTakeaways: [
      'Strong operational data and clear workflows are prerequisites for dependable AI outcomes.',
      'High-value early applications often live in document-heavy workflows: RFQ parsing, vendor certs, and exception triage.',
      'Every solution should remain transparent, auditable, and accountable to human operational owners.',
    ],
    paragraphs: [
      'Manufacturing executives are routinely presented with sweeping promises that artificial intelligence will autonomously run plants overnight. In practice, experienced operators know that physical production tolerates very little ambiguity and requires complete accountability.',
      'Where modern AI capabilities genuinely earn their keep is in the dense administrative and coordination layer surrounding production. Manufacturers handle enormous volumes of unstructured inputs: multi-page customer RFQs, varied supplier certifications, engineering notes, maintenance logs, and quality exceptions.',
      'Applied selectively, intelligent automation can extract structured specifications, cross-check revisions against historical builds, flag anomalous supplier lead times, and assemble compliance packets in minutes instead of hours—while keeping experienced engineers and buyers in full control of final sign-off.',
      'The discipline lies in sequencing. An organization with clean process handoffs and connected systems captures real value from targeted AI tools; an organization attempting to skip diagnosis simply automates disorder. Business value remains the sole yardstick.',
    ],
  },
  {
    slug: 'sequencing-operational-improvements-without-disruption',
    title: 'Sequencing Improvements Without Disrupting Active Production',
    subtitle:
      'How a three-horizon roadmap allows manufacturers to realize early operational relief while building long-term scalability.',
    category: 'Systems & Integration',
    readingTime: '4 min read',
    dateLabel: 'Transformation Guide',
    summary:
      'Ambitious multi-system overhauls frequently stall because plants cannot pause customer shipments to absorb massive operational change all at once.',
    marginNote:
      'Sequencing separates immediate friction removal from deeper architectural integration.',
    keyTakeaways: [
      'Immediate wins relieve staff bandwidth so teams have capacity to support larger improvements.',
      'Evaluating initiatives by disruption risk protects active customer commitments.',
      'Incremental, measurable implementation builds plant-floor trust in transformation efforts.',
    ],
    paragraphs: [
      'One of the greatest risks in operational transformation is asking a busy plant to absorb too many changes simultaneously. Even well-intended improvements fail when supervisors and planners are overwhelmed by concurrent process changes, data migrations, and training demands.',
      'A disciplined prioritization framework separates opportunities into three clear horizons. Immediate initiatives target high-friction manual bottlenecks and handoff errors that require minimal disruption to fix—freeing up critical management and administrative hours right away.',
      'Medium-term initiatives build on that regained bandwidth to strengthen scheduling cadence, vendor coordination, and inventory accuracy. Longer-term investments address deeper systems integration, custom internal platforms, and unified operational data infrastructure.',
      'By tying every phase to clear business criteria—impact, feasibility, and operational disruption—manufacturers build momentum steadily while safeguarding daily production.',
    ],
  },
];

export const ASSESSMENT_EXAMINATION_PILLARS = [
  {
    number: '01',
    title: 'Operational Structure & Cadence',
    description:
      'How work flows across sales estimating, engineering, procurement, scheduling, production, quality, and shipping.',
  },
  {
    number: '02',
    title: 'Bottlenecks & Manual Overhead',
    description:
      'Where experienced staff compensate for process friction through spreadsheets, manual re-entry, and constant expediting.',
  },
  {
    number: '03',
    title: 'Systems & Information Flow',
    description:
      'How well current ERP, MRP, quality, and financial tools serve actual plant operations—and where data disconnects.',
  },
  {
    number: '04',
    title: 'Commercial & Capacity Impact',
    description:
      'Which inefficiencies carry the highest financial, capacity, or lead-time cost relative to the effort required to fix them.',
  },
];

/* Public catalogue copy for Gaidam Agro Allied and Gaidam Academy.
   Course outlines are enquiry-stage curricula; dates, fees, facilitators,
   delivery mode and cohort materials are confirmed in writing before enrolment. */
(function () {
  const guide = (summary, deliverable, modules, assessment) => ({
    summary,
    deliverable,
    modules: modules.map((m, i) => ({ num: String(i + 1).padStart(2, '0'), title: m[0], detail: m[1] })),
    assessment,
    assets: ['Learner workbook and practice brief (issued with a confirmed cohort)', 'Course-specific worksheet', 'Assessment rubric']
  });

  window.GAA_COURSE_GUIDES = {
    'SCH-A-101': guide('Build a sound foundation in farm systems, seasonal planning and field records. Learn to distinguish quick field observations from results that need laboratory or specialist confirmation.', 'a one-page farm baseline, seasonal plan and field-record sample', [
      ['Farm system and goals', 'Map land, labour, water, tools, current crops and the household or business goal.'],
      ['Soil, crop and season basics', 'Observe field conditions, identify crop stages and record local season information with dates and sources.'],
      ['Production planning', 'Build a crop calendar and list seed, labour, water and equipment needs without assuming a guaranteed yield.'],
      ['Records and review', 'Keep an input, activity and harvest log; compare the plan with actual results and explain differences.']
    ], 'A short knowledge check plus a reviewed farm map, calendar and field-record exercise.'),
    'SCH-A-202': guide('Turn a farming idea into a commercial plan grounded in market demand, resources, operating costs and seasonal risk.', 'a crop-enterprise plan with a market check, operating budget and review indicators', [
      ['Market and enterprise choice', 'Identify the buyer, product specification, season, competing supply and evidence still needed.'],
      ['Production model and budget', 'List area, timing, inputs, labour, water, equipment and cash needs as dated assumptions.'],
      ['Operations and controls', 'Plan field responsibilities, procurement, records, quality checks and decision points.'],
      ['Sales and performance review', 'Compare expected and actual costs, volume and selling assumptions; define a next-cycle adjustment.']
    ], 'A case-based quiz and oral review of the commercial farm plan and its assumptions.'),
    'SCH-A-304': guide('Use farm data and digital tools to organize field observations and support better management decisions.', 'a field-data map with a documented decision and data-quality note', [
      ['Digital farm baseline', 'Define the management question, map field boundaries and create a consistent field-record structure.'],
      ['Spatial data and management zones', 'Organize field observations by location and compare zones without treating a map as a diagnosis.'],
      ['Tools, sensors and data limits', 'Review sources, resolution, missing values and privacy before relying on a digital result.'],
      ['Decision workflow', 'Turn a verified observation into a documented action, follow-up measure and review date.']
    ], 'A practical data-quality exercise and presentation of the field map, decision note and limitations.'),
    'SCH-A-205': guide('Understand soil properties, test reports and responsible crop-nutrition planning without relying on universal fertilizer rates.', 'a soil-sampling and nutrient-decision record based on a supplied example report', [
      ['Sampling and soil context', 'Plan representative sampling, label locations and record crop history and field conditions.'],
      ['Read soil information', 'Interpret the units, methods, limits and recommendations shown in a sample laboratory report.'],
      ['Nutrient planning', 'Compare nutrient sources and timing against crop needs, soil evidence, label directions and local advice.'],
      ['Stewardship and records', 'Track applications and observations; identify runoff, imbalance and follow-up testing questions.']
    ], 'A report-interpretation quiz and a documented nutrient decision that states its evidence and limits.'),
    'SCH-A-306': guide('Plan protected cultivation around site conditions, structure, crop choice, water management and operating discipline.', 'a greenhouse crop-cycle plan with a resource checklist and monitoring log', [
      ['Site and structure planning', 'Compare site access, drainage, ventilation, shade, structure type and maintenance needs.'],
      ['Growing environment', 'Record temperature, humidity, light and airflow observations and identify practical control options.'],
      ['Crop and water workflow', 'Plan crop timing, nursery movement, irrigation observations and routine sanitation checks.'],
      ['Production records and review', 'Track labour, materials, crop condition and sales assumptions through one crop cycle.']
    ], 'A reviewed structure checklist, crop calendar and monitoring-log exercise.'),
    'SCH-A-207': guide('Plan a market-led vegetable crop cycle from site preparation and establishment through harvest and sales.', 'a vegetable production calendar, cost sheet and harvest-quality checklist', [
      ['Market and crop-cycle plan', 'Confirm buyer requirements, season, site, labour and the production window before selecting a crop.'],
      ['Nursery and establishment', 'Plan seedling handling, field preparation, spacing and establishment records using local guidance.'],
      ['Crop care and risk checks', 'Schedule observations for water, nutrition, weeds, pests and disease; escalate uncertain diagnoses.'],
      ['Harvest and sales', 'Plan maturity checks, careful handling, grading, records and a simple enterprise review.']
    ], 'A crop-cycle case exercise and assessment of the production calendar and harvest plan.'),
    'SCH-A-208': guide('Improve seed selection, quality checks and propagation records while respecting supplier labels and safe handling.', 'a seed-lot evaluation and propagation plan with traceable source records', [
      ['Seed-lot identity and sourcing', 'Check variety, supplier, lot, dates, seal and documentation before accepting a seed lot.'],
      ['Quality and germination checks', 'Plan a simple documented observation exercise and distinguish it from formal certification.'],
      ['Propagation and establishment', 'Compare nursery, direct-seeding and vegetative approaches for the chosen crop and context.'],
      ['Treatment, storage and traceability', 'Follow only verified product labels and supplier directions; record storage and handling conditions.']
    ], 'A seed-lot checklist, propagation plan and short assessment on traceability and handling.'),
    'SCH-A-209': guide('Reduce avoidable post-harvest losses through harvest planning, drying, handling and hermetic-storage checks.', 'a post-harvest handling flow and storage-inspection record', [
      ['Harvest readiness and handling', 'Set maturity, weather, labour, container and transport checks for a selected crop.'],
      ['Drying and quality checks', 'Record the drying method and moisture measurement; identify when a calibrated meter or expert check is needed.'],
      ['Hermetic storage workflow', 'Inspect bags, seals, cleanliness and grain condition; document the lot before sealing.'],
      ['Storage monitoring', 'Keep a lot register, inspection dates and corrective-action notes; separate damaged or suspect grain.']
    ], 'A storage audit exercise and a completed grain-lot record with corrective actions.'),
    'SCH-A-410': guide('Develop a multi-season farm plan that links enterprise choices, resource allocation, productivity measures and risk review.', 'a multi-season farm plan with a cost model, risk register and review dashboard', [
      ['Baseline and enterprise portfolio', 'Map land, water, labour, equipment, markets and the current enterprise mix.'],
      ['Cost and resource scenarios', 'Compare alternative enterprise and input scenarios with dated assumptions and sensitivity checks.'],
      ['Operations and performance measures', 'Define responsibilities, seasonal milestones, quality controls and practical indicators.'],
      ['Risk, adaptation and investment', 'Rank climate, market, operational and finance risks; phase investments and set review triggers.']
    ], 'A capstone farm plan, scenario worksheet and oral defense of the chosen assumptions.'),

    'SCH-B-101': guide('Learn the measurements, components and basic reasoning needed to understand an agricultural irrigation system.', 'a site survey and system sketch with a clear list of missing measurements', [
      ['Water source and site survey', 'Record source type, observed yield, access, elevation, field dimensions and intended crop.'],
      ['Flow, pressure and units', 'Practice unit conversions and distinguish flow, pressure, head and water demand.'],
      ['System components', 'Identify conveyance, control, filtration, distribution and drainage components from a sample layout.'],
      ['Safe field documentation', 'Prepare a site sheet and identify questions that require a qualified engineering assessment.']
    ], 'A terminology quiz, unit-conversion exercise and reviewed site-survey sheet.'),
    'SCH-B-203': guide('Compare sprinkler system layouts and learn how pressure, spacing, wind and maintenance affect distribution.', 'a sprinkler-layout sketch and supervised distribution-check record', [
      ['System types and site inputs', 'Compare sprinkler options against field shape, water source, crop, wind exposure and power.'],
      ['Layout and spacing', 'Sketch zones and explain spacing assumptions using the selected manufacturer data.'],
      ['Pressure and distribution', 'Observe a supervised catch-can demonstration and record uniformity limitations.'],
      ['Operation and upkeep', 'Build a pre-use, nozzle, filter and seasonal maintenance checklist.']
    ], 'A layout review, calculation exercise and supervised distribution observation.'),
    'SCH-B-304': guide('Understand solar, surface and submersible pumping choices from site survey through safe commissioning.', 'a pump-selection brief with a measured site-data sheet and questions for a supplier', [
      ['Source and demand assessment', 'Record source depth or level, seasonal availability, required flow and intended operating window.'],
      ['Head, flow and pump data', 'Read a manufacturer curve and compare it with verified total dynamic head and flow needs.'],
      ['Power and solar components', 'Map panels, controller, wiring, protection and pump data; identify work requiring a qualified technician.'],
      ['Commissioning and maintenance', 'Plan safe checks, documentation, warranty questions and a routine inspection log.']
    ], 'A data-sheet reading task and a reviewed pump-selection brief; no unsupervised electrical work.'),
    'SCH-B-205': guide('Use measured observations to diagnose common irrigation flow, blockage, leakage and pressure problems.', 'a troubleshooting record that links symptoms, measurements, checks and corrective actions', [
      ['Symptoms and baseline', 'Record where, when and how a problem occurs before making a change.'],
      ['Filters, lines and emitters', 'Follow a safe inspection sequence and distinguish visible blockage from a pressure issue.'],
      ['Measurement-led diagnosis', 'Compare readings with equipment data and isolate one likely cause at a time.'],
      ['Repair and prevention', 'Document the correction, flush or service action, retest and schedule follow-up.']
    ], 'A fault-finding scenario, safe inspection checklist and completed maintenance log.'),
    'SCH-B-206': guide('Assess practical water-harvesting and conservation options using catchment, demand, storage and maintenance evidence.', 'a water-harvesting concept note with assumptions, a maintenance plan and risk checks', [
      ['Catchment and rainfall context', 'Map the catchment, surfaces, drainage paths and source data needed for planning.'],
      ['Runoff and storage choices', 'Compare collection, conveyance and storage options with contamination and access risks.'],
      ['Demand and resource limits', 'Match intended uses to available water and identify seasonal shortfall or overflow concerns.'],
      ['Maintenance and safeguards', 'Prepare inspection, sediment, access and public-safety checks for the proposed system.']
    ], 'A catchment sketch and a reviewed concept note with stated data gaps.'),
    'SCH-B-307': guide('Use crop, soil and measurement evidence to plan irrigation timing and review soil-moisture observations.', 'a simple irrigation-scheduling log with stated assumptions and review triggers', [
      ['Crop demand and root zone', 'Map crop stage, rooting depth information and local weather inputs that affect demand.'],
      ['Moisture measurement methods', 'Compare field observation, tensiometers and other sensors; note calibration and placement limits.'],
      ['Scheduling decisions', 'Set an observation-led schedule and record why irrigation was started, changed or delayed.'],
      ['Season review', 'Compare the schedule with soil, crop and system observations and define improvements.']
    ], 'A measurement exercise, scheduling scenario and review of the completed log.'),
    'SCH-B-308': guide('Select a pump using documented flow, total dynamic head, operating hours and manufacturer performance information.', 'a pump-duty specification sheet that can be reviewed by a supplier or engineer', [
      ['Demand and duty point', 'Convert the water requirement into a stated flow target and operating schedule.'],
      ['Head and site losses', 'List elevation, drawdown, pipe length and fittings needed for a head estimate.'],
      ['Curves, power and alternatives', 'Compare verified pump curves and power options without guessing from horsepower alone.'],
      ['Specification and review', 'Prepare a duty point, data sources, protections and supplier questions for technical review.']
    ], 'A pump-curve reading exercise and reviewed specification with transparent assumptions.'),
    'SCH-B-209': guide('Plan farm water movement by connecting field water balance, drainage observations and practical maintenance.', 'a field water-management plan with a drainage sketch and inspection schedule', [
      ['Water balance and field symptoms', 'Record irrigation, rainfall, ponding, runoff and crop observations by location.'],
      ['Drainage pathways', 'Sketch surface and subsurface flow paths and locate access or maintenance constraints.'],
      ['Soil and salinity warning signs', 'Identify indicators for qualified soil or water testing; do not infer salinity from one symptom.'],
      ['Management and follow-up', 'Schedule inspections and document who will check, maintain and escalate a problem.']
    ], 'A field case assessment, drainage sketch and documented follow-up schedule.'),
    'SCH-B-410': guide('Bring site survey, crop demand, hydraulics, equipment data and operational risk together in an advanced irrigation design.', 'a review-ready irrigation design brief with drawings, calculations and open questions', [
      ['Design basis and data audit', 'Set system objectives, survey assumptions, water-quality data and design constraints.'],
      ['Demand, zones and hydraulics', 'Develop a zoned concept with flow, head, friction and operating assumptions.'],
      ['Components and resilience', 'Compare filtration, controls, energy, spares, maintenance and failure points.'],
      ['Design review and commissioning', 'Run a peer review, list unresolved risks and prepare a supervised commissioning checklist.']
    ], 'A calculation pack, layout and structured design review; final designs require qualified engineering review.'),

    'SCH-C-101': guide('Build a responsible foundation in crop protection, field observation, integrated management and professional referral.', 'a crop-protection observation sheet with a non-chemical first response plan', [
      ['Crop health and field scouting', 'Record crop stage, location, symptoms, extent and date without assuming a cause.'],
      ['Pest, disease and abiotic causes', 'Compare possible causes and note when laboratory, extension or specialist diagnosis is needed.'],
      ['Integrated management choices', 'Review cultural, mechanical, biological and other locally approved options using a decision record.'],
      ['Safe communication and review', 'Document advice boundaries, label checks and follow-up observations.']
    ], 'A diagnosis-boundary exercise, scouting record and case-based IPM plan.'),
    'SCH-C-203': guide('Teach safe, label-led handling, storage, transport and escalation for crop-protection products.', 'a safe-storage and transport audit with a corrective-action list', [
      ['Hazard information and labels', 'Identify hazard statements, required precautions, product identity and emergency directions on a verified label.'],
      ['PPE and handling boundaries', 'Review PPE selection and handling steps only as directed by the current product label.'],
      ['Storage and transport audit', 'Check segregation, containment, security, vehicle suitability and required documentation.'],
      ['Spills and exposure escalation', 'Use the product label and local emergency guidance; practice reporting and referral without improvising treatment.']
    ], 'A label-navigation check and a supervised storage-audit scenario; critical safety errors require remediation.'),
    'SCH-C-304': guide('Design an integrated pest-management workflow centered on regular scouting, decision thresholds and documented follow-up.', 'an IPM decision record with scouting evidence, chosen actions and review date', [
      ['Pest monitoring and crop context', 'Plan representative scouting and record pest stage, crop stage and field conditions.'],
      ['Decision thresholds and evidence', 'Use locally validated threshold information and state when no reliable threshold is available.'],
      ['Control options and stewardship', 'Compare preventive, cultural, mechanical and approved control choices with trade-offs.'],
      ['Evaluation and next action', 'Record outcome, non-target observations and the next scouting or referral decision.']
    ], 'A scouting simulation and assessed IPM decision record; product uses must follow current labels.'),
    'SCH-C-205': guide('Improve field observation and referral for suspected pest and crop-disease problems.', 'a symptom-sampling report that separates observations from conclusions', [
      ['Symptoms and crop stages', 'Describe patterns, plant parts affected, timing and distribution before naming a cause.'],
      ['Sampling and field evidence', 'Collect representative observations and maintain traceable location and crop records.'],
      ['Differential reasoning', 'Compare pest, disease, nutrient, water and weather explanations without overclaiming certainty.'],
      ['Referral and communication', 'Prepare a concise case note and identify the appropriate diagnostic or extension contact.']
    ], 'A photo-and-field-note case exercise, differential diagnosis discussion and referral memo.'),
    'SCH-C-206': guide('Train operators to inspect and maintain sprayers and perform clean-water calibration under supervision.', 'a clean-water calibration and equipment-maintenance record', [
      ['Equipment and pre-use inspection', 'Identify tank, seals, pump, hose, lance and nozzle; use the manufacturer inspection checklist.'],
      ['Clean-water calibration', 'Measure output and walking or operating conditions using clean water only.'],
      ['Application quality and safety', 'Review droplet, drift, weather, PPE and label boundaries without deriving chemical rates.'],
      ['Cleaning and service records', 'Follow label and manufacturer cleaning directions; document parts, defects and next service.']
    ], 'A supervised clean-water practical, inspection checklist and written safety review.'),
    'SCH-C-307': guide('Understand resistance selection and stewardship through mode-of-action information, monitoring and integrated control.', 'a resistance-risk review and monitoring plan that relies on verified current labels', [
      ['Resistance concepts', 'Explain selection pressure and why repeated reliance on one control approach can fail.'],
      ['Mode-of-action information', 'Read a verified classification source and distinguish active ingredient names from use directions.'],
      ['Integrated programme design', 'Combine monitoring and non-chemical practices; use only locally registered label directions.'],
      ['Efficacy and resistance records', 'Record field outcome, suspected failure, product identity and referral steps.']
    ], 'A mode-of-action interpretation task and a reviewed resistance-stewardship case.'),
    'SCH-C-208': guide('Read agricultural product labels carefully and manage pre-harvest and re-entry restrictions responsibly.', 'a label-compliance checklist and crop-operation record for a verified example label', [
      ['Product identity and approved use', 'Confirm the exact product, formulation, crop, target and registration details on a current label.'],
      ['Label directions and precautions', 'Locate dosage, PPE, weather, mixing and application directions; do not fill gaps by guesswork.'],
      ['PHI, REI and worker communication', 'Read the stated interval requirements and plan access and harvest records accordingly.'],
      ['Records and referral', 'Log date, lot, operator and label version; escalate unclear or conflicting information.']
    ], 'A verified-label scavenger task and a completed field-operation compliance record.'),
    'SCH-C-309': guide('Build traceable, responsible crop-protection distribution practices from product receipt to customer communication.', 'a distributor self-audit with a traceability and corrective-action workflow', [
      ['Approved sourcing and product identity', 'Define receipt checks for supplier, pack integrity, batch identity and supporting documents.'],
      ['Retail storage and inventory', 'Organize segregated storage, stock records, damaged packs and expiry review.'],
      ['Customer advice and role boundaries', 'Use label-first communication and referral when diagnosis or directions are uncertain.'],
      ['Complaints, incidents and audit', 'Record complaints, suspected counterfeit products and safety incidents for escalation.']
    ], 'A receiving-and-storage audit, traceability exercise and role-play with a difficult customer enquiry.'),
    'SCH-C-410': guide('Reduce avoidable environmental risk by mapping exposure pathways, prevention controls and incident escalation.', 'an environmental-risk register for a supervised case study', [
      ['Exposure pathways and receptors', 'Map how products could move through people, soil, water, air and non-target habitats.'],
      ['Risk assessment and control', 'Rank exposure routes and identify practical prevention barriers using current official guidance.'],
      ['Storage, waste and transport controls', 'Review containment and disposal requirements against the exact label and applicable authority guidance.'],
      ['Monitoring and incident response', 'Set inspection records, reporting contacts and follow-up checks for the chosen case.']
    ], 'A pathway map, risk register and safety-reviewed incident escalation exercise.'),

    'SCH-D-201': guide('Build an agribusiness from a tested customer problem, a workable model and a clear view of cost and operations.', 'a business-model canvas, first-cycle budget and customer-validation plan', [
      ['Customer and market problem', 'Interview or review evidence about buyers, unmet needs, alternatives and seasonality.'],
      ['Business model and offer', 'Define customer, value, channel, key activity, partners and revenue logic.'],
      ['Costs and operating workflow', 'List startup and recurring costs, roles, stock or service steps and cash timing.'],
      ['Pilot and growth decisions', 'Set a small test, measure customer response and define evidence needed before scaling.']
    ], 'A business-model case and an assessed pilot plan with costs and decision criteria.'),
    'SCH-D-302': guide('Strengthen agricultural sales and distribution through customer segmentation, channel planning and performance records.', 'a channel plan and sales dashboard specification for a defined product or service', [
      ['Customer segments and demand', 'Define buyer groups, purchasing needs, seasonality and service expectations.'],
      ['Sales workflow and channel fit', 'Map enquiry, recommendation, quotation, order, delivery and after-sales stages.'],
      ['Distribution and inventory links', 'Connect forecasts and replenishment to lead times, batch records and delivery coverage.'],
      ['Metrics and customer retention', 'Review conversion, fulfilment, returns and feedback; set a monthly improvement cycle.']
    ], 'A channel-case exercise and review of the proposed sales measures and customer workflow.'),
    'SCH-D-203': guide('Make farm and agribusiness decisions with consistent cost, revenue, cash-flow and recordkeeping methods.', 'a simple enterprise ledger, gross-margin comparison and cash-flow calendar', [
      ['Cost categories and source records', 'Separate variable and fixed costs and attach each figure to a dated source or assumption.'],
      ['Revenue and gross-margin logic', 'Calculate a simple gross margin and explain exclusions and uncertainty.'],
      ['Cash flow and working capital', 'Map timing of purchases, labour, harvest, sales and payment collection.'],
      ['Records and management review', 'Reconcile a sample ledger and use the result to compare enterprise options.']
    ], 'A ledger-completion exercise, calculation check and short decision memo.'),
    'SCH-D-305': guide('Prepare for agricultural export enquiries by organizing product specifications, documentary questions and verification steps.', 'an export-readiness checklist with source-verified open questions', [
      ['Buyer specification and commodity identity', 'Record product, grade, packaging, destination, volume and delivery requirements.'],
      ['Requirements research and verification', 'Identify current authority sources for permits, phytosanitary and destination rules before quoting.'],
      ['Documents, inspection and shipment', 'Build a document checklist and map responsibility for inspection, transport and custody.'],
      ['Risk, traceability and contingency', 'Record lot identity, document status, delivery risks and a contact/escalation plan.']
    ], 'A destination-specific research brief and a document-control checklist; current rules must be rechecked before trade.'),
    'SCH-D-306': guide('Assess cross-border agribusiness opportunities with attention to market fit, route constraints and current trade rules.', 'a corridor comparison and compliance question list for one proposed trade case', [
      ['Market and partner mapping', 'Describe buyer needs, supply sources, service partners and evidence for demand.'],
      ['Route, cost and currency assumptions', 'Map logistics, handling, dates, currency exposure and cost inputs with sources.'],
      ['Trade and product requirements', 'Research current authority requirements for the exact goods and route.'],
      ['Transaction risk and decision', 'Compare payment, delivery, quality and documentation risks; define go/no-go evidence.']
    ], 'A cross-border case comparison with verified sources, a risk register and decision memo.'),
    'SCH-D-307': guide('Control agricultural inventory through clear receiving, batch tracking, storage, counting and replenishment workflows.', 'an inventory-control procedure with sample stock cards and exception report', [
      ['Inventory data and item identity', 'Define item, unit, batch, expiry, location and responsible record keeper.'],
      ['Receiving, storage and issue', 'Document checks and hand-offs from delivery through secure storage and customer issue.'],
      ['Forecast and replenishment', 'Compare demand, lead time, safety stock assumptions and supplier reliability.'],
      ['Cycle count and discrepancy review', 'Use a count sheet to reconcile physical and system stock and escalate variance.']
    ], 'A simulated receiving, stock-card and discrepancy reconciliation exercise.'),
    'SCH-D-308': guide('Prepare and manage supplier negotiations using measurable specifications, evidence and clear service obligations.', 'a negotiation brief and simple supplier scorecard for a fictional sourcing case', [
      ['Preparation and alternatives', 'Set objectives, minimum requirements, alternatives and questions before a supplier meeting.'],
      ['Specifications and evidence', 'Compare quotations against measurable quality, delivery and support requirements.'],
      ['Service terms and escalation', 'Draft plain-language milestones, acceptance checks, remedies and communication routes.'],
      ['Performance review', 'Use delivery, quality and response records to assess the agreement and renewal decision.']
    ], 'A supplier role-play, quote comparison and reviewed service scorecard.'),
    'SCH-D-309': guide('Organize farmer aggregation through transparent governance, member records, quality rules and market coordination.', 'a cooperative operating pack with member, aggregation and payment-control records', [
      ['Member purpose and governance', 'Define membership, elected roles, decisions, records and conflict-resolution process.'],
      ['Aggregation and quality', 'Set lot identity, accepted quality criteria, weighing records and dispute handling.'],
      ['Market and logistics', 'Coordinate collection schedules, transport, buyer communication and delivery confirmation.'],
      ['Financial accountability', 'Prepare member statements, reconciliation and a simple review meeting agenda.']
    ], 'A cooperative-process case and review of the aggregation and accountability records.'),
    'SCH-D-210': guide('Create a practical digital-marketing plan for an agricultural enterprise with clear audience, offer and measurement.', 'a four-week content plan with enquiry tracking and a privacy-conscious response workflow', [
      ['Audience and offer', 'Define the buyer, their question, the offer and a verifiable proof point.'],
      ['Channel and content design', 'Choose appropriate channels and create clear educational, product and service messages.'],
      ['Lead and response workflow', 'Record enquiry source and follow-up status while limiting collected personal information.'],
      ['Measurement and refinement', 'Review reach, enquiries and conversion quality; revise content using evidence.']
    ], 'A content-calendar exercise and review of the enquiry measures and customer-care workflow.'),

    'SCH-E-101': guide('Understand agricultural machinery choices, operator responsibilities and preventive-care routines.', 'a machinery-selection comparison and pre-use inspection checklist', [
      ['Farm task and machine types', 'Match the task, scale and field conditions to machine functions and implement options.'],
      ['Capacity, power and constraints', 'Read nameplates and manufacturer data; check transport, maintenance and parts availability.'],
      ['Safe operation and hand-over', 'Identify guarding, operating zones, PPE and supervision requirements from the manual.'],
      ['Ownership and service planning', 'Compare downtime, fuel or energy, service intervals, warranty and recordkeeping needs.']
    ], 'A machine comparison, manual-navigation exercise and completed pre-use checklist.'),
    'SCH-E-202': guide('Improve tractor readiness and uptime with disciplined pre-operation checks and preventive maintenance.', 'a tractor inspection and service log based on a selected manufacturer manual', [
      ['Machine controls and safety', 'Identify controls, guards, attachment points and safe operating zones from the operator manual.'],
      ['Pre-start and field checks', 'Follow a supervised inspection sequence and record visible defects before operation.'],
      ['Work planning and operation', 'Plan task, implement, terrain, people and communication checks under instructor supervision.'],
      ['Preventive service and downtime', 'Schedule manual-directed maintenance and document hours, parts, faults and follow-up.']
    ], 'A supervised walk-around, manual-reading exercise and reviewed service-log entry.'),
    'SCH-E-304': guide('Apply a structured method to diagnose farm-equipment faults while respecting safe repair limits.', 'a service case report with symptom, test, parts and handover records', [
      ['Symptom and machine history', 'Record model, operating context, warning signs, recent service and operator observations.'],
      ['Manual-led inspection', 'Use the correct manual to identify safe checks, isolation steps and prohibited work.'],
      ['Fault isolation and repair scope', 'Follow a symptom-to-test sequence and decide when specialist repair is required.'],
      ['Retest and service handover', 'Document findings, parts, tests, unresolved risks and return-to-service approval.']
    ], 'A fault-tree case, supervised inspection checklist and service handover note.'),
    'SCH-E-105': guide('Introduce agricultural drone systems, practical use cases, data limits and the need for lawful, safe operation.', 'a drone-mission concept and compliance checklist; no flight authorization is implied', [
      ['System components and use cases', 'Identify platform, controller, sensors and agricultural questions drones may support.'],
      ['Permissions and operating safety', 'Research current aviation and site permissions; map people, property and exclusion risks.'],
      ['Mission and data planning', 'Write a purpose, boundary, weather check, data plan and contingency brief.'],
      ['Data interpretation and limits', 'Compare imagery with field observations and explain resolution, bias and uncertainty.']
    ], 'A mission-planning scenario and source-verified permission checklist; practical flights require separate approval.'),
    'SCH-E-306': guide('Use GIS workflows to organize field boundaries, spatial layers and map outputs for agricultural decisions.', 'a labelled farm map with metadata and a concise interpretation note', [
      ['Coordinates and spatial data', 'Understand coordinate systems, geometry, attributes and common map-file formats.'],
      ['Field data and layer management', 'Create or review field boundaries and organize crop, water and infrastructure layers.'],
      ['Spatial analysis and cartography', 'Produce a readable map and explain scale, legend, resolution and source date.'],
      ['Decision and data care', 'Connect map findings to a field question and address consent, privacy and data access.']
    ], 'A GIS file-organization task and a reviewed map with metadata and decision limits.'),
    'SCH-E-307': guide('Interpret satellite and aerial crop-monitoring information with attention to resolution, timing and ground truth.', 'a crop-monitoring note that combines imagery with dated field observations', [
      ['Imagery sources and resolution', 'Compare spatial, temporal and spectral resolution and check image date and cloud cover.'],
      ['Vegetation indicators and limits', 'Interpret an example index without treating it as a direct yield or disease diagnosis.'],
      ['Ground-truth observations', 'Plan field checks that test a map pattern and document sampling limits.'],
      ['Monitoring report and response', 'Present a map, verified observations, uncertainties and a practical follow-up action.']
    ], 'A satellite-image interpretation exercise and evidence-backed monitoring report.'),
    'SCH-E-408': guide('Plan smart-farm sensor systems by connecting the monitoring question, measurement quality, communications and maintenance.', 'a sensor deployment plan with data-quality and maintenance checks', [
      ['Question and sensor choice', 'Define a decision need and match it to a measurable variable and suitable sensor.'],
      ['Installation and calibration', 'Plan placement, calibration checks, power protection and reference measurements.'],
      ['Connectivity and data workflow', 'Map device, gateway, storage, alert and user steps, including offline contingencies.'],
      ['Maintenance and data security', 'Set inspection intervals, access controls, ownership, backups and fault escalation.']
    ], 'A system diagram, data-quality review and maintenance plan for a sample farm.'),
    'SCH-E-209': guide('Evaluate agricultural AI ideas by checking the problem, data quality, performance and human decision responsibility.', 'an AI-use case brief with a data checklist, evaluation plan and human review step', [
      ['Problem and baseline workflow', 'Define the decision problem and document how it is currently handled.'],
      ['Data quality and model fit', 'Check source, labels, coverage, privacy, bias and whether AI is needed.'],
      ['Testing and performance', 'Choose a realistic comparison, error measure and threshold for human review.'],
      ['Deployment and accountability', 'Set user responsibilities, monitoring, fallback and incident review.']
    ], 'A case-based AI evaluation brief; outputs are decision support and must be checked by people.'),
    'SCH-E-310': guide('Design a digital-agriculture service around an evidenced user problem, a workable offer and responsible delivery.', 'a service concept, pilot budget and user-feedback plan', [
      ['User discovery', 'Interview intended users and document the problem, current alternatives and willingness to try.'],
      ['Service and prototype', 'Describe workflow, data needs, connectivity assumptions and the minimum useful prototype.'],
      ['Pricing and operations', 'Compare revenue options, support costs, equipment, training and maintenance.'],
      ['Pilot and responsible growth', 'Set success measures, consent, data protection and a decision point before scaling.']
    ], 'A service-model canvas and evaluated pilot plan with costs and user evidence.'),

    'SCH-F-501': guide('Develop agricultural leadership and strategy through context analysis, clear priorities and accountable execution.', 'a strategy-on-a-page with objectives, owners, measures and a review calendar', [
      ['Context and stakeholder priorities', 'Map operating conditions, stakeholders, constraints and the evidence behind key issues.'],
      ['Strategic choices and outcomes', 'Set a small number of objectives, explicit trade-offs and measurable results.'],
      ['Resources and governance', 'Assign owners, budgets, decision rights, reporting and escalation routes.'],
      ['Execution and learning', 'Review progress, risks and assumptions on a fixed schedule and update the strategy.']
    ], 'A strategy brief, stakeholder review and presentation of the chosen measures.'),
    'SCH-F-403': guide('Design monitoring and evaluation that links programme questions to usable indicators and responsible data practices.', 'an indicator reference sheet, sample plan and reporting outline', [
      ['Programme logic and evaluation questions', 'Map activities, outputs and intended outcomes; define what evidence is needed.'],
      ['Indicators and definitions', 'Specify numerator, denominator, source, frequency, disaggregation and owner.'],
      ['Sampling and data quality', 'Plan a feasible sample and checks for consent, completeness, consistency and storage.'],
      ['Interpretation and learning', 'Separate evidence from attribution claims and present limitations with recommendations.']
    ], 'An indicator dictionary, data-quality exercise and concise results memo.'),
    'SCH-F-304': guide('Create farmer-training programmes with clear learning objectives, accessible activities and practical assessment.', 'a facilitator-ready session plan with objectives, materials and a learning check', [
      ['Learner needs and context', 'Profile learner experience, language, access, season and practical constraints.'],
      ['Objectives and learning sequence', 'Write observable outcomes and link each to an activity and time allocation.'],
      ['Facilitation and accessible materials', 'Plan demonstrations, practice, discussion and inclusion safeguards.'],
      ['Assessment and follow-up', 'Use a learning check, feedback, referral and post-session support plan.']
    ], 'A peer-taught micro-session and reviewed lesson plan using a simple rubric.'),
    'SCH-F-305': guide('Strengthen extension leadership through respectful engagement, field-team planning and evidence-based follow-up.', 'an extension visit plan, field-team briefing and follow-up log', [
      ['Extension role and trust', 'Clarify responsibilities, farmer priorities, consent and referral boundaries.'],
      ['Communication and facilitation', 'Practice listening, demonstration, clear explanations and checking understanding.'],
      ['Field planning and supervision', 'Set visit objectives, logistics, team roles, safety and record templates.'],
      ['Feedback and learning', 'Log field questions, return actions and changes needed in the next visit.']
    ], 'A role-play, visit-plan review and assessed farmer-feedback record.'),
    'SCH-F-506': guide('Review agricultural investments with disciplined attention to business assumptions, risks, evidence and due diligence.', 'an investment-screening memo with a risk register and verification list', [
      ['Investment thesis and evidence', 'State the problem, business model, market evidence and assumptions needing verification.'],
      ['Operations and financial model', 'Review revenue, cost, working-capital and sensitivity assumptions in a sample case.'],
      ['Risk and compliance diligence', 'Check ownership, contracts, regulatory exposure, safeguards and implementation capacity.'],
      ['Decision and monitoring', 'Set decision criteria, conditions, milestones and post-investment indicators.']
    ], 'A fictional case-screening memo and oral defense; this course is not financial or legal advice.'),
    'SCH-F-507': guide('Plan food-security programmes around a verified context, transparent targeting, safeguards and accountable monitoring.', 'a programme outline with a targeting rationale, indicator set and close-out plan', [
      ['Context and needs evidence', 'Compare current data sources, seasonality, livelihood groups and evidence gaps.'],
      ['Targeting and coordination', 'Set transparent eligibility logic, partner roles, referral paths and grievance routes.'],
      ['Delivery, safeguards and monitoring', 'Map services, procurement, participant protection, data needs and follow-up checks.'],
      ['Transition and accountability', 'Plan exit criteria, community feedback, hand-over and lessons review.']
    ], 'A case-based programme design review with indicator and safeguarding checks.'),
    'SCH-F-408': guide('Manage agricultural procurement and contracts through clear specifications, fair evaluation and traceable performance review.', 'a procurement plan, evaluation matrix and contract-monitoring checklist', [
      ['Need definition and specification', 'Translate a user need into measurable requirements, scope and acceptance criteria.'],
      ['Sourcing and evaluation', 'Plan a transparent process and compare bids against disclosed criteria.'],
      ['Contract terms and risk', 'Review delivery, inspection, payment, warranty, change and escalation clauses.'],
      ['Performance and close-out', 'Track milestones, variations, acceptance evidence, reconciliation and lessons learned.']
    ], 'A mock bid evaluation, contract-risk review and completed close-out checklist.'),
    'SCH-F-409': guide('Strengthen cooperative financial governance through role clarity, controls, transparent reporting and member accountability.', 'a sample monthly finance pack with reconciliation and member-facing summary', [
      ['Governance roles and records', 'Define approval authority, meeting records, member rights and conflict disclosures.'],
      ['Cash, purchasing and controls', 'Map transaction documentation, segregation of duties and reconciliations.'],
      ['Reporting and audit readiness', 'Prepare clear summaries, supporting records, variance explanations and access rules.'],
      ['Member accountability and action', 'Present financial information in plain language and record member questions and decisions.']
    ], 'A sample ledger reconciliation, governance scenario and member-report presentation.'),
    'SCH-F-510': guide('Lead agricultural innovation through problem selection, portfolio choices, responsible pilots and measurable adoption.', 'an innovation roadmap with pilot gates, owners, measures and safeguards', [
      ['System challenge and opportunity', 'Map users, current workflows, evidence, constraints and alternative solutions.'],
      ['Portfolio and design choices', 'Rank initiatives by value, feasibility, risk and strategic fit.'],
      ['Pilot, adoption and change', 'Set a small test, user support, governance, budget and stop/scale criteria.'],
      ['Impact and institutional learning', 'Measure adoption and outcomes, document trade-offs and plan responsible handover.']
    ], 'A portfolio prioritization exercise and presentation of an evidence-led pilot roadmap.')
  };

  window.GAA_PRODUCTS = [
    { sku: 'GAA-INP-001', category: 'inputs', categoryLabel: 'Crop Inputs', name: 'Certified Field Crop Seeds', description: 'Regional varieties sourced by season and lot; ask for the variety and lot details currently available.', pack: 'Pack size, variety and season confirmed on quote', status: 'Check current stock', compliance: 'Confirm the sealed lot label, supplier record, germination date and crop suitability before purchase.', storage: 'Keep in a cool, dry and rodent-protected place, separate from agrochemicals.' },
    { sku: 'GAA-INP-002', category: 'inputs', categoryLabel: 'Crop Inputs', name: 'Fertilizer & Crop-Nutrition Lines', description: 'Enquire with the crop, area and specification needed so the exact product and bag size can be confirmed.', pack: 'Grade, formulation and bag size confirmed per item', status: 'Specification on enquiry', compliance: 'No general application rate is published; follow the product label and qualified local advice.', storage: 'Keep dry, sealed and separated from incompatible materials.' },
    { sku: 'GAA-CP-003', category: 'inputs', categoryLabel: 'Crop Protection', name: 'Acetamiprid Product · 25 g Pack', description: 'A 25 g acetamiprid line has been reported to the catalogue. Brand and label details must be checked against the current pack.', pack: 'Reported pack: 25 g; confirm exact product and pack', status: 'Verify pack & registration', compliance: 'Current Nigerian registration, approved crop/use, directions and precautions must be verified on the pack before any sale or use.', storage: 'Secure, original labelled packaging only; follow the current product label.' },
    { sku: 'GAA-CP-004', category: 'inputs', categoryLabel: 'Crop Protection', name: 'AEGIS Crop Protector WDG', description: 'Reported pack options: 250 g, 500 g and 1 kg. Exact label details are confirmed at enquiry.', pack: 'Reported: 250 g · 500 g · 1 kg', status: 'Verify pack & registration', compliance: 'Active ingredient, approved use and registration are not stated here; verify the current manufacturer label before quoting.', storage: 'Original sealed pack in secure, segregated storage per label.' },
    { sku: 'GAA-CP-005', category: 'inputs', categoryLabel: 'Crop Protection', name: 'Insecticide Lines · Selected Pack Sizes', description: 'The working catalogue notes 100 ml, 500 ml and 4 L packs. Brand, formulation and current product names are confirmed directly.', pack: 'Reported: 100 ml · 500 ml · 4 L; confirm by item', status: 'Brand & stock on enquiry', compliance: 'No active ingredient, crop use or dosage is asserted. Use only a current, registered product and its label.', storage: 'Do not decant. Keep in original labelled pack in a locked, contained area.' },
    { sku: 'GAA-CP-006', category: 'inputs', categoryLabel: 'Crop Protection', name: 'Termite-Control Product Line', description: 'A termite-control line is noted in the catalogue; exact brand, formulation and pack are confirmed before quotation.', pack: 'Exact pack confirmed at enquiry', status: 'Verify exact product', compliance: 'Product identity, registration and approved use must be verified on the current label; no treatment rate is published.', storage: 'Original sealed labelled pack; follow label and applicable storage requirements.' },
    { sku: 'GAA-CP-007', category: 'inputs', categoryLabel: 'Crop Protection', name: 'MODU-LEX 50 SL · Mepiquat Chloride', description: 'The supplied bottle photo reads mepiquat chloride 50 g/L and describes the product as a cotton growth regulator. Confirm current registration and approved label use.', pack: 'Supplied photo shows 1 L; confirm current sale pack', status: 'Label & stock verification', compliance: 'Photo is not proof of current Nigerian registration or stock. Use only if the current registered label confirms the crop, purpose and directions.', storage: 'Keep in original sealed packaging and follow the current label.' },
    { sku: 'GAA-IRR-008', category: 'irrigation', categoryLabel: 'Irrigation', name: 'Drip Lines, Emitters & Filtration', description: 'Build a component list around surveyed field dimensions, crop spacing, water quality and available flow.', pack: 'Configured to the reviewed field layout', status: 'Technical quote', compliance: 'Sizing requires a site survey and water-source assessment; final design should be reviewed by a qualified technician.', storage: 'Protect polymer tubing and fittings from prolonged sun exposure before installation.' },
    { sku: 'GAA-IRR-009', category: 'irrigation', categoryLabel: 'Irrigation', name: 'Solar, Surface & Submersible Pumps', description: 'Pump options are assessed against verified flow, head, source conditions, power and operating hours.', pack: 'Selected to a documented duty point', status: 'Site assessment', compliance: 'Request the exact manufacturer datasheet, electrical protections, hydraulic limits and written warranty terms.', storage: 'Keep dry and protected in original packaging until installation.' },
    { sku: 'GAA-EQP-010', category: 'equipment', categoryLabel: 'Equipment', name: 'Knapsack & Motorized Sprayers', description: 'Ask about complete units and the correct model for your intended equipment workflow.', pack: 'Model and accessories confirmed at enquiry', status: 'Check current stock', compliance: 'Follow the exact manufacturer manual for assembly, operating limits, cleaning and maintenance.', storage: 'Clean and decontaminate only as directed; store dry and secure.' },
    { sku: 'GAA-EQP-011', category: 'equipment', categoryLabel: 'Equipment', name: 'Sprayer Spares · Nozzles, Seals & Service Kits', description: 'Identify the sprayer make and model so compatible replacement parts can be checked.', pack: 'Compatibility and part number confirmed per model', status: 'Check compatibility', compliance: 'Fit parts only to the matching manufacturer model and follow its service instructions.', storage: 'Keep dry, labelled and protected from dust and heat.' },
    { sku: 'GAA-STG-012', category: 'storage', categoryLabel: 'Post-Harvest', name: 'Hermetic Grain-Storage Bags', description: 'Reported 50 kg and 100 kg formats; confirm the crop, bag specification and current supply.', pack: 'Reported: 50 kg · 100 kg', status: 'Check current stock', compliance: 'Grain must be dried and prepared for storage according to verified guidance; a sealed bag does not correct unsafe moisture.', storage: 'Protect from sharp surfaces, rodents, direct sun and puncture.' },
    { sku: 'GAA-STG-013', category: 'storage', categoryLabel: 'Post-Harvest', name: 'Grain-Moisture Meters', description: 'Ask for meter model, crop calibration, measurement range and service information before selecting.', pack: 'Model, calibration and accessories confirmed', status: 'Check model & stock', compliance: 'Check calibration, crop setting and measurement limits in the manufacturer manual.', storage: 'Keep clean and dry in the supplied case.' }
  ];
})();

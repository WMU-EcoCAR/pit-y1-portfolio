// =====================================================================
//  B-1.3.1 SDV value chain & ecosystem: deck content (v2)
//
//  v2 = v1 text, fact-checked on 13 Oct 2026.
//  v3 = v2 + decision journey (exec summary, shortlist -> targets, dossiers),
//       synced with the team's B-1.3.3 feasibility screening and personas.
//  v4 = v3 + fixes from the 30 Oct 2026 review (see README). Audit date unchanged.
//  v5 = v4 + a redesigned target-dossier slide. Content unchanged, plus a one-line hook per target.
//  v6 = v5 + the value-chain slide rebuilt as a car.
//  v7 = v6 + the 26 Oct company screen, BMCs, personas and how the thinking changed. Round 1 stays on the record.
//  Full findings: ../reports/SDV deck fact check.md
//
//  Citations: write [^id] after a claim, where id is a key in SOURCES.
//  It renders as a numbered marker; hover shows the source, click opens it.
//
//  Logo chips:  "nvidia"              -> logo image only
//               "onstar|OnStar"       -> logo image + text
//               "=Samsara"            -> text-only chip
//               "~OEM data platforms" -> muted italic chip
// =====================================================================

// showOlder: true only when the older version folders are deployed beside this one;
// false hides every link to them so a v7-only upload has no broken links.
window.VERSION = { n: 7, checked: '13 Oct 2026', showOlder: false,
  older: [['v6', '../interactive-v6/index.html'], ['v5', '../interactive-v5/index.html'], ['v4', '../interactive-v4/index.html'], ['v3', '../interactive-v3/index.html'], ['v2', '../interactive-v2/index.html'], ['v1', '../interactive/index.html']] };

window.PALETTE = {
  Lone:   { s: '#4338CA', m: '#6366F1', l: '#A5B4FC' },
  Ltwo:   { s: '#1D4ED8', m: '#3B82F6', l: '#93C5FD' },
  Lthree: { s: '#0E7490', m: '#06B6D4', l: '#67E8F9' },
  Lfour:  { s: '#047857', m: '#10B981', l: '#6EE7B7' },
  Lfive:  { s: '#B45309', m: '#F59E0B', l: '#FCD34D' },
  Lsix:   { s: '#BE123C', m: '#F43F5E', l: '#FDA4AF' },
  Lcyber: { s: '#6D28D9', m: '#8B5CF6', l: '#C4B5FD' },
  Lvv:    { s: '#A21CAF', m: '#D946EF', l: '#F0ABFC' },
  Lslate: { s: '#334155', m: '#64748B', l: '#CBD5E1' },
};

window.COMP_LABEL = { 1: 'OPEN POCKETS', 2: 'CONTESTED', 3: 'CROWDED' };
window.CAPTURE_LABEL = { once: 'Once per vehicle', mixed: 'Per vehicle + upgrades', recurring: 'Every month', spans: 'Spans every layer' };

// ------------------------------------------------------------------ SOURCES
// kind: primary (company/regulator/filing), analyst, survey, press, team
window.SOURCES = {
  mck:        { pub: 'McKinsey Center for Future Mobility', title: 'The automotive software and electronics market through 2035', date: 'c. Jan 2026', kind: 'analyst',
                url: 'https://www.mckinsey.com/features/mckinsey-center-for-future-mobility/our-insights/mapping-the-automotive-software-and-electronics-landscape' },
  nhtsa:      { pub: 'NHTSA', title: '2025 Annual Report: Safety Recalls', date: 'Mar 2026', kind: 'primary',
                url: 'https://www.nhtsa.gov/sites/nhtsa.gov/files/2026-03/2025-annual-recalls-report.pdf' },
  bizzy:      { pub: 'BizzyCar', title: 'Quarterly recall report, Q4 2025 (OTA-eligible share, from NHTSA data)', date: '19 Jan 2026', kind: 'analyst',
                url: 'https://bizzycar.com/blog/automotive-recall-alert-8.6-million-vehicles-recalled-in-q4-2025' },
  abi:        { pub: 'ABI Research', title: 'By 2028, automakers will save US$1.5 billion using OTA updates to fix recalled cars', date: '3 May 2023', kind: 'analyst',
                url: 'https://abiresearch.com/press/by-2028-automakers-will-save-us15-billion-using-over-the-air-updates-to-fix-recalled-cars' },
  'abi-hr':   { pub: 'ABI Research (J. Hodgson) via EE Times Asia', title: 'Analyst commentary on compute headroom for SDV platforms', date: '31 Oct 2024', kind: 'analyst',
                url: 'https://www.eetasia.com/support-from-chip-partners-needed-for-sdv-success/' },
  'gm-q1':    { pub: 'General Motors', title: 'Q1 2026 earnings call (transcript)', date: '28 Apr 2026', kind: 'primary',
                url: 'https://www.fool.com/earnings/call-transcripts/2026/04/28/gm-q1-2026-earnings-call-transcript/' },
  'gm-q4':    { pub: 'General Motors', title: 'Q4 2025 earnings call (transcript)', date: '27 Jan 2026', kind: 'primary',
                url: 'https://www.fool.com/earnings/call-transcripts/2026/01/27/gm-gm-q4-2025-earnings-call-transcript/' },
  'gm-q3l':   { pub: 'General Motors (via Repairer Driven News)', title: 'Q3 2025 shareholder letter: ~70% gross margins on OnStar and Super Cruise', date: '23 Oct 2025', kind: 'primary',
                url: 'https://www.repairerdrivennews.com/2025/10/23/gm-reports-double-digit-revenue-growth-from-onstar-expects-trend-to-continue/' },
  'gm-10q':   { pub: 'General Motors', title: 'Form 10-Q, quarter ended 30 Jun 2026', date: 'Jul 2026', kind: 'primary',
                url: 'https://www.sec.gov/Archives/edgar/data/1467858/000146785826000051/gm-20260630.htm' },
  ftc:        { pub: 'US Federal Trade Commission', title: 'FTC finalizes order settling allegations GM and OnStar collected and sold geolocation data', date: '14 Jan 2026', kind: 'primary',
                url: 'https://www.ftc.gov/news-events/news/press-releases/2026/01/ftc-finalizes-order-settling-allegations-gm-onstar-collected-sold-geolocation-data-without-consumers' },
  rivian:     { pub: 'Rivian (Business Wire)', title: 'Rivian introduces second-generation R1S and R1T', date: '6 Jun 2024', kind: 'primary',
                url: 'https://www.businesswire.com/news/home/20240606335706/en/Rivian-Introduces-Second-Generation-R1S-R1T' },
  'spg-china':{ pub: 'S&P Global Mobility AutoTechInsight', title: 'The real meaning of China speed', date: '14 Jul 2026', kind: 'analyst',
                url: 'https://autotechinsight.spglobal.com/news/5289482/the-real-meaning-of-china-speed' },
  qcom:       { pub: 'Qualcomm', title: 'Third quarter fiscal 2026 results', date: 'Jul 2026', kind: 'primary',
                url: 'https://www.qualcomm.com/news/releases/2026/07/qualcomm-announces-third-quarter-fiscal-2026-results' },
  'qcom-ces': { pub: 'Qualcomm', title: 'CES 2026 release on Snapdragon automotive momentum (75M+ cockpit vehicles as of June 2025)', date: 'Jan 2026', kind: 'primary',
                url: 'https://www.qualcomm.com/news/releases/2026/01/qualcomm-drives-the-future-of-mobility-with-strong-snapdragon-di' },
  'qcom-bmw': { pub: 'Qualcomm', title: 'Qualcomm and BMW Group unveil Snapdragon Ride Pilot', date: '5 Sep 2025', kind: 'primary',
                url: 'https://www.qualcomm.com/news/releases/2025/09/qualcomm-and-bmw-group-unveil-groundbreaking-automated-driving-s' },
  'bmw-reu':  { pub: 'Reuters (via The Star)', title: 'Report on Qualcomm’s long-term compute supply deal with BMW', date: '29 Jul 2026', kind: 'press',
                url: 'https://www.thestar.com.my/tech/tech-news/2026/07/29/qualcomm-wins-bmw-chip-supply-deal-for-future-vehicle-platforms' },
  bb10k:      { pub: 'BlackBerry', title: 'Form 10-K, fiscal year ended 28 Feb 2026 (QNX)', date: 'Apr 2026', kind: 'primary',
                url: 'https://www.sec.gov/Archives/edgar/data/1070235/000107023526000039/bbry-20260228.htm' },
  android:    { pub: 'Ford Authority', title: 'Report on Ford Digital Experience being built with Google', date: 'Nov 2024', kind: 'press',
                url: 'https://fordauthority.com/2024/11/ford-digital-experience-developed-in-partnership-with-google' },
  score:      { pub: 'Automotive World', title: 'Report on the Eclipse S-CORE v0.5 middleware release', date: 'Nov 2025', kind: 'press',
                url: 'https://www.automotiveworld.com/news/eclipse-s-core-releases-version-0-5-alpha-for-vehicle-middleware/' },
  rvtech:     { pub: 'Automotive World', title: 'Report on the launch of the Rivian–Volkswagen software joint venture', date: 'Nov 2024', kind: 'press',
                url: 'https://www.automotiveworld.com/news/faster-leaner-more-efficient-rivian-and-volkswagen-group-announce-the-launch-of-their-joint-venture/' },
  mbly:       { pub: 'Mobileye', title: 'Q1 2026 earnings call (transcript)', date: '23 Apr 2026', kind: 'primary',
                url: 'https://www.fool.com/earnings/call-transcripts/2026/04/23/mobileye-mbly-q1-2026-earnings-transcript/' },
  tsla:       { pub: 'InsideEVs', title: 'Report on Tesla FSD active users and purchase vs subscription split, Q2 2026', date: 'Jul 2026', kind: 'press',
                url: 'https://insideevs.com/news/802547/tesla-fsd-subscription-half/' },
  samsara:    { pub: 'Samsara', title: 'Second quarter fiscal 2027 results', date: '3 Sep 2026', kind: 'primary',
                url: 'https://secure.businesswire.com/news/home/20260903120692/en/Samsara-Reports-Second-Quarter-Fiscal-Year-2027-Financial-Results' },
  'samsara-q4':{ pub: 'Samsara', title: 'Q4 fiscal 2026 results', date: '5 Mar 2026', kind: 'primary',
                url: 'https://www.samsara.com/company/news/press-releases/q4-fiscal-year-2026-results' },
  upstream:   { pub: 'Upstream Security', title: '2026 Global Automotive & Smart Mobility Cybersecurity Report', date: 'Feb 2026', kind: 'analyst',
                url: 'https://en.prnasia.com/releases/global/ransomware-attacks-on-automotive-and-smart-mobility-more-than-doubled-in-2025-according-to-new-research-by-upstream-security-534351.shtml' },
  unece:      { pub: 'UNECE', title: 'UN Regulation No. 155 (cyber security) and No. 156 (software update)', date: '2021; EU all new registrations from Jul 2024', kind: 'primary',
                url: 'https://unece.org/transport/documents/2021/03/standards/un-regulation-no-155-cyber-security-and-cyber-security' },
  'china-gb': { pub: 'TÜV SÜD', title: 'Technical update on China’s GB 44495-2024 vehicle cybersecurity standard', date: '2025', kind: 'analyst',
                url: 'https://www.tuvsud.com/en/knowledge-hub/technical-updates/consumer-products-and-retail-essentials/china-implements-vehicle-cybersecurity-technical-requirements' },
  korea:      { pub: 'Korea Herald', title: 'Report on Korea’s vehicle cybersecurity (CSMS) certification taking effect', date: 'Aug 2025', kind: 'press',
                url: 'https://www.koreaherald.com/article/10660606' },
  india:      { pub: 'Autocar Pro', title: 'Report on India’s draft cybersecurity and software-update rules (AIS-189/190)', date: '27 Jun 2026', kind: 'press',
                url: 'https://www.autocarpro.in/news/india-drafts-mandatory-cybersecurity-software-update-rules-for-connected-and-autonomous-vehicles-133260' },
  bis:        { pub: 'US Department of Commerce (BIS)', title: 'Commerce finalizes rule to secure connected vehicle supply chains', date: '14 Jan 2025', kind: 'primary',
                url: 'https://www.bis.gov/press-release/commerce-finalizes-rule-secure-connected-vehicle-supply-chains-foreign-adversary-threats' },
  iso21434:   { pub: 'ISO / SAE', title: 'ISO/SAE 21434:2021 Road vehicles: cybersecurity engineering (work-product count via secondary sources)', date: '2021', kind: 'primary',
                url: 'https://www.iso.org/standard/70918.html' },
  applied:    { pub: 'Applied Intuition', title: 'Series F at a $15B valuation', date: '17 Jun 2025', kind: 'primary',
                url: 'https://www.appliedintuition.com/news/series-f' },
  'applied-30':{ pub: 'Tech Startups', title: 'Report on investment offers to Applied Intuition at about a $30B valuation', date: '13 Oct 2026', kind: 'press',
                url: 'https://techstartups.com/2026/10/13/applied-intuition-receives-investment-offers-at-30-billion-valuation-doubling-its-15-billion-valuation/' },
  sacra:      { pub: 'Sacra', title: 'Company profile with Applied Intuition revenue estimate', date: '2025', kind: 'analyst',
                url: 'https://sacra.com/c/applied-intuition/' },
  'qnx-survey':{ pub: 'QNX (BlackBerry)', title: 'Under the Hood: The SDV Developer Report (n = 1,100 developers)', date: '14 Oct 2025', kind: 'survey',
                url: 'https://www.nasdaq.com/press-release/qnx-research-reveals-regulatory-pressure-and-development-bottlenecks-are-stalling-sdv' },
  'qnx-dn':   { pub: 'Design News (byline by QNX)', title: 'Why software-defined vehicles are the ultimate test for automakers', date: '5 Jan 2026', kind: 'survey',
                url: 'https://www.designnews.com/automotive-engineering/why-software-defined-vehicles-are-the-ultimate-test-for-automakers' },
  cariad:     { pub: 'InsideEVs', title: 'Report on Cariad operating losses, 2023 and 2024', date: '2025', kind: 'press',
                url: 'https://insideevs.com/news/753673/vw-group-cariad-billions-losses-2024' },
  ford:       { pub: 'Reuters (via Automotive News Europe)', title: 'Report on Ford cancelling its FNV4 electrical architecture', date: '30 Apr 2025', kind: 'press',
                url: 'https://europe.autonews.com/ford/an-ford-kills-electronics-project-0430' },
  karma:      { pub: 'Karma Automotive', title: 'Karma acquires assets and key personnel from Airbiquity', date: '28 Feb 2024', kind: 'primary',
                url: 'https://karmaautomotive.com/news/karma-automotive-acquires-assets-and-key-personnel-from-connected-vehicle-pioneer-airbiquity/' },
  engimarket: { pub: 'EngiMarket (analysis of NHTSA data)', title: 'Analysis of NHTSA recall data, including the software share of 2025 campaigns', date: '2026', kind: 'analyst',
                url: 'https://www.engimarket.com/blog/vehicle-recall-statistics/' },
  excelfore:  { pub: 'Frost & Sullivan', title: 'Award release on Excelfore’s OTA solutions and automaker customers', date: '2024', kind: 'analyst',
                url: 'https://www.frost.com/news/press-releases/excelfore-recognized-with-frost-sullivans-2024-global-enabling-technology-leadership-award-for-its-revolutionary-ota-solutions-for-the-automotive-industry/' },
  'harman-zf':{ pub: 'Brake & Front End', title: 'Report on Harman agreeing to acquire ZF’s ADAS business', date: 'Dec 2025', kind: 'press',
                url: 'https://www.brakeandfrontend.com/harman-to-acquire-zfs-adas-business/' },
  synopsys:   { pub: 'Synopsys', title: 'Synopsys completes acquisition of Ansys', date: '17 Jul 2025', kind: 'primary',
                url: 'https://news.synopsys.com/2025-07-17-Synopsys-Completes-Acquisition-of-Ansys' },
  aumovio:    { pub: 'Elektrobit', title: 'About Elektrobit (part of Aumovio, with PlaxidityX)', date: '2025', kind: 'primary',
                url: 'https://www.elektrobit.com/about/' },
  wards:      { pub: 'WardsAuto / NXP survey', title: 'Article on the NXP survey of OEM SDV and zonal expectations', date: '10 Apr 2024', kind: 'survey',
                url: 'https://www.wardsauto.com/news/tackling-oems-dilemmas-in-software-defined-vehicle-transition/798163/' },
  b133:       { pub: 'B-1.3.3 team draft', title: 'Feasibility screening and engineering personas (scores are a first draft for the team to calibrate)', date: 'Oct 2026', kind: 'team', url: '' },
  personas:   { pub: 'B-1.3.3 team draft', title: 'Personas and stakeholders guide: archetypes built from public research; every pain is a hypothesis', date: 'Oct 2026', kind: 'team', url: '' },
  team:       { pub: 'B-1.3.1 team', title: 'Team assessment: competition ratings, open pockets and matrix placements are hypotheses to test in SME interviews', date: 'Oct 2026', kind: 'team', url: '' },
};

// ------------------------------------------------------------------ LAYERS
window.LAYERS = [
  {
    id: 1, num: '01', colour: 'Lone', icon: 'chip', comp: 3, capture: 'once',
    kicker: 'Value chain · Layer 1 of 6',
    short: 'Compute & E/E', name: 'Compute & E/E',
    tag: 'SoCs, MCUs, zonal controllers',
    scope: 'Central, zonal and domain controllers; SoCs and MCUs',
    callLogos: ['nvidia', 'qualcomm', 'nxp'],
    callStat: '$5B → $17B central compute units, 2030–35[^mck]',
    pocket: { text: 'Zonal ECU migration', star: true, screened: true, label: 'dropped' },
    stat: '$5B → $17B',
    statcap: 'central compute units, 2030–35; zonal units grow $4B → $13B[^mck]',
    logos: ['qualcomm', 'nvidia', 'mobileye', 'nxp', 'infineon', 'renesas', 'bosch|Bosch', 'aptiv'],
    winning: ['Multi-year design wins carried across many OEM platforms',
      'Qualcomm: record $1.59B automotive revenue in fiscal Q3 2026, +61% YoY[^qcom]; Snapdragon Cockpit in 75M+ vehicles (June 2025)[^qcom-ces]'],
    kpis: 'design-win pipeline, content per vehicle, TOPS per watt, ASIL rating, win-to-SOP time',
    moats: ['A design win locks in for the platform’s whole life', 'SDK ecosystems raise switching cost',
      'OEMs now buy compute directly: BMW and Qualcomm co-developed Snapdragon Ride Pilot[^qcom-bmw]'],
    critical: ['Sizing compute headroom: analysts advise 30–50% spare for future OTA features, more in premium cars[^abi-hr]',
      'Central SoCs are intensely contested'],
    critPocket: { text: 'Zonal I/O and power design; legacy ECU migration' },
    pain: ['Hardware is frozen years before the software it must run exists',
      'Thermal and power budgets; memory supply constraints',
      'Partitioning safety-critical and non-critical workloads on one chip'],
  },
  {
    id: 2, num: '02', colour: 'Ltwo', icon: 'layers', comp: 3, capture: 'once',
    kicker: 'Value chain · Layer 2 of 6',
    short: 'Software platforms', name: 'Software platforms',
    tag: 'OS, hypervisor, middleware',
    scope: 'Operating system, hypervisor and middleware',
    callLogos: ['qnx', 'vector', 'android|Android Automotive'],
    callStat: 'Per-unit royalty for a platform’s life; 16.2%/yr growth[^mck]',
    pocket: { text: 'Consolidating: little open space', none: true },
    stat: '275M+',
    statcap: 'vehicles running QNX, across 45+ automakers including the top 10[^bb10k]',
    logos: ['qnx', 'android|Android Automotive', 'vector', 'windriver', '=Elektrobit (Aumovio)', '=RV Tech (Rivian–VW)'],
    winning: ['Be the certified layer everything else runs on',
      'Android Automotive powers Volvo/Polestar, GM, Renault and others; Ford’s system is built with Google[^android]'],
    kpis: 'vehicles deployed, royalty backlog, OEM programs won, safety certifications',
    moats: ['Safety certification is slow and costly to copy',
      'Per-unit royalties run for the vehicle’s whole production life',
      'Growth: OS and middleware ~$3B → ~$13B, 2025–35 (16.2%/yr)[^mck]'],
    critical: ['Hardware abstraction that lets apps move across chips and model years',
      'Merchant vendors are concentrating (QNX, Google, Vector, Applied Intuition), beside OEM-built platforms such as Rivian–VW’s RV Tech[^rvtech]',
      'OEM-backed open source (Eclipse S-CORE, still pre-1.0) is likely to pressure middleware pricing, so there is little open space here[^score]'],
    pain: ['Bridging legacy AUTOSAR Classic ECUs with Linux and Adaptive platforms',
      'Mixed-criticality hypervisors; porting across SoCs', 'Maintaining software over a 15-year vehicle life'],
  },
  {
    id: 3, num: '03', colour: 'Lthree', icon: 'radar', comp: 3, capture: 'mixed',
    kicker: 'Value chain · Layer 3 of 6',
    short: 'ADAS & AD', name: 'ADAS & automated driving',
    tag: 'driver assistance, L2 to L4',
    scope: 'Perception, planning and driver assistance, L2 to L4',
    callLogos: ['mobileye', 'tesla', 'nvidia'],
    callStat: '$9B → $50B in ADAS/AD software, 2025–35[^mck]',
    pocket: { text: 'ML robustness evidence', star: true, target: 'lead' },
    stat: '$9B → $50B',
    statcap: 'ADAS/AD software, 2025–35: the largest software growth pool, nearly 20%/yr (McKinsey: 19.4%)[^mck]',
    logos: ['mobileye', 'tesla', 'gm|Super Cruise', 'nvidia', 'qualcomm', 'waymo'],
    winning: ['High attach rates at a low per-unit price, plus paid upgrades',
      'Mobileye: ~38M EyeQ units in its 2026 outlook; Surround ADAS at a $100–150 ASP and ~70% gross margin[^mbly]',
      'Tesla: 1.48M active FSD (Supervised) users in Q2 2026, about 45% on subscription[^tsla]'],
    kpis: 'ASP, attach and renewal rate, disengagements, MTBF',
    moats: ['Fleet-data flywheels', 'Accumulated safety-validation evidence',
      'Growth: L2 could be 52% of sales by 2030, L3 16% by 2035[^mck]'],
    critical: ['Proving safety across the long tail of edge cases', 'Very high competition in L2+ software stacks'],
    critPocket: { text: 'Formal robustness evidence for ML', star: true },
    pain: ['Sensor calibration and fusion', 'Scenario coverage for validation',
      'Compute and LiDAR cost per vehicle; L3/L4 timelines keep slipping'],
  },
  {
    id: 4, num: '04', colour: 'Lfour', icon: 'ota', comp: 2, capture: 'mixed',
    kicker: 'Value chain · Layer 4 of 6',
    short: 'OTA & lifecycle', name: 'OTA & software lifecycle',
    tag: 'updates, rollback, campaigns',
    scope: 'Over-the-air updates, rollback and campaign management',
    callLogos: ['tesla', 'rivian', 'harman'],
    callStat: 'OTA fixes could save US OEMs $1.5B by 2028[^abi]',
    pocket: { text: 'OTA for commercial & off-highway', star: true, screened: true, label: 'dropped' },
    stat: '~15%',
    statcap: 'of recalled US vehicles since 2022 were eligible for an over-the-air remedy[^bizzy]; 891 recalls covered 29.3M vehicles in 2025[^nhtsa]',
    logos: ['tesla', 'rivian', 'harman', 'excelfore', '=Sibros', '=Elektrobit'],
    winning: ['Full-vehicle updates (every ECU, not just infotainment) with near-zero failed installs',
      'Software-first OEMs such as Tesla and Rivian treat OTA as a core in-house capability; specialists such as Harman, Sibros and Excelfore supply many others[^excelfore]'],
    kpis: 'share of ECUs updatable OTA, success rate, campaign duration, recalls fixed OTA',
    moats: ['Deep bootloader and ECU integration makes vendors sticky', 'UN R156 software-update compliance[^unece]',
      'Growth: recall pressure; OTA fixes could save US OEMs $1.5B by 2028 (ABI forecast, 2023)[^abi]'],
    critical: ['Safe rollback and version dependencies across ECUs', 'Large OEMs increasingly insource'],
    critPocket: { text: 'Full-vehicle OTA for commercial & off-highway' },
    pain: ['Legacy ECUs without dual (A/B) memory',
      'Long flash times take vehicles out of service; cellular data cost',
      'Cross-ECU compatibility testing; most recalls are still hardware, though software is now ~20–25% of campaigns[^engimarket]'],
  },
  {
    id: 5, num: '05', colour: 'Lfive', icon: 'antenna', comp: 3, capture: 'recurring',
    kicker: 'Value chain · Layer 5 of 6',
    short: 'Telematics', name: 'Telematics & connectivity',
    tag: 'connected services, fleets',
    scope: 'Connected services, fleet telematics and cellular',
    callLogos: ['onstar|OnStar', 'motive', 'att'],
    callStat: 'Monthly subscriptions: OnStar ~$3.1B guided for 2026[^gm-q1]',
    pocket: { text: 'Mixed-make fleet data' },
    stat: '$3.1B',
    statcap: 'OnStar revenue GM guides for 2026 (+15%), from ~12M subscribers at ~$20 average monthly revenue each[^gm-q1]',
    logos: ['onstar|OnStar', 'motive', '=Samsara', '=Geotab', 'att', 'verizon'],
    winning: ['A large connected base that pays every month', 'Samsara: $2.1B ARR, +30% YoY (quarter to Aug 2026)[^samsara]'],
    kpis: 'ARR, net revenue retention, ARPU, trial-to-paid conversion',
    moats: ['Installed base and data scale (Samsara: 25T+ data points a year)[^samsara-q4]', 'Workflow lock-in for fleets',
      'Growth: AI safety features; factory-fit telematics replacing aftermarket boxes'],
    critical: ['Access to raw vehicle data from the OEM', 'Aftermarket fleet telematics is crowded'],
    critPocket: { text: 'Normalizing data across mixed-make fleets' },
    pain: ['Each OEM exposes different signals and APIs',
      'Heavy-duty (J1939) and light-duty vehicle buses differ', 'Cellular cost; signal latency and gaps'],
  },
  {
    id: 6, num: '06', colour: 'Lsix', icon: 'database', comp: 2, capture: 'recurring',
    kicker: 'Value chain · Layer 6 of 6',
    short: 'Data & cloud', name: 'Data & cloud services',
    tag: 'data platforms, cloud backend',
    scope: 'Vehicle data platforms, cloud backend and data products',
    callLogos: ['aws', 'azure', 'gcloud'],
    callStat: 'Consent now gates data revenue (FTC, Jan 2026)[^ftc]',
    pocket: { text: 'Edge-side data selection' },
    stat: '20 years',
    statcap: 'of opt-in consent required by the FTC’s final order against GM, 14 Jan 2026[^ftc]',
    logos: ['aws', 'azure', 'gcloud', 'tomtom', '=HERE', '~OEM data platforms'],
    winning: ['Turn consented data into predictive maintenance, insurance and ADAS-training value',
      'Players: hyperscalers, OEM data platforms, fleet software firms'],
    kpis: 'revenue per connected vehicle, consent rate, data cost per vehicle',
    moats: ['Installed base plus consent',
      'The FTC order bars GM from sharing driving data with consumer reporting agencies for 5 years[^ftc]',
      'GM has accrued $0.5B for related investigations and litigation[^gm-10q]'],
    critical: ['Privacy-safe consent now gates monetization', 'Direct resale of driver data looks unattractive'],
    critPocket: { text: 'Edge-side selection of useful data' },
    pain: ['Data volume vs cellular cost', 'Inconsistent signal schemas across OEMs', 'Consent tracking; data quality'],
  },
  {
    id: 7, num: '07', colour: 'Lcyber', icon: 'shield', comp: 2, pillar: true, capture: 'spans',
    kicker: 'Cross-cutting · Spans every layer',
    short: 'Cybersecurity', name: 'Cybersecurity',
    pillarLabel: 'CYBERSECURITY',
    scope: 'The gate to type approval: no compliant cybersecurity management system, no sales',
    callStat: 'gate to type approval (R155/R156)[^unece]',
    pocket: { text: 'SBOM & supply-chain evidence', star: true, screened: true },
    stat: '494',
    statcap: 'public automotive cyber incidents in 2025; 92% remote, 44% ransom-related (Upstream)[^upstream]',
    logos: ['=Upstream', '=VicOne (Trend Micro)', 'plaxidityx', '=Karamba', '~OEM vehicle SOCs'],
    winning: ['Pass type approval and run a vehicle security operations centre (vSOC) at fleet scale',
      'PlaxidityX (formerly Argus Cyber Security) is now part of Aumovio, Continental’s spin-off[^aumovio]'],
    kpis: 'vehicles monitored, time to detect and respond, audit pass rate',
    moats: ['Regulation is the engine: UN R155/R156 mandatory for all new EU registrations since July 2024[^unece]',
      'China (GB 44495, in force Jan 2026)[^china-gb] and Korea (CSMS, Aug 2025)[^korea] enforce aligned rules; India’s AIS-189/190 are still draft[^india]',
      'US Commerce (BIS) bars Chinese/Russian connected-vehicle software from MY2027 and hardware from MY2030[^bis]'],
    critical: ['No compliant cybersecurity management system, no sales', 'Moderate competition among specialists'],
    critPocket: { text: 'SBOM and supply-chain provenance evidence', star: true },
    pain: ['Patching over a 15-year vehicle life; key management', 'SBOMs across many suppliers',
      'Small ECUs that can’t run heavy crypto; 42 ISO/SAE 21434 work products[^iso21434]'],
  },
  {
    id: 8, num: '08', colour: 'Lvv', icon: 'flask', comp: 2, pillar: true, capture: 'spans',
    kicker: 'Cross-cutting · Spans every layer',
    short: 'Integration, V&V', name: 'Integration, V&V & tooling',
    pillarLabel: 'INTEGRATION · V&V',
    scope: 'Simulation, hardware-in-the-loop (HIL) test, virtual ECUs and development toolchains',
    callStat: 'fastest-growing service: 11.4%/yr[^mck]',
    pocket: { text: 'SIL-vs-HIL fidelity evidence', star: true, target: 'second' },
    stat: '11.4%/yr',
    statcap: 'integration, verification and validation services: the fastest-growing slice of auto software spend, 2025–35[^mck]',
    logos: ['applied', 'dspace', 'vector', 'synopsys', '~OEM in-house HIL labs'],
    winning: ['Own the test loop that OEMs run every day',
      'Applied Intuition: $15B valuation (June 2025)[^applied], with ~$30B offers reported Oct 2026[^applied-30]; says it serves 18 of the top 20 OEMs; ~$830M ARR (2025 estimate)[^sacra]'],
    kpis: 'ARR, OEM coverage, test-cycle time, rig utilization',
    moats: ['Embedded in OEM CI pipelines and safety evidence, so hard to rip out',
      '52% of engineering VPs name integration complexity as a top SDV challenge[^qnx-dn]',
      'Synopsys now includes Ansys simulation (deal closed July 2025)[^synopsys]'],
    critical: ['Developers cite long cycles (37%) and debugging and testing (36%)[^qnx-survey]',
      'The tool market is fragmented below the leaders'],
    critPocket: { text: 'SIL-vs-HIL fidelity evidence', star: true },
    pain: ['HIL benches are expensive and scarce', 'Virtual ECUs lack timing and I/O fidelity',
      'Embedded CI is hard because code depends on hardware; ISO 26262/21434 traceability'],
  },
];

// ------------------------------------------------------------------ ECOSYSTEM
// x, y = centre of each capsule on the 1600 x 900 stage.
window.ACTORS = [
  { id: 'semis', side: 'L', x: 300, y: 236, colour: 'Lone', icon: 'chip', title: 'Chipmakers', sub: 'SoCs, MCUs, SDKs',
    logos: ['nvidia', 'qualcomm', 'nxp'], layers: [1],
    gives: 'SoCs, MCUs and SDKs, sold to Tier 1s and, increasingly, straight to OEMs.',
    gets: 'Chip price per unit plus multi-year platform deals.',
    sdv: 'OEMs increasingly buy central compute straight from chipmakers: BMW and Qualcomm co-developed Snapdragon Ride Pilot[^qcom-bmw] and signed a long-term compute supply deal in 2026[^bmw-reu].' },
  { id: 'tier1', side: 'L', x: 236, y: 366, colour: 'Lthree', icon: 'cogs', title: 'Tier 1 suppliers', sub: 'controllers, modules, integration',
    logos: ['bosch|Bosch', 'aptiv', 'zf'], layers: [1],
    gives: 'Controllers and modules, plus the integration work that puts them into a vehicle.',
    gets: 'Module price per vehicle.',
    sdv: 'As OEMs buy compute directly, Tier 1s lean toward integration work (the shift is not yet quantified; chipmakers still partner with Bosch and others). Harman agreed to buy ZF’s ADAS business in Dec 2025[^harman-zf]. Zonal ECU migration, our Round 1 target #2, is part of this integration work; we dropped it after the company screen.' },
  { id: 'swp', side: 'L', x: 216, y: 496, colour: 'Ltwo', icon: 'layers', title: 'Software platforms', sub: 'OS, hypervisor, middleware',
    logos: ['qnx', 'vector', 'android'], layers: [2],
    gives: 'The certified operating system, hypervisor and middleware everything else runs on.',
    gets: 'Per-unit royalty that runs for the vehicle’s whole production life.',
    sdv: 'Merchant vendors are concentrating (QNX, Google, Vector, Applied Intuition), OEMs build their own (RV Tech)[^rvtech], and OEM-backed open source pressures price[^score].' },
  { id: 'spec', side: 'L', x: 236, y: 626, colour: 'Lvv', icon: 'tools', title: 'SDV specialists', sub: 'OTA, cybersecurity, V&V tools',
    logos: ['plaxidityx', 'dspace', 'excelfore'], layers: [4, 7, 8], focus: true,
    gives: 'OTA platforms, cybersecurity and V&V tooling: the jobs every OEM must finish before launch.',
    gets: 'Licences and SaaS subscriptions.',
    sdv: 'Our lead and second candidates, ML robustness evidence and SIL-vs-HIL evidence, sit here, with dSPACE and Applied Intuition as the routes in. OTA and SBOM evidence were dropped.' },
  { id: 'cloud', side: 'L', x: 300, y: 756, colour: 'Lsix', icon: 'cloud', title: 'Cloud & connectivity', sub: 'backend, cellular, compute',
    logos: ['aws', 'azure', 'verizon'], layers: [5, 6],
    gives: 'Cloud backend, cellular connectivity and compute.',
    gets: 'Usage fees.',
    sdv: 'Every connected feature adds backend and cellular load; data volume vs cellular cost is a standing pain point.' },
  { id: 'dealers', side: 'R', x: 1318, y: 270, colour: 'Lslate', icon: 'store', title: 'Dealers & service', sub: 'sales, delivery, repair',
    logos: ['~franchise dealers', '~repair shops'], layers: [4],
    gives: 'Sales, delivery and repair to consumers.',
    gets: 'Buy vehicles at wholesale; earn on sales and service.',
    sdv: 'Dealers lose software-fix visits as updates move over the air, though in ABI’s analysis nearly half of software-recall vehicles still needed a dealer visit[^abi].' },
  { id: 'consumers', side: 'R', x: 1362, y: 422, colour: 'Lfour', icon: 'person', title: 'Consumers', sub: 'keep paying for services after the sale',
    logos: ['onstar|OnStar', 'gm|Super Cruise'], layers: [5],
    gives: 'Usage data back to the OEM, and monthly payments for features and subscriptions such as OnStar and Super Cruise (GM services shown as examples).',
    gets: 'Features and subscriptions delivered after the sale.',
    sdv: 'Drivers keep paying after the sale: GM guides ~$3.1B of OnStar revenue for 2026[^gm-q1]. About 30–40% of Super Cruise owners keep paying after the 3 included years[^gm-q4].' },
  { id: 'fleets', side: 'R', x: 1362, y: 574, colour: 'Lfive', icon: 'truck', title: 'Fleet operators', sub: 'rental, ride-hail and robotaxi fleets',
    logos: ['hertz', 'uber', 'waymo'], layers: [4, 5],
    gives: 'Fleet data back to the OEM, and fleet contracts.',
    gets: 'Vehicles and APIs.',
    sdv: 'Fleets buy on uptime and total cost of ownership, and often run third-party telematics beside the OEM’s own.' },
  { id: 'partners', side: 'R', x: 1318, y: 726, colour: 'Lsix', icon: 'handshake', title: 'Data partners', sub: 'telematics, maps, location data',
    logos: ['=Samsara', 'tomtom', '=HERE'], layers: [5, 6],
    gives: 'Telematics, map and location products built on vehicle data.',
    gets: 'Consented vehicle data, under a data licence.',
    sdv: 'The FTC’s final order against GM (14 Jan 2026) makes opt-in consent the gate for data revenue[^ftc].' },
];

window.HUB = {
  x: 800, y: 496, r: 150,
  oems: ['gm', 'ford', 'toyota', 'vw', 'bmw', 'hyundai', 'tesla-t', 'honda', 'nio', 'byd'],
  title: 'Automakers (OEMs)',
  gives: 'Vehicles, features and subscriptions; consented data to partners.',
  gets: 'Vehicle margin plus recurring software revenue.',
  getsBefore: 'Vehicle margin, paid once at the sale.',
  sdv: 'The OEM is still the hub, but SDVs add a second revenue loop after the sale. The bet is risky: VW’s Cariad lost €2.4B in 2023 and again in 2024[^cariad], and Ford scrapped its FNV4 architecture in 2025[^ford].',
};

window.REGULATORS = {
  title: 'Regulators & standards', sub: 'set the rules for everyone',
  list: ['NHTSA', 'UNECE R155/R156', 'US Commerce (BIS)', 'FTC', 'ISO 26262 / 21434'],
  detail: 'Rules, type approval and recalls. UN R155/R156 has been mandatory for all new EU registrations since July 2024[^unece]; the BIS rule bars Chinese/Russian connected-vehicle software from MY2027 and hardware from MY2030[^bis]; the FTC’s Jan 2026 order makes opt-in consent the gate for data revenue[^ftc]. ISO 26262 and ISO/SAE 21434 are voluntary standards that approvals lean on.',
};

// type: goods | data | rules. shift: 1-4 marks a flow SDVs change.
// isNew: the flow does not exist in the pre-SDV picture (hidden in "Before SDV").
window.FLOWS = [
  { id: 'semis',    from: 'semis', to: 'hub', type: 'goods', shift: 1, isNew: true, label: 'design wins', money: 'platform deals', t: .44 },
  { id: 'tier1',    from: 'tier1', to: 'hub', type: 'goods', label: 'controllers', money: 'module price', t: .5 },
  { id: 'swp',      from: 'swp',   to: 'hub', type: 'goods', label: 'OS, middleware', money: 'royalty', t: .5 },
  { id: 'spec',     from: 'spec',  to: 'hub', type: 'goods', label: 'OTA, cyber, V&V', money: 'licences, SaaS', t: .5 },
  { id: 'cloud',    from: 'cloud', to: 'hub', type: 'goods', label: 'backend, cellular', money: 'usage fees', t: .44 },
  { id: 'soc',      from: { x: 236, y: 287 }, to: { x: 236, y: 316 }, type: 'goods', label: 'SoCs', money: 'chip price', inline: true, a: ['semis', 'tier1'] },
  { id: 'dealers',  from: 'hub', to: 'dealers', type: 'goods', shift: 3, label: 'vehicles', money: 'wholesale', shiftNote: 'fixes go OTA', t: .6 },
  { id: 'cons',     from: 'hub', to: 'consumers', type: 'goods', shift: 2, isNew: true, label: 'features, subs', money: 'monthly', back: 'usage data', t: .52, dy: -14, ang: 16 },
  { id: 'consData', from: 'consumers', to: 'hub', type: 'data', isNew: true, ang: 6, dy: 18, hidden: true },
  { id: 'fleet',    from: 'hub', to: 'fleets', type: 'goods', label: 'vehicles, APIs', money: 'fleet contracts', back: 'fleet data', t: .5, dy: -14, ang: -10 },
  { id: 'fleetData',from: 'fleets', to: 'hub', type: 'data', isNew: true, ang: -20, dy: 18, hidden: true },
  { id: 'partners', from: 'hub', to: 'partners', type: 'data', isNew: true, label: 'consented data', money: 'data licence', t: .5 },
  { id: 'sales',    from: { x: 1272, y: 320 }, to: { x: 1272, y: 372 }, type: 'goods', label: 'sales, service', inline: true, a: ['dealers', 'consumers'] },
  { id: 'telem',    from: { x: 1272, y: 676 }, to: { x: 1272, y: 624 }, type: 'goods', shift: 4, isNew: true, label: '3rd-party telematics', inline: true, a: ['partners', 'fleets'] },
  { id: 'rules',    from: { x: 1000, y: 132 }, to: 'hub', type: 'rules', label: 'rules, type approval, recalls', t: .5, curve: true },
];

window.ERA_TEXT = {
  before: { title: 'Before SDVs', text: 'One revenue loop: suppliers sell through Tier 1s, the OEM sells the car once through dealers, and a software fix means a dealer visit.' },
};

window.SHIFTS = [
  { n: 1, title: 'Chips go direct', flows: ['semis', 'soc'], actors: ['semis', 'tier1'],
    text: 'OEMs increasingly buy central compute straight from chipmakers (BMW–Qualcomm, 2025–26)[^bmw-reu], pushing Tier 1s toward integration work.' },
  { n: 2, title: 'Paying after sale', flows: ['cons', 'consData'], actors: ['consumers'],
    text: 'Drivers and fleets keep paying the OEM after the sale. GM guides ~$3.1B of OnStar revenue for 2026[^gm-q1] and targets ~70% gross margins on OnStar and Super Cruise[^gm-q3l].' },
  { n: 3, title: 'Fixes go OTA', flows: ['dealers', 'sales'], actors: ['dealers'],
    text: 'Dealers lose software-fix visits as updates move over the air. About 15% of recalled US vehicles since 2022 were eligible for an OTA remedy[^bizzy].' },
  { n: 4, title: '3rd-party telematics', flows: ['telem', 'fleet', 'fleetData'], actors: ['fleets', 'partners'],
    text: 'Fleets buy on uptime and total cost of ownership, and often run third-party telematics beside the OEM’s own.' },
];

// ------------------------------------------------------------------ GROWTH POOLS ($B)
// cagr: McKinsey's stated rate where given; computed = derived from the rounded endpoints.
window.POOLS = [
  { name: 'ADAS / AD software', layer: 3, from: 9, to: 50, years: '2025–35', cagr: 19.4, colour: 'Lthree' },
  { name: 'Central compute units', layer: 1, from: 5, to: 17, years: '2030–35', cagr: 27.7, computed: true, colour: 'Lone' },
  { name: 'Zonal units', layer: 1, from: 4, to: 13, years: '2030–35', cagr: 26.6, computed: true, colour: 'Lone' },
  { name: 'OS & middleware', layer: 2, from: 3, to: 13, years: '2025–35', cagr: 16.2, colour: 'Ltwo', approx: true },
];

// ------------------------------------------------------------------ WHITESPACE
// x = competitive intensity (0 low .. 1 high), y = criticality to launch (0 .. 1). Team assessments.
// cand = the shortlisted candidate's number, which is its final B-1.3.3 rank (4 = SBOM, screened out).
window.DOTS = [
  { label: 'Zonal ECU migration', x: .06, y: .835, colour: 'Lone', cand: 2, layer: 1 },
  { label: 'HIL & virtual-ECU validation', x: .15, y: .74, colour: 'Lvv', cand: 1, layer: 8 },
  { label: 'OTA for commercial vehicles', x: .06, y: .645, colour: 'Lfour', cand: 3, layer: 4 },
  { label: 'SBOM & cyber evidence', x: .14, y: .555, colour: 'Lcyber', cand: 4, layer: 7 },
  { label: 'Central SoCs', x: .9, y: .835, colour: 'Lone', layer: 1, left: true },
  { label: 'L2+ ADAS stacks', x: .82, y: .74, colour: 'Lthree', layer: 3, left: true },
  { label: 'Vehicle OS', x: .75, y: .645, colour: 'Ltwo', layer: 2, left: true },
  { label: 'Edge-side data selection', x: .32, y: .39, colour: 'Lsix', layer: 6 },
  { label: 'Aftermarket fleet telematics', x: .87, y: .31, colour: 'Lfive', layer: 5, left: true },
  { label: 'Driver-data resale', x: .1, y: .16, colour: 'Lsix', layer: 6 },
  { label: 'Infotainment apps', x: .92, y: .16, colour: 'Ltwo', layer: 2, left: true },
];

// The four shortlisted in B-1.3.1, numbered by their Round 1 rank (B-1.3.3 first draft). This is the
// record of Round 1; "now" says where each one went after the company screen. id matches SCREEN.positions and DOSSIERS.
window.CANDIDATES = [
  { n: 1, id: 'hil', target: 1, title: 'HIL and virtual-ECU validation', layer: 8, tag: 'Integration, V&V', colour: 'Lvv',
    text: '52% of engineering VPs name integration complexity as a top SDV challenge[^qnx-dn], and HIL benches are costly and scarce.',
    personas: 'V&V leads, test-bench engineers', now: 'Now narrowed to SIL-vs-HIL fidelity evidence: our second candidate' },
  { n: 2, id: 'zonal', target: 2, title: 'Zonal migration of legacy ECUs', layer: 1, tag: 'Compute & E/E', colour: 'Lone',
    text: 'McKinsey expects 77% of architectures to be zonal or central by 2035, up from under 30% today[^mck], so legacy ECU software must be split, ported and re-validated over years of mixed fleets.',
    personas: 'E/E architects, systems integration engineers', now: 'Now dropped: best company score 13 of 25', out: true },
  { n: 3, id: 'ota', target: 3, title: 'OTA for commercial & off-highway', layer: 4, tag: 'OTA & lifecycle', colour: 'Lfour',
    text: 'Large OEMs insource OTA; smaller and specialty makers still need full-vehicle updates on mixed hardware.',
    personas: 'embedded leads, fleet maintenance managers', now: 'Now dropped: best company score 11 of 25', out: true },
  { n: 4, id: 'sbom', screened: true, title: 'SBOM & cyber lifecycle evidence', layer: 7, tag: 'Cybersecurity', colour: 'Lcyber',
    text: 'UN R155 type approval[^unece] and the US Commerce rule’s compliance declarations[^bis] turn supplier provenance and patching into gates.',
    personas: 'product cybersecurity engineers, supplier quality', now: 'Still out: best company score 10 of 25', out: true },
];

// ------------------------------------------------------------------ FACT-CHECK LEDGER
// status: verified | corrected | forecast | estimate | hypothesis
// v1 = what the first version said (for corrected items).
window.CLAIMS = [
  { slide: 'Why SDVs', status: 'corrected', src: 'mck', claim: '$519B automotive software & electronics market by 2035; 4.5%/yr vs ~1% for vehicles', pending: 'McKinsey PDF blocked to automated fetch: confirm the January 2026 publication month', v1: 'labelled the “SDV” software & electronics market' },
  { slide: 'Why SDVs', status: 'verified', src: 'gm-q1', claim: 'GM guides ~$3.1B of OnStar revenue for 2026 (+15%)' },
  { slide: 'Why SDVs', status: 'corrected', src: 'gm-q3l', claim: 'GM targets ~70% gross margins on OnStar and Super Cruise', pending: 'GM shareholder letter blocked: wording read via press coverage', v1: '“software keeps about 70¢ of each dollar”' },
  { slide: 'Why SDVs', status: 'verified', src: 'rivian', claim: 'Rivian’s Gen 2 R1 cut ECUs from 17 to 7' },
  { slide: 'Why SDVs', status: 'corrected', src: 'nhtsa', claim: '891 US vehicle recalls covered 29.3M vehicles in 2025', pending: 'NHTSA PDF returned 403: figures read via a page quoting it', v1: '“about 900 recalls, 29.2M vehicles”' },
  { slide: 'Why SDVs', status: 'forecast', src: 'abi', claim: 'OTA recall fixes could save US OEMs $1.5B by 2028', v1: 'now labelled as a 2023 forecast' },
  { slide: 'Why SDVs', status: 'corrected', src: 'spg-china', claim: 'Chinese OEMs target 18–24-month development cycles, about half the Western norm', v1: '“already run” 18–24-month cycles' },
  { slide: 'Ecosystem', status: 'verified', src: 'bmw-reu', claim: 'BMW buys compute directly from Qualcomm (Ride Pilot 2025; supply deal 2026)', v1: 'the Tier 1 “squeeze” is now framed as unquantified' },
  { slide: 'Ecosystem', status: 'corrected', src: 'gm-q4', claim: 'About 30–40% of Super Cruise owners keep paying after the 3 included years', v1: '“only ~40% renew after the trial”' },
  { slide: 'Ecosystem', status: 'verified', src: 'ftc', claim: 'FTC final order vs GM, 14 Jan 2026: 20-year opt-in consent; 5-year ban on sharing with consumer reporting agencies' },
  { slide: 'Ecosystem', status: 'verified', src: 'cariad', claim: 'VW’s Cariad lost €2.4B in 2023 (and €2.4B again in 2024)' },
  { slide: 'Ecosystem', status: 'corrected', src: 'ford', claim: 'Ford scrapped its FNV4 zonal architecture in 2025', v1: '“scaled back” its centralized architecture' },
  { slide: 'Ecosystem', status: 'corrected', src: 'harman-zf', claim: 'Harman moved out of “SDV specialists” (Samsung-owned Tier 1, buying ZF ADAS); Excelfore shown instead', v1: 'Harman listed as an SDV specialist' },
  { slide: 'Ecosystem', status: 'corrected', src: 'team', claim: '“Consumers” now shows OnStar and Super Cruise as services they pay for; data partners no longer repeat Motive, and “insurance” was dropped', v1: 'GM products shown as consumers' },
  { slide: 'Value chain · 01', status: 'verified', src: 'mck', claim: 'Central compute units $5B → $17B and zonal units $4B → $13B, 2030–35' },
  { slide: 'Value chain · 01', status: 'verified', src: 'qcom', claim: 'Qualcomm record $1.59B automotive quarter (fiscal Q3 2026), +61% YoY', pending: 'Release body did not load: figures from consistent secondary coverage' },
  { slide: 'Value chain · 01', status: 'estimate', src: 'abi-hr', claim: '30–50% compute headroom for future OTA features is one analyst’s guidance', v1: 'stated as a requirement' },
  { slide: 'Value chain · 02', status: 'verified', src: 'bb10k', claim: 'QNX in 275M+ vehicles across 45+ automakers, including the top 10' },
  { slide: 'Value chain · 02', status: 'corrected', src: 'android', claim: 'Android Automotive: Volvo/Polestar, GM, Renault; Ford’s system is “built with Google”', v1: 'listed Ford and Renault-Nissan as AAOS users' },
  { slide: 'Value chain · 02', status: 'verified', src: 'mck', claim: 'OS & middleware ~$3B → ~$13B, 2025–35 (16.2%/yr)' },
  { slide: 'Value chain · 02', status: 'corrected', src: 'rvtech', claim: 'RV Tech is a captive Rivian–VW joint venture, not a merchant platform vendor', v1: 'listed as a direct competitor' },
  { slide: 'Value chain · 03', status: 'verified', src: 'mck', claim: 'ADAS/AD software ~$9B → ~$50B, 2025–35 (19.4%/yr; rounded endpoints give 18.7%)' },
  { slide: 'Value chain · 03', status: 'verified', src: 'mbly', claim: 'Mobileye ~38M EyeQ units in 2026 outlook; Surround ADAS $100–150 ASP, ~70% gross margin' },
  { slide: 'Value chain · 03', status: 'corrected', src: 'tsla', claim: 'Tesla: 1.48M active FSD (Supervised) users in Q2 2026, ~45% on subscription', pending: 'Purchase/subscription split from secondary sources, not Tesla’s update PDF', v1: '“1.48M active FSD subscriptions”' },
  { slide: 'Value chain · 03', status: 'verified', src: 'mck', claim: 'L2 could be 52% of sales by 2030; L3 16% by 2035', pending: 'One write-up says 52% by 2035: check McKinsey Exhibit 1' },
  { slide: 'Value chain · 04', status: 'corrected', src: 'bizzy', claim: '~15% of recalled US vehicles since 2022 were eligible for an OTA remedy', v1: '“~16% fixed over the air (Q3 2025)”' },
  { slide: 'Value chain · 04', status: 'corrected', src: 'karma', claim: 'Airbiquity removed from OTA players (assets bought by Karma, Feb 2024)', v1: 'Airbiquity listed as an OTA supplier' },
  { slide: 'Value chain · 04', status: 'estimate', src: 'engimarket', claim: 'Software is ~20–25% of US recall campaigns; most are still hardware' },
  { slide: 'Value chain · 05', status: 'corrected', src: 'gm-q1', claim: 'OnStar: ~12M subscribers (target 13M by end-2026), ~$20 average monthly revenue each', v1: '“~13M subscribers paying ~$20 a month”' },
  { slide: 'Value chain · 05', status: 'verified', src: 'samsara', claim: 'Samsara $2.1B ARR, +30% YoY' },
  { slide: 'Value chain · 06', status: 'corrected', src: 'gm-10q', claim: 'GM has accrued $0.5B for driver-data investigations and litigation', pending: 'Accrual wording came from filing excerpts: confirm in the 10-Q', v1: '“$300M”' },
  { slide: 'Value chain · 07', status: 'verified', src: 'upstream', claim: '494 public automotive cyber incidents in 2025; 92% remote; 44% ransom-related' },
  { slide: 'Value chain · 07', status: 'verified', src: 'unece', claim: 'UN R155/R156 mandatory for all new EU registrations since July 2024' },
  { slide: 'Value chain · 07', status: 'corrected', src: 'china-gb', claim: 'China (Jan 2026) and Korea (Aug 2025) enforce R155-aligned rules; India’s are still draft', pending: 'Confirm China amendment dates and whether India has finalised its rules', v1: '“China, India and Korea have aligned drafts”' },
  { slide: 'Value chain · 07', status: 'verified', src: 'bis', claim: 'BIS rule: Chinese/Russian connected-vehicle software banned from MY2027, hardware from MY2030' },
  { slide: 'Value chain · 07', status: 'verified', src: 'iso21434', claim: 'ISO/SAE 21434 defines 42 work products (two secondary sources; the standard is paywalled)', pending: 'Standard is paywalled: confirm the count against ISO/SAE 21434' },
  { slide: 'Value chain · 08', status: 'verified', src: 'mck', claim: 'Integration, V&V services: fastest-growing slice of auto software spend, 11.4%/yr' },
  { slide: 'Value chain · 08', status: 'corrected', src: 'applied-30', claim: 'Applied Intuition: $15B valuation (June 2025), ~$30B offers reported Oct 2026', v1: '$15B shown as current' },
  { slide: 'Value chain · 08', status: 'estimate', src: 'sacra', claim: 'Applied Intuition ~$830M ARR is a Sacra estimate, not a company figure' },
  { slide: 'Value chain · 08', status: 'corrected', src: 'qnx-dn', claim: '52% of engineering VPs name integration complexity as a top challenge (QNX)', pending: 'VP sample size not published in the QNX release', v1: '“the top challenge”, credited to McKinsey' },
  { slide: 'Value chain · 08', status: 'estimate', src: 'qnx-survey', claim: 'Developers cite long cycles (37%) and debugging/testing (36%); vendor survey, n = 1,100' },
  { slide: 'Whitespace', status: 'corrected', src: 'mck', claim: '77% of E/E architectures zonal or central by 2035, up from under 30% today', v1: 'unsourced “90%+ of OEMs committed to zonal”' },
  { slide: 'Whitespace', status: 'hypothesis', src: 'team', claim: 'Competition ratings, open pockets and matrix placements are team hypotheses' },
];

window.STATUS = {
  verified:   { label: 'Verified', desc: 'Correct as stated, against the source' },
  corrected:  { label: 'Corrected in v2', desc: 'Wording, figure or credit fixed since v1' },
  forecast:   { label: 'Forecast', desc: 'A projection, labelled as one' },
  estimate:   { label: 'Estimate or survey', desc: 'Third-party estimate or vendor survey' },
  hypothesis: { label: 'Team hypothesis', desc: 'To be tested in SME interviews' },
};


// =====================================================================
//  v3 ADDITIONS: the decision journey
//  Everything below is drawn from the team's own work:
//  B-1.3.3 "Feasibility Screening & Engineering Personas" (first draft)
//  and "Personas & Stakeholders – Detailed Guide". Facts inside are the
//  corrected (audited) versions. Scores and confidence are team drafts.
// =====================================================================

// ------------------------------------------------------------------ TEAM IDENTITY
// Fill these in and they appear on the cover, chrome and page title.
// Leave a field empty ('') to hide it.
window.TEAM = {
  name: '',          // e.g. 'Team Volt'
  university: '',    // e.g. 'Example State University'
  track: 'Product Innovation Track',
  program: 'EcoCAR Innovation Challenge',
  deliverable: 'B-1.3.1 Value Chain Definition & Ecosystem Diagram',
  asOf: '13 Oct 2026',
};

// ------------------------------------------------------------------ EXECUTIVE SUMMARY
window.EXEC = {
  thesis: 'Where an engineering team can win in the software-defined vehicle',
  sub: 'We mapped nine actor groups and eight value-chain layers, audited 43 market claims, screened seven open pockets, then tested the leaders against three real companies. Two candidates go into customer discovery.',
  bottomLine: 'Software-defined vehicles move a car’s value from dozens of single-purpose controllers to a few central computers and the software on them, and let automakers keep earning after the sale. The largest pools (chips, ADAS stacks, vehicle operating systems) belong to well-funded incumbents. Our opening is the engineering work every OEM must finish before launch. Our first screen pointed to HIL, zonal and OTA; testing them against real companies narrowed our focus to formal robustness evidence for ML components.',
  facts: [
    { v: '$519B', t: 'automotive software & electronics by 2035, 4.5%/yr vs ~1% for vehicles[^mck]' },
    { v: '11.4%/yr', t: 'integration, verification & validation services: the fastest-growing slice of auto software spend[^mck]' },
    { v: '77%', t: 'of E/E architectures expected to be zonal or central by 2035, up from under 30%[^mck]' },
    { v: '~15%', t: 'of recalled US vehicles since 2022 were eligible for an over-the-air fix[^bizzy]' },
  ],
  tests: [
    'Safety engineers see a gap that statistics and scenarios cannot close, and would accept formal bounds as evidence.',
    'We can certify networks of practical size within a build’s time budget.',
    'dSPACE will act as a channel: product management will run a pilot or demo with a student team.',
  ],
};

// ------------------------------------------------------------------ FUNNEL (map -> targets)
// B-1.3.3 re-scored all seven open pockets, not only the four shortlisted, so the
// shortlist could be overturned. Three of the four came out on top.
window.FUNNEL = [
  { n: 8,  label: 'value-chain layers mapped', note: 'Six stacked layers plus two cross-cutting (cybersecurity; integration & V&V)', stage: 'B-1.3.1' },
  { n: 7,  label: 'open pockets found', note: 'One critical, not-yet-crowded pocket per layer; none in software platforms', stage: 'B-1.3.1' },
  { n: 4,  label: 'shortlisted', note: 'Pockets in the critical-and-fragmented quadrant of the 11-area matrix', stage: 'B-1.3.1' },
  { n: 3,  label: 'Round 1 targets', note: 'All 7 pockets re-scored for team feasibility; 3 of the 4 shortlisted won, SBOM fell to #5', stage: 'B-1.3.3' },
  { n: 2, label: 'after the company screen', note: 'Round 2 tested these against real companies. Next: B-1.3.4 wedge hypotheses', stage: 'B-1.3.3' },
];

// ------------------------------------------------------------------ FEASIBILITY SCREENING (B-1.3.3 draft)
// Each criterion scored 1–5. Team feasibility = weighted mean. Priority = feasibility × market attractiveness.
window.SCREEN = {
  criteria: [
    { id: 'skill',  label: 'Skill fit',          w: 25, five: 'The core engineering work matches what we already do every week' },
    { id: 'assets', label: 'Asset leverage',     w: 20, five: 'Our HIL bench or test vehicle gives us an advantage others don’t have' },
    { id: 'proto',  label: 'Prototype Yr 1–2',   w: 20, five: 'A credible demo is possible on a student budget, with no certification or capital barrier' },
    { id: 'access', label: 'Stakeholder access', w: 15, five: 'We can reach the users and buyers for interviews and feedback' },
    { id: 'edge',   label: 'Defensible edge',    w: 20, five: 'Our expertise could beat incumbents in a specific niche' },
  ],
  // market (1–5) is one team judgement from the B-1.3.1 map: criticality to launch or approval,
  // combined with competitive openness. crit / comp record those two drivers (from the matrix
  // placements and layer ratings) so the number is explained. The calibration session should
  // score the two drivers separately.
  positions: [
    { id: 'hil',    short: 'HIL', name: 'HIL & virtual-ECU validation', layer: 8, s: { skill: 5, assets: 5, proto: 5, access: 5, edge: 4 }, market: 4.4,
      crit: ['High', 'Validation evidence gates every software release (ISO 26262)'],
      comp: ['Low', 'Tool market is fragmented below the leaders (Applied Intuition, dSPACE, Vector)'] },
    { id: 'zonal',  short: 'Zonal', name: 'Zonal migration of legacy ECUs', layer: 1, s: { skill: 5, assets: 5, proto: 4, access: 4, edge: 4 }, market: 4.5,
      crit: ['High', 'Every zonal platform must port and re-validate legacy functions before SOP'],
      comp: ['Low', 'An open pocket in a crowded layer: SoC vendors fight over central compute, few serve migration'] },
    { id: 'ota',    short: 'OTA', name: 'OTA for commercial & off-highway', layer: 4, s: { skill: 4, assets: 3, proto: 3, access: 4, edge: 3 }, market: 4.2,
      crit: ['High', 'UN R156 software-update management is required for EU type approval'],
      comp: ['Low', 'Large OEMs insource; Sibros, Excelfore and Harman serve only parts of this market'] },
    { id: 'adas',   short: 'ADAS evidence', name: 'Validation evidence, mid-size OEMs', layer: 3, s: { skill: 4, assets: 4, proto: 3, access: 3, edge: 3 }, market: 3.5,
      crit: ['High', 'Safety evidence is needed for every ADAS release'],
      comp: ['High', 'Sits in the crowded ADAS layer, next to well-funded L2+ stacks'] },
    { id: 'sbom',   short: 'SBOM', name: 'SBOM & cyber lifecycle evidence', layer: 7, s: { skill: 3, assets: 2, proto: 4, access: 3, edge: 2 }, market: 4.0,
      crit: ['High', 'UN R155 type approval and the US Commerce rule make provenance a gate'],
      comp: ['Moderate', 'Specialists (Upstream, VicOne, PlaxidityX) and SBOM vendors already compete'] },
    { id: 'fleet',  short: 'Fleet data', name: 'Mixed-make fleet data', layer: 5, s: { skill: 4, assets: 3, proto: 4, access: 4, edge: 2 }, market: 3.0,
      crit: ['Medium', 'Fleets need it for uptime and cost, but no launch or approval depends on it'],
      comp: ['High', 'Crowded by telematics incumbents (Samsara, Motive, Geotab)'] },
    { id: 'edgeds', short: 'Edge data', name: 'Edge-side data selection', layer: 6, s: { skill: 4, assets: 4, proto: 4, access: 3, edge: 3 }, market: 2.6,
      crit: ['Low', 'Cuts data cost, but no launch or approval depends on it'],
      comp: ['Low', 'Few vendors, because the market is still unproven'] },
  ],
  marketNote: 'Market attractiveness (1–5) is the team’s judgement from the B-1.3.1 map: criticality to launch or approval, combined with how open the competition is.',
  capabilities: 'Skills: controls & HIL testing (model-based design); embedded & ECU software (C/C++, CAN, AUTOSAR); CAV/ADAS & perception; cybersecurity, cloud & data. Assets: HIL bench & test lab; test vehicle with E/E network access; sponsor & mentor contacts; fleet & commercial-vehicle contacts.',
  note: 'Draft scores for the team to calibrate in a 30-minute scoring session, and to re-check after Studio 1 interviews[^b133].',
};

// ------------------------------------------------------------------ TARGET DOSSIERS
// Confidence rubric: High = confirmed by external interviews and primary data; Medium = strong
// secondary evidence plus team experience; Low = mixed evidence or a key assumption untested.
// No target can be High until Studio 1 interviews are done.
window.DOSSIERS = [
  {
    id: 'ml', focus: true, rank: 1, role: 'Lead candidate', layer: 3, colour: 'Lthree', title: 'Formal robustness evidence for ML components', short: 'Our faculty advisor’s verification tool, on real vehicle data.',
    hook: 'Testing shows the sampled inputs pass. A formal certificate covers every input in a stated set.',
    r2: [['dSPACE', 20, 'pass', 'Pass'], ['Applied Intuition', 19, 'cond', 'If we find a contact'], ['Mobileye', 16, 'near', 'Near-miss']],
    problem: 'All three companies validate ML components with simulation, scenarios and statistics, which show that the tested inputs pass. They say nothing about the inputs never sampled. Applied’s safety roles ask for ISO/PAS 8800, UL 4600 and “safety of ML systems”, and dSPACE takes part in ISO/PAS 8800[^b133v2].',
    edge: 'Our faculty advisor’s V&V tool, built on α,β-CROWN, gives provable bounds on a network’s outputs. The verifier is open source, so it is not the moat. Our edge is the layer around it: turning an operating envelope into a verifiable input set, packaging the result as safety-case evidence, and showing it on real EcoCAR data with sponsor tools[^b133v2].',
    users: 'dS-3 OEM HIL / virtual-validation lead; Autonomy system validation engineers', budget: 'dS-1 dSPACE product manager (channel); AI-2 Applied V&V lead (methods)',
    gate: 'AI-1 Applied system safety engineer (veto over evidence types); dS-2 dSPACE applications engineer (access)', influence: 'ISO/PAS 8800 contributors; ME-1 Mobileye safety assurance expert (near-miss)',
    workaround: 'Scenario sweeps and statistics; Synthetic-data robustness tests; MIL/SIL/PIL simulation',
    yes: '“It drops into the certified flow, ONNX in and report out, with evidence mapped to PAS 8800 work products.”', no: 'It adds a non-qualifiable step to a certified chain, or only works on toy networks.',
    forE: [
      'None of the three companies publicly uses formal neural-network verification[^b133v2]',
      'dSPACE checks its neural-network workflow by MIL/SIL/PIL simulation only[^b133v2]',
      'Applied’s safety postings ask for ISO/PAS 8800, UL 4600 and ML-safety skills[^b133v2]',
      'dSPACE sponsors the 2026 challenge and has a US office in Wixom, MI[^b133v2]',
    ],
    against: [
      'Absent is not the same as wanted: no source shows anyone asking for this. Need scores only 3 of 5[^b133v2]',
      'The verifier is open source and MATLAB ships an example, which lowers everyone’s build cost[^b133v2]',
      'It will not certify a full camera-to-control stack, and our tool is not qualified under ISO 26262-8[^b133v2]',
      'Absence in public sources is not proof that nothing exists internally[^b133v2]',
    ],
    confidence: { level: 'Low', why: 'The key assumption, that safety engineers want this, is untested. Public sources only so far.' },
    first: 'Interview the dSPACE applications engineer, then the product manager: What do customers ask you about verifying ML components on the bench, if anything? When customers ask how a generated network is verified, what do you show them today? Have customers or your team looked at MATLAB’s α,β-CROWN interface?',
    kill: ['Fewer than 3 of 6 safety or V&V interviewees describe a recent case where ML evidence was challenged', 'By end of Feb 2027, the prototype cannot certify a realistic network within the per-build time budget', 'dSPACE product management declines a second meeting after the demo'],
    biz: ['A feature inside the dSPACE toolchain, or a stand-alone evidence service?', 'Who pays: the tool vendor’s product team or the OEM’s safety team?', 'TAM and SAM are not sized yet; B-1.3.4 requires them.'],
  },
  {
    id: 'silhil', focus: true, rank: 2, role: 'Second, conditional', layer: 8, colour: 'Lvv', title: 'SIL-vs-HIL fidelity evidence', short: 'One controller, three ways: virtual ECU, HIL and vehicle.',
    hook: 'What must stay on a scarce HIL bench, and what can safely go virtual?',
    r2: [['dSPACE', 17, 'cond', 'Conditional, deferred'], ['Applied Intuition', 15, 'fail', 'Fail'], ['Mobileye', 10, 'fail', 'Fail']],
    problem: 'Moving tests from HIL to virtual ECUs saves bench time, but dSPACE’s own SIL lead writes that timing and interrupt effects often appear only at HIL or vehicle level. We think small teams and mid-size customers lack public data for deciding what must stay on the bench[^b133v2].',
    edge: 'Our only distinct asset is independent real-vehicle data. We would run one EcoCAR controller function on a virtual ECU, on HIL and in the vehicle, measure CAN timing, I/O and fault-response differences, and publish a “what must stay on HIL” checklist. This is a weak advantage, so we pursue it only alongside the lead[^b133v2].',
    users: 'dS-3 OEM HIL / virtual-validation lead; Zonal HIL engineers', budget: 'Not identified yet: a Studio 1 question',
    gate: 'dS-2 dSPACE applications engineer (access); EcoCAR sponsor liaison (licences)', influence: 'dSPACE Team Lead SIL E-Mobility; dSPACE V-ECU Task Force',
    workaround: 'dSPACE SIL–HIL co-simulation; dSPACE virtual-ECU services; In-house judgement (untested)',
    yes: '“Here are real numbers on what has to stay on the bench.”', no: 'One vehicle and one controller is too narrow to change any customer decision.',
    forE: [
      'Our skills match dSPACE’s US HIL applications-engineer role, and EcoCAR teams have used dSPACE HIL[^b133v2]',
      'It is core to dSPACE: SIL–HIL co-simulation launched in Jun 2026[^b133v2]',
      'The same bench can host the lead’s robustness gate[^b133v2]',
    ],
    against: [
      'dSPACE already sells entry HIL and virtual-ECU services, so Differentiation scores 2 of 5[^b133v2]',
      'The pain evidence is mostly dSPACE-authored, and no source shows demand for independent fidelity data[^b133v2]',
      'At 17 of 25 it sits exactly on the threshold: any lost point fails it[^b133v2]',
    ],
    confidence: { level: 'Low', why: 'Access is unconfirmed, and the pain evidence comes mainly from the vendor.' },
    first: 'Interview the dSPACE applications engineer and an OEM validation lead: When did a customer last find a problem on HIL that SIL had missed? Walk me through the last time you moved a test from HIL to SIL. What made you trust it?',
    kill: ['Fewer than 2 of 4 HIL interviewees report a recent decision where fidelity data was missing', 'The dSPACE engineer or OEM lead says the result would not change any customer decision', 'No licence or bench access confirmed by 15 Dec 2026'],
    biz: ['A public checklist that builds credibility, or a paid study?', 'Does it stand alone, or only support the lead with dSPACE?', 'TAM and SAM are not sized yet; B-1.3.4 requires them.'],
  },
  {
    id: 'hil', rank: 1, layer: 8, colour: 'Lvv', title: 'HIL & virtual-ECU validation', short: 'We run HIL benches ourselves.',
    was: { status: 'Narrowed', text: 'dSPACE already owns HIL and virtual ECUs, and Applied’s HIL Sim runs on benches customers already own. Best score 17 of 25, exactly at the threshold. We narrowed this to SIL-vs-HIL fidelity evidence, now our second candidate.', reopen: '' },
    hook: 'Bench time is scarce, and virtual ECUs aren’t yet trusted as evidence.',
    problem: 'The most trusted tests run on HIL benches, which are expensive, scarce and slow to set up, so teams queue for bench time. Virtual ECUs could run tests faster, but engineers and safety assessors often don’t trust their timing and I/O fidelity.',
    edge: 'We run HIL benches ourselves, can prototype tooling without safety certification, and have sponsors in the test-tool world. The niche: make scarce bench time go further and judge when a virtual-ECU result can be trusted, not replace dSPACE or Applied Intuition.',
    users: 'Test-Bench Engineer; Embedded CI Engineer', budget: 'HIL Test Lead; Director of Validation',
    gate: 'Functional-safety assessor (will virtual results count as evidence?); purchasing and tool approval', influence: 'dSPACE, Vector, Applied Intuition',
    workaround: 'Spreadsheets for bench scheduling; homemade test scripts; HIL suites from dSPACE or Vector',
    yes: '“This cuts bench queue time by X% without weakening our safety evidence.”', no: 'Adds audit risk, or needs a rip-and-replace of the existing dSPACE or Vector setup.',
    forE: [
      'Integration and V&V services are the fastest-growing slice of auto software spend: 11.4%/yr to 2035[^mck]',
      'Developers cite long cycles (37%) and debugging and testing (36%) as top problems (vendor survey, n = 1,100)[^qnx-survey]',
      'Our own HIL engineers live this bottleneck: useful empathy, not proof of the market[^personas]',
    ],
    against: [
      'Well-funded incumbents: Applied Intuition was valued at $15B in 2025 and says it serves 18 of the top 20 OEMs[^applied]; Synopsys now includes Ansys simulation[^synopsys]',
      'The 52% engineering-VP figure is a vendor byline with no published sample size[^qnx-dn]',
      'Many OEMs run in-house HIL labs, and a safety assessor can veto virtual evidence (untested)[^personas]',
    ],
    confidence: { level: 'Medium', why: 'Survey and market evidence plus first-hand experience; no external interviews yet.' },
    first: 'Interview a HIL test lead and a test-bench engineer: How long do teams wait for a bench? Out of the last ten failed tests, how many were real software bugs?',
    kill: ['Benches aren’t actually a bottleneck: teams have plenty of capacity', 'Virtual ECUs are already trusted and widely used in their organisation'],
    biz: ['Would they buy software, a managed validation service, or more bench capacity?', 'Who owns the budget: the validation director or the software platform team?', 'What does one week of bench queue cost a vehicle program?'],
  },
  {
    id: 'zonal', rank: 2, layer: 1, colour: 'Lone', title: 'Zonal migration of legacy ECUs', short: 'Our test vehicle and HIL bench let us migrate and re-validate a real function.',
    was: { status: 'Dropped', text: 'Migration lives inside OEM programs and needs AUTOSAR, ISO 26262 and freedom-from-interference evidence. dSPACE already tests zonal ECUs and Mobileye is absent. Best score 13 of 25.', reopen: 'Reopens with AUTOSAR and ISO 26262 training plus a Tier 1 sponsor.' },
    hook: 'Splitting, porting and re-validating legacy functions is costly and poorly tooled.',
    problem: 'Moving to zonal architecture means splitting, porting and re-validating dozens of legacy functions onto new zonal controllers and central computers: remapping signals, re-checking timing, separating safety-critical from non-critical functions, and retesting.',
    edge: 'Our test vehicle’s E/E network plus our HIL bench lets us migrate one real legacy function onto a zonal-style controller and re-validate it end to end, a demo few startups can show. A full migration is bigger than a student project.',
    users: 'Systems Integration Engineer; Tier 1 Zonal Software Lead', budget: 'E/E Architect; vehicle chief engineer',
    gate: 'Functional safety (ISO 26262); program timing (the SOP date)', influence: 'Tier 1s (Bosch, Aptiv); SoC vendors (NVIDIA, Qualcomm)',
    workaround: 'E/E architecture tools, DBC/ARXML signal databases, Simulink and spreadsheets for effort estimates',
    yes: '“This tells you, before you start, exactly what a legacy function depends on and how hard it will be to migrate.”', no: 'Adds risk to the SOP date, or doesn’t integrate with their architecture tools.',
    forE: [
      'McKinsey expects 77% of E/E architectures to be zonal or central by 2035, up from under 30% today[^mck]',
      'Zone control units grow from $4B to $13B over 2030–35[^mck]',
      'Consolidation is real: Rivian’s Gen 2 R1 cut ECUs from 17 to 7[^rivian]',
    ],
    against: [
      'Timing is uncertain: in an NXP survey only about a third of OEM respondents expect body-zonal to be the main production architecture by 2030[^wards]',
      'Programs can stall: Ford scrapped its FNV4 zonal architecture in 2025[^ford]',
      'Tier 1s already do much of the migration work, and OEMs may rewrite rather than port (untested)[^personas]',
    ],
    confidence: { level: 'Medium', why: 'Strong long-run direction, but adoption timing and port-versus-rewrite are open questions.' },
    first: 'Interview an E/E architect and a Tier 1 zonal lead: How do you estimate the effort to move one legacy function? On your last program, how much was ported versus written new?',
    kill: ['Migration is mostly greenfield: new software, not ported', 'Effort estimation is already reliable, or porting is largely automated or cheaply outsourced'],
    biz: ['Is the buyer the OEM architecture team or the Tier 1 doing the port?', 'A dependency-analysis tool, or an engineering service per migration?', 'Is demand a burst per vehicle program, or recurring across model years?'],
  },
  {
    id: 'ota', rank: 3, layer: 4, colour: 'Lfour', title: 'OTA for commercial & off-highway', short: 'Our fleet and commercial-vehicle contacts.',
    was: { status: 'Dropped', text: 'Applied sells OTA inside Vehicle OS deals, open-source updaters exist, and we lack PKI, secure-boot and R156 experience. Best score 11 of 25. Round 1’s Low confidence proved right.', reopen: 'Reopens with a specialty-OEM design partner and a certified update partner, or folded into the HIL work as OTA validation.' },
    hook: 'Smaller makers lack the scale for their own OTA, so a fix often means a technician visit.',
    problem: 'Large passenger-car OEMs build their own OTA. Commercial, specialty and off-highway makers usually lack the scale: their vehicles carry ECUs from many suppliers, often without A/B memory, on J1939 networks, so an update often means a technician or dealer visit.',
    edge: 'Embedded and cloud skills plus direct fleet and commercial-vehicle contacts for interviews and pilots. Limitation: no commercial test vehicle yet, which is why this ranks #3.',
    users: 'CV Embedded Lead; Fleet Maintenance Manager', budget: 'Engineering director at the CV maker; fleet operations director',
    gate: 'Homologation (UN R156); cybersecurity (UN R155)', influence: 'Telematics providers (Motive, Samsara), Harman; dealers',
    workaround: 'Supplier-specific flashing tools, dealer service tools, spreadsheets that track software versions',
    yes: '“Update every ECU in your fleet remotely and safely, whatever the supplier, and stay R156-compliant.”', no: 'Requires replacing ECUs, or suppliers won’t give access to bootloaders.',
    forE: [
      'UN R156 requires a managed software-update process for EU type approval[^unece]',
      'Only ~15% of recalled US vehicles since 2022 were eligible for an OTA fix, so most still need a physical visit[^bizzy]',
      '891 US recalls covered 29.3M vehicles in 2025[^nhtsa]',
    ],
    against: [
      'Specialists already serve parts of this market: Excelfore reports 20+ automaker customers[^excelfore], alongside Sibros and Harman',
      'Fleet telematics incumbents are already on the vehicle and could add OTA: Samsara runs $2.1B ARR[^samsara]',
      'No commercial test vehicle, and ECU suppliers may refuse bootloader access (untested)[^personas]',
    ],
    confidence: { level: 'Low', why: 'Regulatory pull is clear, but vendors exist and our assets are weakest here.' },
    first: 'Interview a CV embedded lead and a fleet maintenance manager: How does a software fix reach a vehicle already in the field today? How many vehicle-days were lost to updates and recalls last year?',
    kill: ['They already use a vendor OTA solution that works', 'Software-related downtime is negligible compared with mechanical downtime'],
    biz: ['Per-vehicle licence, per-campaign fee, or bundled with telematics?', 'Does fleet demand pull strongly enough to make the CV maker’s business case?', 'Partner with telematics providers as a channel, or compete with them?'],
  },
  {
    id: 'sbom', rank: 5, screened: true, layer: 7, colour: 'Lcyber', title: 'SBOM & cyber lifecycle evidence',
    was: { status: 'Still out', text: 'The company screen reached the same answer. None of the three sells SBOM tooling, so none pulls, and audit-grade evidence needs credibility we lack. Best score 10 of 25.', reopen: 'Reopens only with a cybersecurity faculty partner and a supplier design partner.' },
    hook: 'A real compliance need, but a weak fit for our team.',
    problem: 'UN R155 type approval and the US Commerce connected-vehicle rule turn supplier provenance and patching into approval and compliance gates.',
    edge: 'Screened out as a stand-alone wedge in B-1.3.3: buyers need audit credibility a student team lacks, and compliance incumbents already compete. Cybersecurity stays a built-in requirement of whatever we build.',
    forE: ['R155 is a gate to EU type approval[^unece]', 'The BIS rule bars Chinese/Russian connected-vehicle software from MY2027[^bis]'],
    against: ['Audit credibility matters more than engineering skill here[^b133]', 'Specialists such as Upstream, VicOne and PlaxidityX already compete[^aumovio]'],
    confidence: { level: 'Screened out', why: 'Real need, weak fit: team feasibility 2.80 of 5.' },
  },
];

// ------------------------------------------------------------------ STUDIO 1 RESEARCH PLAN
window.PLAN = {
  order: [
    { who: 'dSPACE applications engineer, Wixom (dS-2)', why: 'Most reachable, via the EcoCAR sponsor contact. Request by 15 Nov' },
    { who: 'dSPACE product manager (dS-1)', why: 'Decision-maker for the robustness step; a warm introduction from the engineer' },
    { who: 'Stellantis HIL or ADAS validation lead (dS-3)', why: 'One OEM interview covers all three ecosystems' },
    { who: 'Applied Intuition safety and V&V leads (AI-1, AI-2)', why: 'No named contact by 15 Dec means this pair fails' },
  ],
  aim: 'Six safety or V&V conversations for the lead, four HIL conversations for the second, and licence and data access confirmed by 15 Dec',
  rules: ['Ask about the past, not the future', 'Don’t pitch', 'Dig into workarounds', 'Quantify', 'Record what disproves us'],
  after: 'After each interview: update the persona card, mark each assumption supported, refuted or unclear in the Hypothesis & Assumptions Registry, and re-score every pair. Surviving candidates feed the B-1.3.4 wedge hypotheses.',
};

// ------------------------------------------------------------------ GLOSSARY (from the team's personas guide)
window.GLOSSARY = [
  ['SDV', 'Software-defined vehicle: features are set mainly by software on a few central and zonal computers, so they can change over the air after the sale.'],
  ['ECU', 'Electronic Control Unit: a small computer that controls one function. Older cars have 70–100+.'],
  ['Zonal architecture', 'A few central computers do the thinking; zonal controllers handle nearby sensors and actuators. Fewer ECUs and less wiring.'],
  ['Legacy ECU migration', 'Moving a function from an old dedicated ECU onto zonal or central computers: splitting, porting and re-testing its software.'],
  ['HIL', 'Hardware-in-the-Loop: a real ECU connected to a real-time computer that simulates the rest of the vehicle.'],
  ['SIL', 'Software-in-the-Loop: testing ECU software on an ordinary computer with no real hardware.'],
  ['Virtual ECU', 'A software model of an ECU that can run in SIL or the cloud; often not accurate enough for timing and I/O.'],
  ['V&V', 'Verification and validation: proving software does what it should, and that it is the right thing to build.'],
  ['OTA', 'Over-the-air update: updating vehicle software remotely over cellular instead of at a dealer.'],
  ['A/B memory', 'Two memory banks: new software installs in the inactive one, then the ECU switches over or rolls back safely.'],
  ['Bootloader', 'The small program on an ECU that lets new software be installed. Every supplier may use a different one.'],
  ['J1939', 'The CAN-based network standard used in heavy trucks, buses and off-highway equipment.'],
  ['AUTOSAR Classic / Adaptive', 'Automotive software standards: Classic for small real-time ECUs, Adaptive for powerful Linux-like computers.'],
  ['DBC / ARXML', 'File formats describing vehicle network signals. If they disagree, integration breaks.'],
  ['ISO 26262', 'Functional-safety standard for road-vehicle electronics; requires evidence that safety functions work.'],
  ['ISO/SAE 21434', 'Cybersecurity engineering standard for vehicles.'],
  ['UN R155 / R156', 'UN regulations requiring a certified cybersecurity management system (R155) and software-update management system (R156).'],
  ['SBOM', 'Software bill of materials: a list of every software component and supplier in a product.'],
  ['Homologation', 'Type approval: regulatory sign-off that a vehicle model meets the rules before it can be sold.'],
  ['SOP', 'Start of production: the date a model starts mass production; everything is planned around it.'],
  ['Tier 1', 'A supplier selling complete systems or modules directly to OEMs.'],
  ['CAGR', 'Compound annual growth rate: the steady yearly growth that turns a start value into an end value.'],
];

// ------------------------------------------------------------------ AUDIT OPEN ITEMS (need a human to confirm)
window.OPEN_ITEMS = [
  'McKinsey 2035 PDF: publication month; whether L2 hits 52% in 2030 or 2035',
  'NHTSA 2025 recall report PDF: exact 891 / 29.3M wording',
  'QNX developer report: VP sample size behind the 52%',
  'GM shareholder letters: exact ~70% margin wording; 2026 guidance reaffirmed',
  'GM 10-Q: verbatim $0.5B accrual wording',
  'Qualcomm and Tesla primary releases: $1.59B record wording; FSD purchase/subscription split',
  'ISO/SAE 21434: 42 work-product count',
  'China GB 44495 amendment dates; India AIS-189/190 status',
  'Pending deals: Harman–ZF ADAS; Applied Intuition ~$30B round',
];

// ------------------------------------------------------------------ SPEAKER NOTES (by slide id)
window.NOTES = {
  's-cover': 'Lead with the thesis: where can an engineering team win in the SDV value chain? Two maps, eight layers, two candidates after testing our first answer against real companies, and every market figure linked to its source.',
  's-exec': 'The 60-second version: the bottom line, our two current candidates, the earlier targets we dropped and why, and the three claims we test first. Everything after this slide is the evidence.',
  's-why': 'The market is real: $519B by 2035, growing ~4.5× faster than vehicles. Four OEM motives. The $1.5B recall saving is a 2023 forecast, and we say so.',
  's-eco': 'Toggle Before SDV to show the one-loop model, then With SDV and play the four shifts. Click SDV specialists to show where our two current candidates sit, and how dSPACE and Applied Intuition come into the picture.',
  's-vc': 'Every layer sits where it lives in the car: compute in the floor, software on the computer, sensors around the body, the antenna on the roof, the cloud off the car, and the bench before launch. Primary value capture still shifts from per-vehicle economics at the bottom to recurring services at the top. Press Explode to pull the car apart into the same stack as the rows. Lenses: Competition (team ratings), Value capture, and Open pockets, which shows our two candidates and what we dropped. Press Tour the car for a guided pass.',
  's-grow': 'All pools end in 2035, so the $ view compares like with like. ADAS is the biggest dollar pool; switch to %/yr and compute units grow fastest from a small base. Every one of these pools is in a crowded layer, which is why our targets sit beside them. Recurring services are smaller but growing (OnStar +15%, Samsara +30%).',
  's-ws': 'Eleven areas placed by criticality and competition: team hypotheses, not measurements. Four landed in the whitespace. This is Round 1, kept as the record: the numbers on the dots are the Round 1 ranks, and each card says where that position went later. Our current lead was not on this shortlist at all.',
  's-funnel': 'This is Round 1, as scored on 5 Oct. We re-scored all seven open pockets, not just the four we shortlisted, so the shortlist could have been overturned. The top three hold under every single weight change and every single score change we tested. The real close call is #1 vs #2 (21.1 vs 20.0), which Studio 1 interviews should settle. OTA is a clear #3 on priority but has the weakest feasibility and Low confidence. Then set up the next slides: this ranking asks whether a position suits us and the market, not whether we can reach a real buyer.',
  's-bmc': 'Why the question changed. Building the canvases made us look at real companies: dSPACE sells tools, Applied sells software to everyone, Mobileye sells chips per car. They already hold much of what we had targeted, and each taught us something. The brief asks for two; we built three. Note the half-confirmed NVIDIA point if asked.',
  's-round2': 'Five positions by three companies gives 15 pairs, and three pass. Click 20 for the lead, then 17 to show a pass that is only just a pass, then a zonal or OTA cell to show why our Round 1 targets failed. Be upfront that we re-scoped the lead during the screen, and that every score is a hypothesis.',
  's-evolve': 'The key slide. Press Walk through it, or hover a row. For each position: what we thought, what we learned, what we do now. Then the four reasons, what stayed the same, and what we still do not know. Round 1 was not wrong on what we knew; a sharper question and new evidence moved us. Do not compare Round 1 and Round 2 numbers: they use different criteria.',
  's-dossier': 'Our two candidates first. Step through The case, Who decides, Evidence and How we test it. The red strip is what would make us drop it. Below them are the earlier targets, with their original dossiers intact and a gold strip saying what changed. Both candidates are Low confidence on our own rubric, because the key assumption is untested.',
  's-people': 'Six fictional archetypes, ranked by who decides and who we can reach first. Start with Jordan, the first contact, then Morgan, the decision-maker. Click a card for the full persona. The quotes are illustrative, not from interviews.',
  's-next': 'Be candid: the biggest risk is that formal evidence is absent but nobody has asked for it. Then show the Studio 1 plan, the 15 Nov and 15 Dec deadlines, and the rules we follow. Results re-score every pair and feed the B-1.3.4 wedge hypotheses.',
  's-fc': 'If asked about rigour: 43 market claims audited on 13 Oct; 37 verified or corrected; 6 flagged as forecast, estimate, survey or hypothesis; 9 items still need a manual check. The 26 Oct report and BMCs have their own sources and were not part of this audit.',
};

// =====================================================================
//  v7 ADDITIONS: how the thinking changed
//  Round 1 = B-1.3.3 first draft (5 Oct 2026): market attractiveness × team feasibility.
//  Round 2 = B-1.3.3 report (26 Oct 2026): each position × a real company.
//  Round 1 stays in this file unchanged, as the record. Everything below comes from the
//  team's 26 Oct report, the 30 Oct Business Model Canvases and the persona cards in docs/.
//  Scores are team hypotheses until the Studio 1 interviews are done.
// =====================================================================

// post: true keeps these out of the 13 Oct audit's source count.
Object.assign(window.SOURCES, {
  b133v2: { pub: 'B-1.3.3 team report', title: 'Feasibility Screening & Engineering Personas: Applied Intuition, Mobileye, dSPACE (every score is a hypothesis to test in Studio 1)', date: '26 Oct 2026', kind: 'team', url: 'docs/B-1.3.3 Feasibility Screening & Engineering Personas.docx', post: true },
  'bmc-ai': { pub: 'B-1.3.2 team BMC', title: 'Applied Intuition Business Model Canvas v2', date: '30 Oct 2026', kind: 'team', url: 'docs/bmc/Applied_Intuition_BMC_v2.pdf', post: true },
  'bmc-ds': { pub: 'B-1.3.2 team BMC', title: 'dSPACE Business Model Canvas v2', date: '30 Oct 2026', kind: 'team', url: 'docs/bmc/dSPACE_BMC_v2.pdf', post: true },
  'bmc-me': { pub: 'B-1.3.2 team BMC', title: 'Mobileye Business Model Canvas v2', date: '30 Oct 2026', kind: 'team', url: 'docs/bmc/Mobileye_BMC_v2.pdf', post: true },
});

// ------------------------------------------------------------------ ROUND 2: COMPANY SCREEN
// s = [Expertise fit, Differentiation, Evidence of need, Accessibility, Strategic relevance], each 1–5.
window.ROUND2 = {
  date: '26 Oct 2026',
  criteria: [
    { id: 'fit', label: 'Expertise fit', short: 'Fit' },
    { id: 'diff', label: 'Differentiation', short: 'Diff' },
    { id: 'need', label: 'Evidence of need', short: 'Need' },
    { id: 'access', label: 'Accessibility', short: 'Access' },
    { id: 'strat', label: 'Strategic relevance', short: 'Strat' },
  ],
  rule: 'A pair passes only if Expertise fit and Accessibility are both at least 3 and the total is at least 17 of 25. Differentiation of 2 or less makes it a conditional pass, pursued only alongside a full pass.',
  companies: [
    { id: 'ds', name: 'dSPACE', logo: 'dspace', tag: 'EcoCAR Innovation Challenge sponsor' },
    { id: 'ai', name: 'Applied Intuition', logo: 'applied', tag: 'Not a sponsor; reachable in the US' },
    { id: 'me', name: 'Mobileye', logo: 'mobileye', tag: 'Not a sponsor; R&D mostly in Israel' },
  ],
  positions: [
    { id: 'adas', code: 'P5', short: 'ML robustness', name: 'ML robustness evidence', sub: 'Re-scoped from ADAS validation evidence', colour: 'Lthree' },
    { id: 'hil', code: 'P1', short: 'HIL', name: 'SIL-vs-HIL fidelity evidence', sub: 'Narrowed from HIL & virtual-ECU validation', colour: 'Lvv' },
    { id: 'zonal', code: 'P4', short: 'Zonal', name: 'Zonal I/O & migration', sub: 'Round 1 target #2', colour: 'Lone' },
    { id: 'ota', code: 'P2', short: 'OTA', name: 'OTA, commercial & specialty', sub: 'Round 1 target #3', colour: 'Lfour' },
    { id: 'sbom', code: 'P3', short: 'SBOM', name: 'SBOM & provenance', sub: 'Already screened out in Round 1', colour: 'Lcyber' },
  ],
  pairs: {
    'adas.ds': { s: [5, 4, 3, 4, 4], res: 'pass', label: 'Pass', decide: 'Its neural-network workflow is checked by simulation only, and dSPACE sponsors the challenge.', margin: 'Three points of margin. Access falls to 3 unless licence scope is confirmed by 15 Dec 2026.',
      why: ['Its neural-network workflow takes ONNX models into TargetLink through MATLAB; we have Simulink and ML, and α,β-CROWN reads ONNX', 'Checked by MIL/SIL/PIL simulation only. MATLAB’s α,β-CROWN example cuts anyone’s build cost, so our edge is the specification and evidence layer', 'dSPACE takes part in ISO/PAS 8800 and frames “auditable AI”. Need for formal evidence is inferred', 'Sponsor of the 2026 challenge, with a Wixom, MI office. Holds only if licence scope is confirmed', 'SIMPHERA, AURELION and PAS 8800 work; neural-network virtual sensors shown at embedded world 2026'] },
    'adas.ai': { s: [4, 4, 3, 3, 5], res: 'pass', cell: 'Pass, if we find a contact', label: 'Pass, access-dependent', decide: 'Safety roles ask for ML-safety skills, but there is no EcoCAR link. A named contact must agree to talk by 15 Dec 2026.', margin: 'Two points of margin, but Access sits on the floor of 3: losing one point fails it.',
      why: ['ML, CARLA and α,β-CROWN apply; safety-standard literacy is our gap', 'No formal verification in the public toolchain; evidence is statistical and scenario-based', 'ISO/PAS 8800, UL 4600 and “safety of ML systems” appear in postings. Formal-specific demand is unverified', 'No EcoCAR link; a CARLA prototype needs no permission; indirect path through Stellantis; US roles', 'Core business: Dana (Jul 2026) adds evaluation and governance; Neural Sim'] },
    'adas.me': { s: [4, 3, 3, 2, 4], res: 'near', cell: 'Near-miss on access', label: 'Near-miss: fails on access', decide: 'Strong method fit, but R&D sits in Israel and Mobileye is not a sponsor.', margin: 'One warm channel would lift Access to 3 and the total to 17. First route: Stellantis engineers.',
      why: ['Open-source RSS library runs in CARLA; α,β-CROWN fits small perception sub-networks; its networks are proprietary', 'Perception is validated statistically, but RSS shows a strong in-house formal culture', 'Mobileye says high MTBF is critical but not sufficient. Formal-specific demand is unverified', 'Not a sponsor; safety teams in Jerusalem and Germany; open-source RSS is the only direct touchpoint', 'Safety methodology is central; leads IEEE 2846'] },
    'hil.ds': { s: [4, 2, 3, 4, 4], res: 'cond', cell: 'Conditional, deferred', label: 'Conditional pass, deferred', decide: 'Fits our HIL and CAN skills, but dSPACE already covers it. Our only edge is independent real-vehicle data.', margin: 'Exactly at threshold: any lost point fails it. Runs only if licence and bench access are confirmed by 15 Dec 2026.',
      why: ['The Wixom HIL role asks for Simulink, CAN/LIN and C/Python; EcoCAR teams have used dSPACE HIL', 'dSPACE owns HIL and virtual ECUs; our only edge is independent real-vehicle data', 'Bench scarcity and SIL timing gaps appear mainly in dSPACE-authored material; no source shows demand for independent fidelity data', 'Same sponsor channel; same 15 Dec licence condition', 'Core business: SIL–HIL co-simulation launched Jun 2026'] },
    'hil.ai': { s: [4, 2, 3, 3, 3], res: 'fail', label: 'Fail: total', decide: 'Applied builds on benches customers already own, so a cheaper bench adds nothing it lacks.',
      why: ['HIL postings ask for Simulink, CAN, harness, Python and CarSim', 'HIL Sim already layers over existing benches', 'Running bench fleets is a full-time job; 44% of developers name testing as a top bottleneck', 'Not a sponsor; CarSim competition licences unconfirmed for EcoCAR; Stellantis path', '2026 HIL hiring is mostly for its own benches'] },
    'hil.me': { s: [2, 2, 3, 1, 2], res: 'fail', label: 'Fail', decide: 'Its HIL is high-speed camera replay beyond our skills, built in-house, with no channel for us.',
      why: ['A real-time C++ multi-camera replay injector, beyond our skills', 'Built in-house', 'Field engineers debug Mobileye ECUs on customer HIL rigs', 'Not a sponsor; HIL team in Petah Tikva', 'Internal and customer-support work only'] },
    'zonal.ds': { s: [3, 2, 3, 2, 3], res: 'fail', label: 'Fail', decide: 'dSPACE already tests zonal ECUs, and design or migration needs AUTOSAR and production work we lack.',
      why: ['Zonal HIL work uses dSPACE, Simulink, Python and CAN; we lack ISO 26262 and DOORS', 'Vehicle Core configurations and power boards already exist', 'About 100 ECUs and harnesses over 4 km; newest migration content is from 2016', 'A test study is possible; design and migration need work we lack (inference)', 'Tests zonal ECUs; no design or migration tool'] },
    'zonal.ai': { s: [3, 2, 3, 1, 3], res: 'fail', label: 'Fail', decide: 'Migration happens inside multi-year Vehicle OS programs and requires ISO 26262.',
      why: ['Harness, power, CAN and Simulink apply; migration needs AUTOSAR RTE/ARXML, which we lack', 'Applied names the model-to-code gap itself', 'Legacy architectures are a bottleneck; Tier 1 opacity', 'Inside multi-year Vehicle OS programs; ISO 26262 required', 'Zonal migration is core customer work'] },
    'zonal.me': { s: [2, 1, 2, 1, 1], res: 'fail', label: 'Fail', decide: 'Mobileye is absent from zonal work: “zonal” does not appear in its 10-K.',
      why: ['Senior ECU and hardware architect roles', 'No angle for us', 'Legacy migration is never discussed', 'Israel and Germany roles; no channel', '“Zonal” is absent from the 10-K'] },
    'ota.ds': { s: [3, 2, 2, 2, 2], res: 'fail', label: 'Fail', decide: 'dSPACE has no OTA product, and we lack UN R156 and fleet experience.',
      why: ['HIL-based OTA validation uses our HIL and CAN skills', 'An SAE paper already proposes the method', 'No OTA pain on its off-highway page', 'Needs UN R156 and fleet experience we lack (inference)', 'No OTA product; consortium member only'] },
    'ota.ai': { s: [2, 1, 3, 1, 2], res: 'fail', label: 'Fail', decide: 'Applied ships OTA inside Vehicle OS, so we would compete rather than partner. Open-source updaters also exist.',
      why: ['OTA roles need PKI, secure boot and ASIL kept during updates', 'Mender, RAUC and SWUpdate exist; Applied ships OTA in Vehicle OS', 'Multi-ECU orchestration; 15+ year asset life', 'Production, safety-rated; TRATON rollout targets 2028', 'Sold only to very large OEMs'] },
    'ota.me': { s: [2, 1, 2, 1, 1], res: 'fail', label: 'Fail', decide: 'Its OTA is component-level, and OEMs run their own on top.',
      why: ['Same skills gap; component-level OTA', 'OEMs run their own OTA on Mobileye’s base', 'Aftermarket products have no OTA', 'No channel', 'Absent from full-vehicle and off-highway OTA'] },
    'sbom.ds': { s: [2, 1, 2, 2, 3], res: 'fail', label: 'Fail', decide: 'No SBOM pain in its materials, and audit-grade evidence needs credibility we lack.',
      why: ['Same skills gap', 'No angle for us', 'No SBOM pain in dSPACE materials', 'A channel exists, but a credibility gap; security team in Regensburg', 'A security push, but no SBOM step'] },
    'sbom.ai': { s: [2, 1, 3, 2, 2], res: 'fail', label: 'Fail', decide: 'Dedicated SBOM vendors exist, and our cyber background is coursework only.',
      why: ['Role asks for ISO/SAE 21434, R155/R156 and TARA; our cyber is coursework only', 'Dedicated SBOM vendors exist', 'BIS certification began 17 Mar 2026', 'Audit-grade evidence needs credibility we lack', 'Absent as a vendor'] },
    'sbom.me': { s: [2, 1, 3, 1, 2], res: 'fail', label: 'Fail', decide: 'Mobileye consumes compliance tools rather than selling them, and its cyber teams are out of reach.',
      why: ['Roles demand 21434, R155 and ASPICE', 'No angle for us', 'BIS evidence flows to suppliers', 'Cyber teams in Jerusalem; no channel', 'Compliance consumer, not a tool vendor'] },
  },
  notes: 'Mixed-make fleet data and edge-side data selection were not scored against the companies. The report’s verdicts: fleet data is not reconsidered for now; edge-side selection only as an extension of the lead.',
};

// ------------------------------------------------------------------ HOW THE THINKING CHANGED
window.EVOLUTION = {
  timeline: [
    { d: '5 Oct', t: 'Round 1 screen', on: true },
    { d: '13 Oct', t: 'Market claims audited', on: true },
    { d: '26 Oct', t: 'Company screen', on: true },
    { d: '30 Oct', t: 'BMCs v2', on: true },
    { d: '15 Nov', t: 'First interview request' },
    { d: '15 Dec', t: 'Access deadlines' },
    { d: 'End of Studio 1', t: 'Re-score with interviews' },
  ],
  // to = the right-hand column of the trace, in display order
  ends: [
    { id: 'lead', from: 'adas', title: 'Formal robustness evidence for ML', tag: 'Lead candidate', kind: 'lead' },
    { id: 'second', from: 'hil', title: 'SIL-vs-HIL fidelity evidence', tag: 'Second, conditional', kind: 'second' },
    { id: 'ext', from: 'edgeds', title: 'Edge-side data selection', tag: 'Only as a lead extension', kind: 'ext' },
    { id: 'zonal', from: 'zonal', title: 'Zonal migration', tag: 'Dropped', kind: 'out' },
    { id: 'ota', from: 'ota', title: 'OTA for commercial & off-highway', tag: 'Dropped', kind: 'out' },
    { id: 'sbom', from: 'sbom', title: 'SBOM & cyber evidence', tag: 'Still out', kind: 'out' },
    { id: 'fleet', from: 'fleet', title: 'Mixed-make fleet data', tag: 'Not reconsidered', kind: 'out' },
  ],
  stories: {
    adas: {
      thought: 'Validation evidence for mid-size OEMs ranked #4 of 7: critical work, but in the crowded ADAS layer, with middling team fit.',
      learned: 'None of the three companies publicly uses formal neural-network verification. We also found no stated demand from mid-size OEMs, so the segment did not hold. The specific gap sits at large players.',
      now: 'Our lead: formal robustness evidence for ML components, built on our faculty advisor’s verification tool.',
      caveat: 'We redefined this position during the screen, so its pass is not like-for-like with Round 1.',
    },
    hil: {
      thought: 'Our #1: HIL bench time is scarce, virtual ECUs are not yet trusted, and we run benches ourselves.',
      learned: 'dSPACE owns HIL and virtual ECUs, and Applied’s HIL Sim runs on benches customers already own. Being good at HIL gives us empathy, not an advantage. Our only distinct asset is independent real-vehicle data.',
      now: 'Narrowed to one question: what must stay on the bench? Second candidate, dSPACE only, 17 of 25 and exactly at the threshold.',
      caveat: 'Starts only if licence and bench access are confirmed by 15 Dec 2026.',
    },
    zonal: {
      thought: 'Our #2 and a close call with HIL: 77% of architectures zonal or central by 2035, and a real function we could migrate on our test vehicle.',
      learned: 'Migration lives inside OEM programs and needs AUTOSAR, ISO 26262 and freedom-from-interference evidence. dSPACE already tests zonal ECUs and Mobileye is absent. Best score: 13 of 25.',
      now: 'Dropped. The market view stands; we are not the team to reach it.',
      caveat: 'Reopens with AUTOSAR and ISO 26262 training plus a Tier 1 sponsor. A test study might reach about 15, still below the bar.',
    },
    ota: {
      thought: 'Our #3, with Low confidence already: regulation pulls hard, but vendors exist and our assets are weakest here.',
      learned: 'Applied sells OTA inside Vehicle OS deals, Mender, RAUC and SWUpdate are open source, and we lack PKI, secure-boot and R156 experience. Best score: 11 of 25.',
      now: 'Dropped. Round 1’s Low confidence proved right.',
      caveat: 'Reopens with a specialty-OEM design partner and a certified update partner, or folded into the HIL work as OTA validation.',
    },
    sbom: {
      thought: 'Shortlisted from the map, then screened out in Round 1: real need, weak team fit.',
      learned: 'The company screen agreed. None of the three sells SBOM tooling, so none pulls, and audit-grade evidence needs credibility we lack. Best score: 10 of 25.',
      now: 'Still out. Two rounds with different questions reached the same answer.',
      caveat: 'Reopens only with a cybersecurity faculty partner and a supplier design partner.',
    },
    fleet: {
      thought: 'Ranked #6: fleets need it, but no launch or approval depends on it, and telematics incumbents crowd the space.',
      learned: 'The dossiers show no link at any of the three companies, and our formal-verification edge does not apply. It was not scored in Round 2.',
      now: 'Not reconsidered for now.',
      caveat: 'CAN and J1939 skills alone would not stand out in a crowded telematics market (team hypothesis).',
    },
    edgeds: {
      thought: 'Ranked last of 7: cuts data cost, but no launch or approval depends on it, and the market is unproven.',
      learned: 'Applied and dSPACE both describe long-tail data search as a pain. Inputs outside a certified robustness region could be natural upload triggers (our inference).',
      now: 'Not a position of its own. We test it inside the lead’s interviews.',
      caveat: 'It stands or falls with the lead.',
    },
  },
  why: [
    { t: 'We asked a sharper question', d: 'Round 1 asked which positions suit our team and the market. Round 2 asked which real company we could reach, and what we could add that it lacks.' },
    { t: 'We found evidence we didn’t have', d: 'Studying three companies showed that incumbents already hold most of the work behind HIL, zonal and OTA, and that none shows formal ML verification in public.' },
    { t: 'We counted an asset we had missed', d: 'Round 1’s capability list never named our faculty advisor’s verification tool. It became the core of the strongest position.' },
    { t: 'We raised the bar', d: 'Round 2 added must-haves: we must be able to do the work and reach the company, and a score of mostly 3s no longer passes.' },
  ],
  stayed: [
    'The market map and the thesis: the opening is pre-launch engineering work',
    'Integration and V&V remains the fastest-growing slice of auto software spend',
    'SBOM stays out, and our HIL skills stay useful',
  ],
  unknown: [
    'Whether anyone wants this: formal evidence is absent, but no one has asked for it yet',
    'Whether the tool can certify networks of practical size within a build’s time budget',
    'Whether dSPACE will act as a channel: sponsorship is not product interest',
  ],
  caution: 'Round 1 priority (feasibility × market) and Round 2 totals use different criteria, so the numbers should not be compared directly. Both are team scores, not yet tested in interviews.',
};

// ------------------------------------------------------------------ B-1.3.2 BUSINESS MODELS
window.BMCS = [
  {
    id: 'ds', name: 'dSPACE', logo: 'dspace', colour: '#4fd1c5', layers: 'Integration & V&V', role: 'Sells the test tools',
    what: 'Test and simulation tools that help carmakers validate vehicle software before it reaches the road',
    stats: [['>€460M', 'revenue 2024, +14%'], ['>2,900', 'employees'], ['1988', 'founded, private']],
    money: [['core', 'Test hardware systems (HIL, prototyping)'], ['core', 'Software tool licences'], ['core', 'Engineering services, maintenance and training'], ['growth', 'Cloud validation (SIMPHERA)']],
    moat: 'Benches, models and test cases built on dSPACE get reused for years, so switching is costly (analyst view).',
    watch: 'About 300 staff on short-time work since May 2026 because of weak orders.',
    lesson: 'It owns HIL, so we should not compete there. But its neural-network workflow has no formal check, and it sponsors the challenge.',
    result: '20 of 25: lead passes', resKind: 'pass', file: 'docs/bmc/dSPACE_BMC_v2.pdf', src: 'bmc-ds',
  },
  {
    id: 'ai', name: 'Applied Intuition', logo: 'applied', colour: '#f6ad55', layers: 'Integration & V&V, software platforms', role: 'Sells software to everyone',
    what: 'Vehicle software, simulation and autonomy for cars, trucks, mining, construction, agriculture and defense',
    stats: [['$15B', 'valuation, Jun 2025'], ['~$400M', 'ARR end-2024, reported'], ['18 of 20', 'top non-Chinese carmakers']],
    money: [['core', 'Software licences by seat, workload and module (reported)'], ['growth', 'Vehicle OS and autonomy licensing (terms undisclosed)'], ['core', 'Integration and customization services (reported)'], ['growth', 'Government contracts, including a CDAO ceiling of up to $171M']],
    moat: 'Lands with one tool, then expands. Engineers embed with customer teams on multi-year partnerships.',
    watch: 'ARR is press-reported, not company-disclosed. Contract ceilings are not revenue.',
    lesson: 'Its evidence is statistical and scenario-based, while its safety roles ask for ISO/PAS 8800 and UL 4600. No warm way in yet.',
    result: '19 of 25: passes if we find a contact', resKind: 'cond', file: 'docs/bmc/Applied_Intuition_BMC_v2.pdf', src: 'bmc-ai',
  },
  {
    id: 'me', name: 'Mobileye', logo: 'mobileye', colour: '#b794f4', layers: 'ADAS & automated driving, compute', role: 'Sells chips per vehicle',
    what: 'Vision chips and driving software sold per vehicle; robotaxis and robots are early bets',
    stats: [['$1.89B', 'revenue FY2025, +15%'], ['~$48.5', 'average per system, Q2 2026'], ['~4,130', 'employees; Intel owns ~77%']],
    money: [['core', 'EyeQ chip sales through Tier 1s: about 92% of revenue'], ['growth', 'SuperVision and premium ADAS systems, per vehicle'], ['growth', 'Cloud-Enhanced ADAS, with higher profit per unit'], ['future', 'Robotaxi rides (target ~$125k per vehicle a year)']],
    moat: 'Repeat awards from all top-10 customers, locked in at design win, with 250M+ vehicles built with EyeQ.',
    watch: 'The $3.8B goodwill writedown in Q1 2026 is non-cash: it drives the GAAP loss but is not an operating cost.',
    lesson: 'A very different model: hardware margin per car, sold through Tier 1s. Strong formal culture, but no route in for us yet.',
    result: '16 of 25: near-miss on access', resKind: 'near', file: 'docs/bmc/Mobileye_BMC_v2.pdf', src: 'bmc-me',
  },
];
window.BMC_NOTE = 'The brief asks for two companies at different stages of the value chain; we built three. Data as of 30 Oct 2026. One point is only half confirmed: the dSPACE canvas lists NVIDIA as a partner for AI scene generation. dSPACE confirms the NuRec integration, but no primary source places it in NVIDIA Halos.';

// ------------------------------------------------------------------ B-1.3.3 PERSONAS (26 Oct report)
window.PERSONAS = [
  { code: 'dS-1', name: 'Morgan Hale', ini: 'MH', co: 'ds', title: 'Product Manager, AI code-generation', company: 'dSPACE', tag: 'Decision-maker', prime: true, rank: 2, role: 'Decides whether our robustness step enters the TargetLink neural-network workflow.', quote: 'Simulation tells me the C code does what the network does. It doesn’t tell me the network does the right thing everywhere in its envelope.', img: 'docs/personas/dS-1 Morgan Hale@2x.png' },
  { code: 'dS-2', name: 'Jordan Pike', ini: 'JP', co: 'ds', title: 'HIL Applications Engineer', company: 'dSPACE Inc., Wixom', tag: 'Gatekeeper (access)', rank: 1, role: 'Our first contact, reachable through EcoCAR sponsorship. Can route us to product management.', quote: 'Half my week is explaining what has to stay on the bench and what can go virtual.', img: 'docs/personas/dS-2 Jordan Pike@2x.png' },
  { code: 'dS-3', name: 'Taylor Brandt', ini: 'TB', co: 'ds', title: 'HIL / Virtual-Validation Lead', company: 'OEM using dSPACE', tag: 'User / influencer', rank: 3, role: 'The engineer who would actually use our evidence. Reachable via Stellantis, an EcoCAR sponsor.', quote: 'If it plugs into the chain I already run, I’ll try it. If it’s another island, it won’t survive the next budget round.', img: 'docs/personas/dS-3 Taylor Brandt@2x.png' },
  { code: 'AI-1', name: 'Rhea Calloway', ini: 'RC', co: 'ai', title: 'Senior System Safety Engineer', company: 'Applied Intuition', tag: 'Gatekeeper (veto)', rank: 4, role: 'Accepts or blocks new evidence types in the safety case.', quote: 'What I don’t have is a sentence I can defend to an assessor about the inputs we never sampled.', img: 'docs/personas/AI-1 Rhea Calloway@2x.png' },
  { code: 'AI-2', name: 'Daniel Ferreira', ini: 'DF', co: 'ai', title: 'V&V Lead, Autonomy', company: 'Applied Intuition', tag: 'Decision-maker (methods)', rank: 5, role: 'Decides which validation methods get adopted. Cares about runtime per build more than proofs.', quote: 'Give me a number I can trace to a claim, and tell me how long it takes per build.', img: 'docs/personas/AI-2 Daniel Ferreira@2x.png' },
  { code: 'ME-1', name: 'Avery Lennox', ini: 'AL', co: 'me', near: true, title: 'Safety Assurance Expert', company: 'Mobileye', tag: 'Influencer (method owner)', rank: 9, role: 'Near-miss persona (16 of 25, fails on access). Kept for when a warm introduction opens.', quote: 'We proved the policy. The open question is how much of the perception argument can be more than statistics.', img: 'docs/personas/ME-1 Avery Lennox@2x.png' },
];
window.PERSONA_INSIGHTS = [
  { t: 'Start with field engineers', d: 'Applications and field engineers are the most reachable US contacts at all three companies.' },
  { t: 'Win the safety gatekeeper', d: 'They hold a veto, so our output must speak in claims, assumptions and evidence.' },
  { t: 'Sell evidence, not a verifier', d: 'The verifier is open source. What gatekeepers need is a certificate that fits their safety case.' },
];

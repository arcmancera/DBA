export interface KeyMetric {
  id: string;
  value: string;
  unit?: string;
  label: string;
  context: string;
  caseId: 'coca-cola' | 'alibaba';
}

export interface QuestionFinding {
  id: string;
  number: string;
  shortTitle: string;
  question: string;
  coreFinding: string;
  talkingPoints: string[];
  hrmConcepts: string[];
  dataHighlight?: {
    stat: string;
    caption: string;
  };
  riskOrCaveat: string;
  references: {
    citation: string;
    url?: string;
  }[];
}

export interface CaseStudyData {
  id: 'coca-cola' | 'alibaba';
  indexLabel: string;
  title: string;
  regionLabel: string;
  executiveSummary: string;
  dominantModel: string;
  primaryChallenge: string;
  questions: QuestionFinding[];
}

export interface ComparisonRow {
  dimension: string;
  cocaCola: string;
  alibaba: string;
}

export const HERO_METRICS: KeyMetric[] = [
  {
    id: 'cc-impact',
    value: '$10.4B',
    label: 'Coca-Cola Africa Economic Impact',
    context: 'Supports 1M+ jobs across the African value chain (2025)',
    caseId: 'coca-cola',
  },
  {
    id: 'cc-suppliers',
    value: '83%',
    label: 'Local African Procurement',
    context: '$4.3B spent with African suppliers in 2024',
    caseId: 'coca-cola',
  },
  {
    id: 'ali-growth',
    value: '+33%',
    label: 'Alibaba Int’l Retail Growth',
    context: 'Year-over-year international retail revenue in FY 2025',
    caseId: 'alibaba',
  },
  {
    id: 'ali-ebita',
    value: 'RMB 15.1B',
    label: 'Alibaba Int’l EBITA Loss',
    context: 'Adjusted digital commerce division loss in FY 2025',
    caseId: 'alibaba',
  },
];

export const CASE_STUDIES: CaseStudyData[] = [
  {
    id: 'coca-cola',
    indexLabel: 'Case Study 01',
    title: 'Coca-Cola’s Cross-Cultural Management in Africa',
    regionLabel: '54 African Markets · Glocalization & Shared Value',
    executiveSummary:
      'Coca-Cola pairs global product quality and brand identity with decentralized local bottling partnerships, culturally resonant marketing, and large-scale local supplier ecosystems—while navigating infrastructure deficits, political risk, and future leadership localization.',
    dominantModel: 'Normative integration + polycentric staffing (moving toward regiocentric/geocentric)',
    primaryChallenge: 'Maintaining consistent quality and ethics across autonomous local partners amid infrastructure and political volatility',
    questions: [
      {
        id: 'cc-q1',
        number: 'Question 1',
        shortTitle: 'Global Consistency vs. Local Responsiveness',
        question:
          'How has Coca-Cola balanced global consistency with local responsiveness in its African operations?',
        coreFinding:
          'Coca-Cola executes a glocalization strategy: headquarters protects core product quality and corporate standards, while local bottling partners manage production, distribution, and local business relationships.',
        talkingPoints: [
          'Maintains global brand identity and strict product quality benchmarks across all markets.',
          'Delegates manufacturing, distribution, and local relationship management to local bottling partners.',
          'Embeds cultural relevance via localized advertisements, regional sports sponsorships, and local hiring.',
          'Requires strong coordination, continuous training, and partner accountability so operational flexibility does not erode ethical or quality standards.',
        ],
        hrmConcepts: ['Glocalization', 'Normative Integration', 'Polycentric Staffing', 'Hofstede Cultural Dimensions'],
        dataHighlight: {
          stat: 'Core vs. Local Split',
          caption: 'Global standards centralized at HQ; production, distribution, and community outreach decentralized to regional bottlers.',
        },
        riskOrCaveat:
          'Granting operational flexibility to local partners creates quality, ethics, and performance consistency risks without active oversight.',
        references: [
          {
            citation:
              'Hofstede, G. (2011). Dimensionalizing cultures: The Hofstede model in context. Online Readings in Psychology and Culture, 2(1).',
            url: 'https://doi.org/10.9707/2307-0919.1014',
          },
          {
            citation: 'The Coca-Cola Company. (n.d.). The Coca-Cola system.',
            url: 'https://www.coca-colacompany.com/about-us/coca-cola-system',
          },
        ],
      },
      {
        id: 'cc-q2',
        number: 'Question 2',
        shortTitle: 'Cross-Cultural Strategy & Brand Equity',
        question:
          'In what ways has Coca-Cola’s cross-cultural strategy contributed to its brand equity in Africa?',
        coreFinding:
          'By linking its brand to local languages, cultural traditions, football sponsorships, and women’s entrepreneurship, Coca-Cola creates favorable, strong, and unique brand associations grounded in consumer trust.',
        talkingPoints: [
          'Local-language campaigns, cultural storytelling, and football sponsorships tie the brand to shared community identity (Keller, 1993).',
          'Employing local talent strengthens cultural intelligence and lowers the risk of costly cultural misinterpretation.',
          'The 5by20 initiative links brand reputation to women’s entrepreneurial development and economic inclusion.',
          'Long-term brand equity requires authentic, sustained community investment rather than treating culture solely as a promotional hook.',
        ],
        hrmConcepts: ['Customer-Based Brand Equity (Keller)', 'Cultural Intelligence', 'Cross-Cultural Communication', 'Economic Inclusion'],
        dataHighlight: {
          stat: '5by20 Initiative',
          caption: 'Connects commercial brand positioning directly to women’s economic empowerment and local community welfare.',
        },
        riskOrCaveat:
          'Using cultural adaptation purely as short-term marketing without genuine community engagement undermines consumer trust.',
        references: [
          {
            citation: 'Coca-Cola Beverages Africa. (n.d.). Economic inclusion.',
            url: 'https://www.ccbagroup.com/sustainability/economic-inclusion/',
          },
          {
            citation:
              'Keller, K. L. (1993). Conceptualizing, measuring, and managing customer-based brand equity. Journal of Marketing, 57(1), 1–22.',
            url: 'https://doi.org/10.1177/002224299305700101',
          },
        ],
      },
      {
        id: 'cc-q3',
        number: 'Question 3',
        shortTitle: 'Local Partnerships & Shared Value',
        question:
          'Evaluate the effectiveness of Coca-Cola’s partnerships with local businesses and community initiatives in building sustainable operations.',
        coreFinding:
          'Local sourcing and community partnerships build operational resilience and Creating Shared Value (CSV), generating $10.4B in economic impact—though true effectiveness requires tracking long-term income and labor outcomes.',
        talkingPoints: [
          'Spent $4.3 billion on African suppliers in 2024 (83% of total African procurement), reducing import reliance.',
          'Coca-Cola system generates a $10.4 billion economic impact across Africa and supports over 1 million jobs (2025 study).',
          '5by20 provided business training and coaching to approximately 2 million women entrepreneurs across CCBA markets.',
          'Effectiveness must go beyond spend and headcount to monitor business survival, income gains, working conditions, and environmental impact.',
        ],
        hrmConcepts: ['Creating Shared Value (Porter & Kramer)', 'CSR & Gender Inclusion', 'Supply Chain Resilience', 'Impact Accountability'],
        dataHighlight: {
          stat: '$4.3B · 83% · 1M+ Jobs',
          caption: '2024 African supplier spend (83% of procurement), $10.4B total value-chain impact, and ~2M women entrepreneurs trained.',
        },
        riskOrCaveat:
          'Measuring success solely by procurement dollars or trainee counts misses long-term business survival, fair labor, and ecological outcomes.',
        references: [
          {
            citation: 'Coca-Cola Beverages Africa. (n.d.). Economic inclusion.',
            url: 'https://www.ccbagroup.com/sustainability/economic-inclusion/',
          },
          {
            citation: 'Porter, M. E., & Kramer, M. R. (2011). Creating shared value. Harvard Business Review, 89(1–2), 62–77.',
            url: 'https://hbr.org/2011/01/the-big-idea-creating-shared-value',
          },
          {
            citation:
              'The Coca-Cola Company. (2025, June 23). New study shows the Coca-Cola system has an economic impact of $10.4 billion across its value chain in Africa, supporting more than 1 million jobs.',
            url: 'https://www.coca-cola.com/xe/en/media-center/seia-press-release-2025',
          },
        ],
      },
      {
        id: 'cc-q4',
        number: 'Question 4',
        shortTitle: 'Cultural & Operational Challenges',
        question:
          'What are the key cultural challenges Coca-Cola faced in Africa, and how did they address them?',
        coreFinding:
          'Extreme linguistic, religious, and custom diversity made uniform management unworkable, compounded by weak transport infrastructure and political instability across 54 markets.',
        talkingPoints: [
          'Diverse languages, religious norms, social customs, and tastes prevented any single standardized management or ad playbook.',
          'Addressed cultural gaps via local hiring, culturally adapted campaigns, and local bottling partnerships.',
          'Mitigated poor transportation networks and distribution costs through decentralized suppliers and distributors across 54 African markets.',
          'Localization alone cannot eliminate political instability or macro risk—continuous local assessment and intercultural training remain essential.',
        ],
        hrmConcepts: ['Multicultural Management', 'Decentralized Value Chain', 'Hofstede Workplace Expectations', 'Operational Resilience'],
        dataHighlight: {
          stat: '54 African Markets',
          caption: 'Decentralized local bottlers, suppliers, and distributors absorb infrastructure bottlenecks and adapt to local conditions.',
        },
        riskOrCaveat:
          'Decentralized localization reduces cultural friction but cannot insulate operations or staff security from political instability.',
        references: [
          {
            citation:
              'Hofstede, G. (2011). Dimensionalizing cultures: The Hofstede model in context. Online Readings in Psychology and Culture, 2(1).',
            url: 'https://doi.org/10.9707/2307-0919.1014',
          },
          {
            citation: 'The Coca-Cola Company. (n.d.). The Coca-Cola system value chain: A local footprint driving growth across Africa.',
            url: 'https://www.coca-cola.com/xe/en/sustainability/the-coca-cola-system',
          },
        ],
      },
      {
        id: 'cc-q5',
        number: 'Question 5',
        shortTitle: 'Future Competitiveness Strategy',
        question:
          'How can Coca-Cola further strengthen its cross-cultural management strategies to enhance its long-term competitiveness in emerging African markets?',
        coreFinding:
          'To sustain competitiveness, Coca-Cola should shift toward regiocentric/geocentric leadership pipelines, invest in digital workforce upskilling, institutionalize advisory councils, and enforce measurable cultural KPIs.',
        talkingPoints: [
          'Build regional leadership pipelines (regiocentric & geocentric staffing) to reduce expatriate reliance and formalize cultural intelligence training (Ang et al., 2007).',
          'Invest in digital workforce planning, upskilling, and university partnerships in digital ops, supply chain, and sustainable production (WEF: 85% of employers prioritize upskilling).',
          'Launch local advisory councils uniting employees, partners, and communities to detect cultural and operational risks early.',
          'Track accountability via measurable KPIs: local leadership representation, employee retention, cultural competency, and supplier sustainability.',
        ],
        hrmConcepts: ['Regiocentric & Geocentric Staffing', 'Cultural Intelligence (Ang et al.)', 'Workforce Upskilling', 'Participatory Management'],
        dataHighlight: {
          stat: '85% Global Benchmark',
          caption: 'Share of surveyed employers worldwide prioritizing workforce upskilling (World Economic Forum, 2025).',
        },
        riskOrCaveat:
          'Without explicit leadership representation and retention metrics, diversity initiatives risk remaining aspirational rather than operational.',
        references: [
          {
            citation:
              'Ang, S., Van Dyne, L., Koh, C., Ng, K. Y., Templer, K. J., Tay, C., & Chandrasekar, N. A. (2007). Cultural intelligence: Its measurement and effects on cultural judgment and decision making, cultural adaptation and task performance. Management and Organization Review, 3(3), 335–371.',
            url: 'https://doi.org/10.1111/j.1740-8784.2007.00082.x',
          },
          {
            citation: 'World Economic Forum. (2025). The future of jobs report 2025.',
            url: 'https://www.weforum.org/publications/the-future-of-jobs-report-2025/',
          },
        ],
      },
    ],
  },
  {
    id: 'alibaba',
    indexLabel: 'Case Study 02',
    title: 'Alibaba’s Global Expansion and Cultural Integration',
    regionLabel: 'Southeast Asia (Lazada) · Türkiye (Trendyol) · Global Markets',
    executiveSummary:
      'Alibaba expanded internationally through acquisitions and localized commerce ecosystems, achieving +33% international retail revenue growth in FY 2025—yet continues to face adjusted EBITA losses (RMB 15.1B), HQ–subsidiary friction, and country-of-origin trust hurdles.',
    dominantModel: 'Normative integration + polycentric regional teams (geocentric shift recommended)',
    primaryChallenge: 'Bridging Chinese HQ practices with subsidiary autonomy while overcoming geopolitical and country-of-origin perceptions',
    questions: [
      {
        id: 'ali-q1',
        number: 'Question 1',
        shortTitle: 'Integration Strategies & Mixed Results',
        question:
          'What cultural integration strategies has Alibaba used in its global expansion, and how effective have they been?',
        coreFinding:
          'Alibaba used acquisitions (Lazada), strategic investments (Trendyol), and service localization rather than copying its Chinese model—delivering +33% revenue growth in FY 2025 alongside an RMB 15.1B adjusted EBITA loss.',
        talkingPoints: [
          'Entered Southeast Asia (Lazada) and Türkiye (Trendyol) to gain instant customer networks, local expertise, and commercial ties.',
          'Adapted payment systems, consumer workflows, and business practices to local conditions instead of replicating its domestic China model.',
          'Blended normative integration and polycentric staffing with organizational learning across national and corporate cultures (Barkema & Vermeulen, 1998).',
          'Effectiveness is mixed: FY 2025 international retail revenue rose +33% and Lazada cut operating losses, yet the international digital commerce division still posted an adjusted EBITA loss of ~RMB 15.1 billion.',
        ],
        hrmConcepts: ['Cross-Border M&A', 'Organizational Learning (Barkema & Vermeulen)', 'Polycentric Staffing', 'Subsidiary Autonomy'],
        dataHighlight: {
          stat: '+33% Rev / -RMB 15.1B EBITA',
          caption: 'FY 2025 commercial expansion and Lazada loss reduction offset by persistent international division adjusted EBITA losses.',
        },
        riskOrCaveat:
          'Acquiring local platforms secures market entry, but does not automatically produce cultural integration or sustainable profitability.',
        references: [
          {
            citation: 'Alibaba Group Holding Limited. (2025). March quarter 2025 and full fiscal year 2025 results.',
            url: 'https://www.sec.gov/Archives/edgar/data/1577552/000110465925049400/tm2515233d1_ex99-1.htm',
          },
          {
            citation:
              'Barkema, H. G., & Vermeulen, F. (1998). International expansion through start-up or acquisition: A learning perspective. Academy of Management Journal, 41(1), 7–26.',
            url: 'https://doi.org/10.5465/256894',
          },
        ],
      },
      {
        id: 'ali-q2',
        number: 'Question 2',
        shortTitle: 'Bridging HQ & Foreign Subsidiaries',
        question:
          'How can Alibaba better manage cultural differences between its Chinese headquarters and foreign subsidiaries?',
        coreFinding:
          'Alibaba must shift from one-way HQ conformity to a two-way learning model combining clear communication protocols, balanced subsidiary autonomy, and reciprocal cultural intelligence training.',
        talkingPoints: [
          'Establish cross-cultural communication protocols bridging high-context and low-context styles via structured feedback and multilingual docs (Stahl et al., 2010).',
          'Grant Lazada and Trendyol authority over local recruitment, motivation, and operations while HQ retains governance, finance, and cybersecurity oversight.',
          'Implement reciprocal cross-cultural training, leadership exchanges, and multicultural project teams for both Chinese executives and regional staff (Ang et al., 2007).',
          'Treat cultural integration as mutual adaptation rather than forcing subsidiaries to mirror Hangzhou HQ norms.',
        ],
        hrmConcepts: ['High- vs. Low-Context Communication', 'Multicultural Teams (Stahl et al.)', 'Reciprocal CQ Training', 'Two-Way Learning'],
        dataHighlight: {
          stat: '3-Pillar Governance Split',
          caption: 'HQ retains governance, financial accountability, and cybersecurity; subsidiaries lead recruitment, motivation, and local execution.',
        },
        riskOrCaveat:
          'Poorly managed cultural diversity increases interpersonal conflict and erodes team cohesion rather than unlocking creativity.',
        references: [
          {
            citation:
              'Ang, S., Van Dyne, L., Koh, C., Ng, K. Y., Templer, K. J., Tay, C., & Chandrasekar, N. A. (2007). Cultural intelligence: Its measurement and effects on cultural judgment and decision making, cultural adaptation and task performance. Management and Organization Review, 3(3), 335–371.',
            url: 'https://doi.org/10.1111/j.1740-8784.2007.00082.x',
          },
          {
            citation:
              'Stahl, G. K., Maznevski, M. L., Voigt, A., & Jonsen, K. (2010). Unraveling the effects of cultural diversity in teams: A meta-analysis of research on multicultural work groups. Journal of International Business Studies, 41, 690–709.',
            url: 'https://doi.org/10.1057/jibs.2009.85',
          },
        ],
      },
      {
        id: 'ali-q3',
        number: 'Question 3',
        shortTitle: 'Leadership & Organizational Culture',
        question:
          'Evaluate Alibaba’s approach to leadership and organizational culture in the context of cross-border management.',
        coreFinding:
          'Alibaba’s strong values-based culture aligns global operations, but over-reliance on either rigid HQ leadership or isolated local leaders creates organizational divides—pointing to a geocentric leadership model.',
        talkingPoints: [
          'Core values—customer value, innovation, teamwork, adaptability—are embedded into recruitment, pay, and promotions (Schein & Schein, 2017).',
          'HQ-driven leadership strengthens strategic coordination, but rigid transfer suppresses local participation and managerial independence.',
          'Regional appointments introduce polycentric elements, yet excessive polarization between HQ and local managers creates internal silos.',
          'Adopting geocentric staffing (competence and intercultural capability over nationality) and rewarding inclusive leadership in evaluations closes the gap.',
        ],
        hrmConcepts: ['Organizational Culture (Schein & Schein)', 'Values-Based HR Alignment', 'Polycentric vs. Geocentric Leadership', 'Inclusive Evaluation'],
        dataHighlight: {
          stat: '4 Core Cultural Pillars',
          caption: 'Customer value, innovation, teamwork, and adaptability anchored in hiring, compensation, and promotion systems.',
        },
        riskOrCaveat:
          'Polarizing between HQ-centric control and isolated local teams fragments global alignment and weakens cross-border execution.',
        references: [
          {
            citation: 'Alibaba Group. (n.d.). Alibaba Group milestones. Official corporate website.',
          },
          {
            citation: 'Schein, E. H., & Schein, P. A. (2017). Organizational culture and leadership (5th ed.). Wiley.',
          },
        ],
      },
      {
        id: 'ali-q4',
        number: 'Question 4',
        shortTitle: 'Country-of-Origin & Global Positioning',
        question:
          'How do cultural perceptions of Chinese companies influence Alibaba’s brand positioning in global markets?',
        coreFinding:
          'The country-of-origin effect cuts both ways: China’s tech reputation aids innovation and affordability, while government, data privacy, and geopolitical concerns require ethical universalism and transparent governance.',
        talkingPoints: [
          'Country-of-origin perceptions shape buyer trust and product evaluations regardless of actual service quality (Verlegh & Steenkamp, 1999).',
          'Positive signal: Chinese tech scale reinforces reputation for innovation and competitive pricing.',
          'Negative signal: Concerns over state influence, data privacy, corporate transparency, trade restrictions, and regulatory scrutiny hurt partnerships and investor confidence (Form 20-F, 2026).',
          'Solution: Embrace ethical universalism, independent compliance, local data-protection adherence, and credible regional leaders to position as a globally responsible tech firm.',
        ],
        hrmConcepts: ['Country-of-Origin Effect (Verlegh & Steenkamp)', 'Ethical Universalism', 'Transparent Governance', 'Geopolitical Risk Management'],
        dataHighlight: {
          stat: '2026 Form 20-F Risk Disclosure',
          caption: 'Trade restrictions, national security concerns, and regulatory scrutiny explicitly flagged as threats to reputation and expansion.',
        },
        riskOrCaveat:
          'Distancing from Chinese identity is less effective than proving accountability, independent compliance, and local data protection.',
        references: [
          {
            citation: 'Alibaba Group Holding Limited. (2026). Annual report for the fiscal year ended March 31, 2026 (Form 20-F).',
            url: 'https://data.alibabagroup.com/ir_filings/SEC/BABA/000119312526231755/baba-20260331.htm',
          },
          {
            citation:
              'Verlegh, P. W. J., & Steenkamp, J. B. E. M. (1999). A review and meta-analysis of country-of-origin research. Journal of Economic Psychology, 20(5), 521–546.',
            url: 'https://doi.org/10.1016/S0167-4870(99)00023-9',
          },
        ],
      },
      {
        id: 'ali-q5',
        number: 'Question 5',
        shortTitle: 'Lessons from Microsoft & IBM',
        question:
          'What lessons can Alibaba learn from other multinational tech companies in managing cross-cultural operations?',
        coreFinding:
          'Alibaba can benchmark Microsoft’s localized D&I and Employee Resource Groups alongside IBM’s global SkillsBuild continuous learning model—adapting both to fit regional workforce expectations.',
        talkingPoints: [
          'Microsoft (2024 Global D&I Report): Global inclusion principles paired with local context and Employee Resource Groups (ERGs) give subsidiary staff representation and growth.',
          'IBM (SkillsBuild / WEF): Continuous global upskilling supporting 30M+ learners shows how regional learning centers can fuse tech skills, cultural intelligence, and leadership.',
          'Aligns directly with global workforce planning, upskilling, and reskilling principles.',
          'Crucial guardrail: Benchmark rather than copy Western HR practices blindly—adapt frameworks to Alibaba’s culture and regional norms.',
        ],
        hrmConcepts: ['Localized D&I & ERGs (Microsoft)', 'Continuous Upskilling (IBM SkillsBuild)', 'Regional Learning Centers', 'Context-Sensitive Benchmarking'],
        dataHighlight: {
          stat: '30M+ Learners (IBM Benchmark)',
          caption: 'IBM SkillsBuild global reskilling scale provides a blueprint for Alibaba regional learning centers.',
        },
        riskOrCaveat:
          'Directly transplanting Western HR policies without checking cultural compatibility can backfire with regional teams.',
        references: [
          {
            citation: 'Microsoft. (2024). 2024 global diversity and inclusion report.',
            url: 'https://www.microsoft.com/en-us/diversity/inside-microsoft/annual-report',
          },
          {
            citation: 'World Economic Forum. (n.d.). IBM commits to supporting more than 30 million individuals through skills-development programs.',
            url: 'https://initiatives.weforum.org/reskilling-revolution/case-study-details/ibm-commits-to-train-2-million-in-artificial-intelligence/aJYTG00000005Sj4AI',
          },
        ],
      },
    ],
  },
];

export const COMPARISON_MATRIX: ComparisonRow[] = [
  {
    dimension: 'Market Entry & Operating Model',
    cocaCola: 'Decentralized network of local bottlers, suppliers, and distributors across 54 African markets.',
    alibaba: 'Cross-border M&A (Lazada in SEA) and strategic equity investments (Trendyol in Türkiye) with localized payments.',
  },
  {
    dimension: 'Global HRM Staffing Model',
    cocaCola: 'Normative integration + polycentric staffing; recommends shift to regiocentric & geocentric pipelines.',
    alibaba: 'Strong HQ values + polycentric regional leaders; recommends geocentric selection based on intercultural competence.',
  },
  {
    dimension: 'Quantitative Proof & Performance',
    cocaCola: '$10.4B value-chain impact, 1M+ jobs, $4.3B (83%) local supplier spend, ~2M women entrepreneurs in 5by20.',
    alibaba: '+33% FY 2025 international retail revenue growth & Lazada loss reduction, offset by ~RMB 15.1B adjusted EBITA loss.',
  },
  {
    dimension: 'Primary Cultural & Operational Risks',
    cocaCola: 'Partner quality/ethics variance, poor transport networks, linguistic/religious diversity, political instability.',
    alibaba: 'HQ-imposed practices, high/low-context friction, profitability lag, country-of-origin & geopolitical scrutiny.',
  },
  {
    dimension: 'Priority Strategic Actions',
    cocaCola: 'Local leadership pipelines, digital university upskilling (WEF 85% trend), local advisory councils & KPIs.',
    alibaba: 'Two-way communication protocols, subsidiary operational autonomy, ethical universalism, ERGs & regional learning centers.',
  },
];

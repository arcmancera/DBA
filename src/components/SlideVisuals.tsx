import React, { useState } from 'react';

interface SlideVisualsProps {
  slideId: string;
}

export const SlideVisuals: React.FC<SlideVisualsProps> = ({ slideId }) => {
  const [selectedNode, setSelectedNode] = useState<number>(0);

  switch (slideId) {
    case 'slide-title':
    case 'slide-metrics': {
      const metrics = [
        { label: 'Coca-Cola Value Chain Impact', value: '$10.4B', pct: 100, color: '#E61D2B', textColor: '#B90E18', note: 'Supports 1M+ jobs across Africa (2025)' },
        { label: 'Coca-Cola Local Procurement', value: '83%', pct: 83, color: '#E61D2B', textColor: '#B90E18', note: '$4.3B spent on African suppliers (2024)' },
        { label: 'WEF Employer Upskilling Priority', value: '85%', pct: 85, color: '#B90E18', textColor: '#B90E18', note: 'Global benchmark cited for Africa workforce reskilling' },
        { label: 'Alibaba Int’l Retail Growth', value: '+33%', pct: 33, color: '#FF6A00', textColor: '#C2410C', note: 'FY 2025 YoY growth (vs. -RMB 15.1B adj. EBITA loss)' },
      ];
      const active = metrics[selectedNode % metrics.length];
      return (
        <div className="border border-[#E5E0D5] bg-[#F4F0E8]/70 p-5">
          <div className="flex items-baseline justify-between border-b border-[#E5E0D5] pb-2.5">
            <span className="text-xs font-semibold uppercase tracking-wider text-[#57534E]">
              Interactive Metric Explorer
            </span>
            <span className="font-mono text-xs tabular-nums text-[#57534E]">
              Click bar to inspect
            </span>
          </div>
          <div className="mt-4 space-y-3">
            {metrics.map((m, idx) => {
              const isSelected = idx === (selectedNode % metrics.length);
              return (
                <button
                  key={m.label}
                  type="button"
                  onClick={() => setSelectedNode(idx)}
                  className={`block w-full text-left p-2.5 border transition-colors ${
                    isSelected
                      ? 'border-[#1C1917] bg-[#FBF9F5]'
                      : 'border-transparent hover:bg-[#FBF9F5]/60'
                  }`}
                >
                  <div className="flex items-baseline justify-between gap-2 text-xs">
                    <span className="font-medium text-[#1C1917]">{m.label}</span>
                    <span className="font-mono font-semibold tabular-nums" style={{ color: m.textColor }}>
                      {m.value}
                    </span>
                  </div>
                  <div className="mt-1.5 h-2.5 w-full bg-[#E5E0D5]">
                    <div
                      className="h-full transition-all duration-200"
                      style={{ width: `${m.pct}%`, backgroundColor: m.color }}
                    />
                  </div>
                </button>
              );
            })}
          </div>
          <p className="mt-3 border-t border-[#E5E0D5] pt-3 text-xs text-[#57534E]">
            <span className="font-semibold text-[#1C1917]">{active.label}: </span>
            {active.note}
          </p>
        </div>
      );
    }

    case 'cc-q1': {
      const layers = [
        {
          title: 'Global Consistency (HQ Standards)',
          items: ['Core brand identity & beverage formulas', 'Corporate quality & safety benchmarks', 'Normative values integration'],
          detail: 'Centralized at Coca-Cola HQ so product quality and brand equity remain uniform worldwide.',
          accent: '#1C1917',
        },
        {
          title: 'Local Responsiveness (Bottling Partners)',
          items: ['Local production & regional distribution', 'Localized ads & regional sports sponsorships', 'Local personnel & community relationships'],
          detail: 'Delegated via polycentric staffing to African bottlers who understand cultural norms and market conditions (Hofstede, 2011).',
          accent: '#B90E18',
        },
      ];
      const idx = selectedNode % layers.length;
      return (
        <div className="border border-[#E5E0D5] bg-[#F4F0E8]/70 p-5">
          <div className="flex items-center justify-between gap-2">
            <p className="font-serif text-xs italic font-bold tracking-wide text-[#B90E18]">
              Coca-Cola · Glocalization Architecture
            </p>
            <span className="font-mono text-xs text-[#57534E]">Interactive Split</span>
          </div>
          <div className="mt-3 grid grid-cols-1 gap-3 sm:grid-cols-2">
            {layers.map((layer, i) => (
              <button
                key={layer.title}
                type="button"
                onClick={() => setSelectedNode(i)}
                className={`border p-4 text-left transition-colors ${
                  idx === i
                    ? 'border-[#B90E18] bg-[#FBF9F5]'
                    : 'border-[#E5E0D5] bg-[#FBF9F5]/60 hover:bg-[#FBF9F5]'
                }`}
              >
                <p className="text-xs font-semibold uppercase tracking-wider" style={{ color: layer.accent }}>
                  {layer.title}
                </p>
                <ul className="mt-2.5 space-y-1.5 text-xs text-[#1C1917]">
                  {layer.items.map((item) => (
                    <li key={item}>· {item}</li>
                  ))}
                </ul>
              </button>
            ))}
          </div>
          <p className="mt-3 border-t border-[#E5E0D5] pt-3 text-xs leading-relaxed text-[#57534E]">
            {layers[idx].detail}
          </p>
        </div>
      );
    }

    case 'cc-q2': {
      const stages = [
        { step: '01', name: 'Cultural Relevance', desc: 'Local-language campaigns, cultural traditions, and football sponsorships create shared identity.' },
        { step: '02', name: 'Local Workforce CQ', desc: 'Employing local staff raises cultural intelligence and prevents misinterpretation.' },
        { step: '03', name: '5by20 Inclusion', desc: 'Women’s entrepreneurship ties brand reputation to community welfare.' },
        { step: '04', name: 'Brand Equity (Keller)', desc: 'Produces favorable, strong, and unique associations driving trust and loyalty.' },
      ];
      const idx = selectedNode % stages.length;
      return (
        <div className="border border-[#E5E0D5] bg-[#F4F0E8]/70 p-5">
          <p className="font-serif text-xs italic font-bold tracking-wide text-[#B90E18]">
            Coca-Cola · Brand Equity Value Chain (Keller, 1993)
          </p>
          <div className="mt-3 grid grid-cols-2 gap-2.5 sm:grid-cols-4">
            {stages.map((s, i) => (
              <button
                key={s.step}
                type="button"
                onClick={() => setSelectedNode(i)}
                className={`border p-3 text-left transition-colors ${
                  idx === i
                    ? 'border-[#B90E18] bg-[#B90E18] text-[#FBF9F5]'
                    : 'border-[#E5E0D5] bg-[#FBF9F5] text-[#1C1917] hover:bg-[#F4F0E8]'
                }`}
              >
                <span className={`font-mono text-xs tabular-nums ${idx === i ? 'text-[#FECACA]' : 'text-[#B90E18]'}`}>
                  {s.step}
                </span>
                <p className="mt-1 text-xs font-semibold leading-snug">{s.name}</p>
              </button>
            ))}
          </div>
          <p className="mt-3 border-t border-[#E5E0D5] pt-3 text-xs leading-relaxed text-[#1C1917]">
            <span className="font-semibold">{stages[idx].name}: </span>
            {stages[idx].desc}
          </p>
        </div>
      );
    }

    case 'cc-q3': {
      const views = [
        { label: 'Procurement Split', stat: '83% Local ($4.3B)', sub: '17% Imported / Non-local resources (2024 Steward Redqueen study)' },
        { label: 'Value-Chain Impact', stat: '$10.4B · 1M+ Jobs', sub: 'Total economic footprint across African bottling & sourcing (2025)' },
        { label: '5by20 Inclusion', stat: '~2M Entrepreneurs', sub: 'Women business owners receiving training, coaching & support' },
      ];
      const idx = selectedNode % views.length;
      return (
        <div className="border border-[#E5E0D5] bg-[#F4F0E8]/70 p-5">
          <div className="flex items-baseline justify-between border-b border-[#E5E0D5] pb-2.5">
            <span className="font-serif text-xs italic font-bold tracking-wide text-[#B90E18]">
              Coca-Cola · Creating Shared Value (Porter &amp; Kramer)
            </span>
            <span className="font-mono text-xs tabular-nums text-[#B90E18]">
              83% Local Share
            </span>
          </div>
          <div className="mt-4">
            <div className="flex h-6 w-full overflow-hidden border border-[#E5E0D5]">
              <div
                className="flex items-center justify-center bg-[#E61D2B] font-mono text-xs font-semibold tabular-nums text-[#FFFFFF]"
                style={{ width: '83%' }}
              >
                African Suppliers · 83% ($4.3B)
              </div>
              <div
                className="flex items-center justify-center bg-[#E5E0D5] font-mono text-xs tabular-nums text-[#57534E]"
                style={{ width: '17%' }}
              >
                17%
              </div>
            </div>
          </div>
          <div className="mt-4 grid grid-cols-1 gap-2.5 sm:grid-cols-3">
            {views.map((v, i) => (
              <button
                key={v.label}
                type="button"
                onClick={() => setSelectedNode(i)}
                className={`border p-3 text-left transition-colors ${
                  idx === i
                    ? 'border-[#B90E18] bg-[#FBF9F5]'
                    : 'border-[#E5E0D5] bg-[#FBF9F5]/60 hover:bg-[#FBF9F5]'
                }`}
              >
                <p className="text-xs text-[#57534E]">{v.label}</p>
                <p className="mt-1 font-mono text-sm font-semibold tabular-nums text-[#B90E18]">
                  {v.stat}
                </p>
              </button>
            ))}
          </div>
          <p className="mt-3 text-xs text-[#57534E]">{views[idx].sub}</p>
        </div>
      );
    }

    case 'cc-q4': {
      const risks = [
        {
          risk: 'Cultural & Linguistic Diversity',
          response: 'Local hiring, culturally adapted ads, and multicultural management across communities.',
          limit: 'Requires continuous intercultural training rather than one-off translation.',
        },
        {
          risk: 'Transport & Infrastructure Gaps',
          response: 'Decentralized network of local bottlers, suppliers, and distributors across 54 markets.',
          limit: 'Higher distribution costs persist in under-connected regions.',
        },
        {
          risk: 'Political Instability & Security',
          response: 'Continuous local condition assessments and consistent ethical/safety standards.',
          limit: 'Localization alone cannot eliminate macro political or economic disruption.',
        },
      ];
      const idx = selectedNode % risks.length;
      return (
        <div className="border border-[#E5E0D5] bg-[#F4F0E8]/70 p-5">
          <p className="font-serif text-xs italic font-bold tracking-wide text-[#B90E18]">
            Coca-Cola · 54-Market Risk vs. Mitigation Matrix
          </p>
          <div className="mt-3 grid grid-cols-1 gap-2 sm:grid-cols-3">
            {risks.map((r, i) => (
              <button
                key={r.risk}
                type="button"
                onClick={() => setSelectedNode(i)}
                className={`border p-3 text-left text-xs font-semibold transition-colors ${
                  idx === i
                    ? 'border-[#B90E18] bg-[#B90E18] text-[#FBF9F5]'
                    : 'border-[#E5E0D5] bg-[#FBF9F5] text-[#1C1917] hover:bg-[#F4F0E8]'
                }`}
              >
                {r.risk}
              </button>
            ))}
          </div>
          <div className="mt-3 grid grid-cols-1 gap-3 border-t border-[#E5E0D5] pt-3 sm:grid-cols-2 text-xs">
            <div>
              <p className="font-semibold uppercase tracking-wider text-[#14532D]">
                Operational Response
              </p>
              <p className="mt-1 leading-relaxed text-[#1C1917]">{risks[idx].response}</p>
            </div>
            <div>
              <p className="font-semibold uppercase tracking-wider text-[#B90E18]">
                Residual Constraint
              </p>
              <p className="mt-1 leading-relaxed text-[#57534E]">{risks[idx].limit}</p>
            </div>
          </div>
        </div>
      );
    }

    case 'cc-q5': {
      const pillars = [
        { title: '01. Regiocentric & Geocentric Staffing', desc: 'Develop local senior managers to cut expatriate reliance; institutionalize CQ training (Ang et al., 2007).' },
        { title: '02. Digital Workforce Upskilling (85% WEF)', desc: 'Partner with local universities for digital operations, supply chain, and sustainable production skills.' },
        { title: '03. Local Advisory Councils & KPIs', desc: 'Include staff, partners & communities; measure local leadership share, retention, CQ, and supplier sustainability.' },
      ];
      const idx = selectedNode % pillars.length;
      return (
        <div className="border border-[#E5E0D5] bg-[#F4F0E8]/70 p-5">
          <div className="flex items-baseline justify-between gap-2">
            <span className="font-serif text-xs italic font-bold tracking-wide text-[#B90E18]">
              Coca-Cola · Future Competitiveness Roadmap
            </span>
            <span className="font-mono text-xs font-semibold tabular-nums text-[#B90E18]">
              85% WEF Upskilling Priority
            </span>
          </div>
          <div className="mt-2 h-2.5 w-full bg-[#E5E0D5]">
            <div className="h-full bg-[#E61D2B]" style={{ width: '85%' }} />
          </div>
          <div className="mt-4 grid grid-cols-1 gap-2 sm:grid-cols-3">
            {pillars.map((p, i) => (
              <button
                key={p.title}
                type="button"
                onClick={() => setSelectedNode(i)}
                className={`border p-3 text-left text-xs font-semibold transition-colors ${
                  idx === i
                    ? 'border-[#B90E18] bg-[#B90E18] text-[#FBF9F5]'
                    : 'border-[#E5E0D5] bg-[#FBF9F5] text-[#1C1917] hover:bg-[#F4F0E8]'
                }`}
              >
                {p.title}
              </button>
            ))}
          </div>
          <p className="mt-3 text-xs leading-relaxed text-[#1C1917]">{pillars[idx].desc}</p>
        </div>
      );
    }

    case 'ali-q1': {
      const segments = [
        { label: 'Lazada (Southeast Asia)', detail: 'Acquired to access existing customer networks & local logistics; significantly reduced operating losses in FY 2025.' },
        { label: 'Trendyol (Türkiye)', detail: 'Strategic investment adapting services, regional payments, and merchant practices rather than copying the Chinese model.' },
        { label: 'FY 2025 Financial Reality', detail: '+33% international retail revenue growth, yet ~RMB 15.1B adjusted EBITA loss shows integration & profitability lag.' },
      ];
      const idx = selectedNode % segments.length;
      return (
        <div className="border border-[#E5E0D5] bg-[#F4F0E8]/70 p-5">
          <p className="font-sans text-xs font-bold tracking-tight text-[#C2410C]">
            Alibaba Group · FY 2025 Commercial Growth vs. EBITA Loss
          </p>
          <div className="mt-3 grid grid-cols-2 gap-3">
            <div className="border border-[#E5E0D5] bg-[#FBF9F5] p-3">
              <p className="text-xs text-[#57534E]">Int’l Retail Revenue</p>
              <p className="mt-1 font-mono text-2xl font-semibold tabular-nums text-[#C2410C]">+33%</p>
              <div className="mt-2 h-2 w-full bg-[#E5E0D5]">
                <div className="h-full bg-[#FF6A00]" style={{ width: '66%' }} />
              </div>
            </div>
            <div className="border border-[#E5E0D5] bg-[#FBF9F5] p-3">
              <p className="text-xs text-[#57534E]">Adjusted EBITA Loss</p>
              <p className="mt-1 font-mono text-2xl font-semibold tabular-nums text-[#1C1917]">-RMB 15.1B</p>
              <div className="mt-2 h-2 w-full bg-[#E5E0D5]">
                <div className="h-full bg-[#1C1917]" style={{ width: '75%' }} />
              </div>
            </div>
          </div>
          <div className="mt-3 grid grid-cols-1 gap-2 sm:grid-cols-3">
            {segments.map((s, i) => (
              <button
                key={s.label}
                type="button"
                onClick={() => setSelectedNode(i)}
                className={`border p-2.5 text-left text-xs font-semibold transition-colors ${
                  idx === i
                    ? 'border-[#C2410C] bg-[#C2410C] text-[#FBF9F5]'
                    : 'border-[#E5E0D5] bg-[#FBF9F5] text-[#1C1917] hover:bg-[#F4F0E8]'
                }`}
              >
                {s.label}
              </button>
            ))}
          </div>
          <p className="mt-3 text-xs leading-relaxed text-[#57534E]">{segments[idx].detail}</p>
        </div>
      );
    }

    case 'ali-q2': {
      const zones = [
        {
          role: 'Hangzhou HQ Oversight',
          scope: 'Corporate governance, financial accountability & cybersecurity standards',
          note: 'Maintains strategic alignment and risk controls without micromanaging regional culture.',
        },
        {
          role: 'Subsidiary Autonomy (Lazada / Trendyol)',
          scope: 'Local recruitment, employee motivation & day-to-day market operations',
          note: 'Allows regional managers to respond rapidly to local consumer and labor norms.',
        },
        {
          role: 'Two-Way Bridge Protocols',
          scope: 'High/low-context comms, multilingual docs, leadership exchanges & CQ training',
          note: 'Minimizes interpersonal conflict and turns diversity into creativity (Stahl et al., 2010; Ang et al., 2007).',
        },
      ];
      const idx = selectedNode % zones.length;
      return (
        <div className="border border-[#E5E0D5] bg-[#F4F0E8]/70 p-5">
          <p className="font-sans text-xs font-bold tracking-tight text-[#C2410C]">
            Alibaba Group · Two-Way HQ–Subsidiary Governance Model
          </p>
          <div className="mt-3 grid grid-cols-1 gap-2.5 sm:grid-cols-3">
            {zones.map((z, i) => (
              <button
                key={z.role}
                type="button"
                onClick={() => setSelectedNode(i)}
                className={`border p-3 text-left transition-colors ${
                  idx === i
                    ? 'border-[#C2410C] bg-[#FBF9F5]'
                    : 'border-[#E5E0D5] bg-[#FBF9F5]/60 hover:bg-[#FBF9F5]'
                }`}
              >
                <p className="text-xs font-bold text-[#C2410C]">{z.role}</p>
                <p className="mt-1.5 text-xs text-[#1C1917]">{z.scope}</p>
              </button>
            ))}
          </div>
          <p className="mt-3 border-t border-[#E5E0D5] pt-3 text-xs text-[#57534E]">
            {zones[idx].note}
          </p>
        </div>
      );
    }

    case 'ali-q3': {
      const stages = [
        { model: 'HQ-Driven Control', pros: 'Strong strategic coordination & shared core values', cons: 'Limits employee participation & local independence' },
        { model: 'Polycentric Regional Teams', pros: 'Host-country managers understand local norms', cons: 'Can create organizational divisions between HQ and regions' },
        { model: 'Geocentric Shift (Target)', pros: 'Selects leaders by competence & intercultural skill regardless of nationality', cons: 'Requires inclusive leadership KPIs in evaluations' },
      ];
      const idx = selectedNode % stages.length;
      return (
        <div className="border border-[#E5E0D5] bg-[#F4F0E8]/70 p-5">
          <p className="font-sans text-xs font-bold tracking-tight text-[#C2410C]">
            Alibaba Group · Leadership &amp; Staffing Continuum (Schein &amp; Schein, 2017)
          </p>
          <div className="mt-3 grid grid-cols-1 gap-2 sm:grid-cols-3">
            {stages.map((s, i) => (
              <button
                key={s.model}
                type="button"
                onClick={() => setSelectedNode(i)}
                className={`border p-3 text-left text-xs font-semibold transition-colors ${
                  idx === i
                    ? 'border-[#C2410C] bg-[#C2410C] text-[#FBF9F5]'
                    : 'border-[#E5E0D5] bg-[#FBF9F5] text-[#1C1917] hover:bg-[#F4F0E8]'
                }`}
              >
                {s.model}
              </button>
            ))}
          </div>
          <div className="mt-3 grid grid-cols-1 gap-3 border-t border-[#E5E0D5] pt-3 sm:grid-cols-2 text-xs">
            <div>
              <p className="font-semibold uppercase tracking-wider text-[#14532D]">Strength</p>
              <p className="mt-1 text-[#1C1917]">{stages[idx].pros}</p>
            </div>
            <div>
              <p className="font-semibold uppercase tracking-wider text-[#C2410C]">Trade-off / Requirement</p>
              <p className="mt-1 text-[#57534E]">{stages[idx].cons}</p>
            </div>
          </div>
        </div>
      );
    }

    case 'ali-q4': {
      const forces = [
        { side: 'Positive Country-of-Origin Signal', items: 'Technological advancement · Innovation capability · Product affordability' },
        { side: 'Negative Perception & Form 20-F Risks', items: 'Government influence concerns · Data privacy · Trade restrictions & regulatory scrutiny' },
        { side: 'Strategic Positioning Response', items: 'Ethical universalism · Local data compliance · Independent compliance & regional leaders' },
      ];
      const idx = selectedNode % forces.length;
      return (
        <div className="border border-[#E5E0D5] bg-[#F4F0E8]/70 p-5">
          <p className="font-sans text-xs font-bold tracking-tight text-[#C2410C]">
            Alibaba Group · Country-of-Origin Trust Balance (Verlegh &amp; Steenkamp, 1999)
          </p>
          <div className="mt-3 space-y-2">
            {forces.map((f, i) => (
              <button
                key={f.side}
                type="button"
                onClick={() => setSelectedNode(i)}
                className={`block w-full border p-3 text-left transition-colors ${
                  idx === i
                    ? 'border-[#C2410C] bg-[#FBF9F5]'
                    : 'border-[#E5E0D5] bg-[#FBF9F5]/60 hover:bg-[#FBF9F5]'
                }`}
              >
                <p className="text-xs font-bold text-[#C2410C]">{f.side}</p>
                <p className="mt-1 text-xs text-[#57534E]">{f.items}</p>
              </button>
            ))}
          </div>
        </div>
      );
    }

    case 'ali-q5': {
      const peers = [
        {
          company: 'Microsoft (2024 D&I Report)',
          practice: 'Global inclusion principles + Employee Resource Groups (ERGs)',
          lesson: 'Give foreign subsidiary employees voice in organizational decisions and career advancement.',
        },
        {
          company: 'IBM (SkillsBuild · 30M+ Learners)',
          practice: 'Continuous global technical & professional skills development',
          lesson: 'Launch regional learning centers combining tech skills, cultural intelligence, and leadership.',
        },
      ];
      const idx = selectedNode % peers.length;
      return (
        <div className="border border-[#E5E0D5] bg-[#F4F0E8]/70 p-5">
          <p className="font-sans text-xs font-bold tracking-tight text-[#C2410C]">
            Alibaba Group · Multinational Tech Benchmarking
          </p>
          <div className="mt-3 grid grid-cols-1 gap-3 sm:grid-cols-2">
            {peers.map((p, i) => (
              <button
                key={p.company}
                type="button"
                onClick={() => setSelectedNode(i)}
                className={`border p-4 text-left transition-colors ${
                  idx === i
                    ? 'border-[#C2410C] bg-[#FBF9F5]'
                    : 'border-[#E5E0D5] bg-[#FBF9F5]/60 hover:bg-[#FBF9F5]'
                }`}
              >
                <p className="text-xs font-bold uppercase tracking-wider text-[#C2410C]">
                  {p.company}
                </p>
                <p className="mt-1.5 text-xs font-medium text-[#1C1917]">{p.practice}</p>
              </button>
            ))}
          </div>
          <p className="mt-3 border-t border-[#E5E0D5] pt-3 text-xs text-[#57534E]">
            <span className="font-semibold text-[#1C1917]">Adapted Application: </span>
            {peers[idx].lesson} Avoid blindly copying Western practices without cultural fit.
          </p>
        </div>
      );
    }

    default:
      return null;
  }
};

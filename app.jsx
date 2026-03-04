// ============================================================
// PI Settlement Estimator — app.jsx
// caiSystems · https://caisystems.io
// ============================================================

const { useState, useEffect, useCallback } = React;

// ============================================================
// 1. DATA SECTION
// ============================================================

const STATE_DATA = {
  AL: { name: "Alabama",              negligenceType: "pure_contributory", negligenceBar: 1,    sol: 2, medMalSOL: null },
  AK: { name: "Alaska",               negligenceType: "pure_comparative",  negligenceBar: null, sol: 2, medMalSOL: null },
  AZ: { name: "Arizona",              negligenceType: "pure_comparative",  negligenceBar: null, sol: 2, medMalSOL: null },
  AR: { name: "Arkansas",             negligenceType: "modified_50",       negligenceBar: 50,   sol: 3, medMalSOL: null },
  CA: { name: "California",           negligenceType: "pure_comparative",  negligenceBar: null, sol: 2, medMalSOL: 3    },
  CO: { name: "Colorado",             negligenceType: "modified_50",       negligenceBar: 50,   sol: 2, medMalSOL: null },
  CT: { name: "Connecticut",          negligenceType: "modified_51",       negligenceBar: 51,   sol: 2, medMalSOL: null },
  DE: { name: "Delaware",             negligenceType: "modified_51",       negligenceBar: 51,   sol: 2, medMalSOL: null },
  FL: { name: "Florida",              negligenceType: "pure_comparative",  negligenceBar: null, sol: 2, medMalSOL: null },
  GA: { name: "Georgia",              negligenceType: "modified_50",       negligenceBar: 50,   sol: 2, medMalSOL: null },
  HI: { name: "Hawaii",               negligenceType: "modified_51",       negligenceBar: 51,   sol: 2, medMalSOL: null },
  ID: { name: "Idaho",                negligenceType: "modified_50",       negligenceBar: 50,   sol: 2, medMalSOL: null },
  IL: { name: "Illinois",             negligenceType: "modified_51",       negligenceBar: 51,   sol: 2, medMalSOL: null },
  IN: { name: "Indiana",              negligenceType: "modified_51",       negligenceBar: 51,   sol: 2, medMalSOL: null },
  IA: { name: "Iowa",                 negligenceType: "modified_51",       negligenceBar: 51,   sol: 2, medMalSOL: null },
  KS: { name: "Kansas",               negligenceType: "modified_50",       negligenceBar: 50,   sol: 2, medMalSOL: null },
  KY: { name: "Kentucky",             negligenceType: "pure_comparative",  negligenceBar: null, sol: 1, medMalSOL: null },
  LA: { name: "Louisiana",            negligenceType: "pure_comparative",  negligenceBar: null, sol: 1, medMalSOL: null },
  ME: { name: "Maine",                negligenceType: "modified_50",       negligenceBar: 50,   sol: 6, medMalSOL: null },
  MD: { name: "Maryland",             negligenceType: "pure_contributory", negligenceBar: 1,    sol: 3, medMalSOL: null },
  MA: { name: "Massachusetts",        negligenceType: "modified_51",       negligenceBar: 51,   sol: 3, medMalSOL: null },
  MI: { name: "Michigan",             negligenceType: "modified_51",       negligenceBar: 51,   sol: 3, medMalSOL: null },
  MN: { name: "Minnesota",            negligenceType: "modified_51",       negligenceBar: 51,   sol: 2, medMalSOL: null },
  MS: { name: "Mississippi",          negligenceType: "pure_comparative",  negligenceBar: null, sol: 3, medMalSOL: null },
  MO: { name: "Missouri",             negligenceType: "pure_comparative",  negligenceBar: null, sol: 5, medMalSOL: null },
  MT: { name: "Montana",              negligenceType: "modified_51",       negligenceBar: 51,   sol: 3, medMalSOL: null },
  NE: { name: "Nebraska",             negligenceType: "modified_50",       negligenceBar: 50,   sol: 4, medMalSOL: null },
  NV: { name: "Nevada",               negligenceType: "modified_51",       negligenceBar: 51,   sol: 2, medMalSOL: null },
  NH: { name: "New Hampshire",        negligenceType: "modified_51",       negligenceBar: 51,   sol: 3, medMalSOL: null },
  NJ: { name: "New Jersey",           negligenceType: "modified_51",       negligenceBar: 51,   sol: 2, medMalSOL: null },
  NM: { name: "New Mexico",           negligenceType: "pure_comparative",  negligenceBar: null, sol: 3, medMalSOL: null },
  NY: { name: "New York",             negligenceType: "pure_comparative",  negligenceBar: null, sol: 3, medMalSOL: null },
  NC: { name: "North Carolina",       negligenceType: "pure_contributory", negligenceBar: 1,    sol: 3, medMalSOL: null },
  ND: { name: "North Dakota",         negligenceType: "modified_50",       negligenceBar: 50,   sol: 6, medMalSOL: null },
  OH: { name: "Ohio",                 negligenceType: "modified_51",       negligenceBar: 51,   sol: 2, medMalSOL: null },
  OK: { name: "Oklahoma",             negligenceType: "modified_50",       negligenceBar: 50,   sol: 2, medMalSOL: null },
  OR: { name: "Oregon",               negligenceType: "modified_51",       negligenceBar: 51,   sol: 2, medMalSOL: null },
  PA: { name: "Pennsylvania",         negligenceType: "modified_51",       negligenceBar: 51,   sol: 2, medMalSOL: null },
  RI: { name: "Rhode Island",         negligenceType: "pure_comparative",  negligenceBar: null, sol: 3, medMalSOL: null },
  SC: { name: "South Carolina",       negligenceType: "modified_51",       negligenceBar: 51,   sol: 3, medMalSOL: null },
  SD: { name: "South Dakota",         negligenceType: "pure_comparative",  negligenceBar: null, sol: 3, medMalSOL: null },
  TN: { name: "Tennessee",            negligenceType: "modified_50",       negligenceBar: 50,   sol: 1, medMalSOL: null },
  TX: { name: "Texas",                negligenceType: "modified_51",       negligenceBar: 51,   sol: 2, medMalSOL: null },
  UT: { name: "Utah",                 negligenceType: "modified_50",       negligenceBar: 50,   sol: 4, medMalSOL: null },
  VT: { name: "Vermont",              negligenceType: "modified_51",       negligenceBar: 51,   sol: 3, medMalSOL: null },
  VA: { name: "Virginia",             negligenceType: "pure_contributory", negligenceBar: 1,    sol: 2, medMalSOL: null },
  WA: { name: "Washington",           negligenceType: "pure_comparative",  negligenceBar: null, sol: 3, medMalSOL: null },
  WV: { name: "West Virginia",        negligenceType: "modified_50",       negligenceBar: 50,   sol: 2, medMalSOL: null },
  WI: { name: "Wisconsin",            negligenceType: "modified_51",       negligenceBar: 51,   sol: 3, medMalSOL: null },
  WY: { name: "Wyoming",              negligenceType: "modified_51",       negligenceBar: 51,   sol: 4, medMalSOL: null },
  DC: { name: "District of Columbia", negligenceType: "pure_contributory", negligenceBar: 1,    sol: 3, medMalSOL: null },
};

const CASE_TYPE_DATA = {
  auto: {
    label: "Motor Vehicle Accident",
    icon: "🚗",
    description: "Car, truck, motorcycle, pedestrian, or bicycle accidents",
    medianVerdict: 16000,
    winRate: 61,
    typicalRange: [5000, 75000],
  },
  premises: {
    label: "Premises Liability",
    icon: "🏚️",
    description: "Slip & fall, negligent security, property hazards",
    medianVerdict: 90000,
    winRate: 39,
    typicalRange: [10000, 100000],
  },
  medmal: {
    label: "Medical Malpractice",
    icon: "⚕️",
    description: "Surgical errors, misdiagnosis, negligent medical care",
    medianVerdict: 679000,
    winRate: 19,
    typicalRange: [50000, 500000],
  },
  product: {
    label: "Product Liability",
    icon: "📦",
    description: "Injuries from defective or dangerous products",
    medianVerdict: 748000,
    winRate: 38,
    typicalRange: [25000, 500000],
  },
  dogbite: {
    label: "Dog Bite / Animal Attack",
    icon: "🐕",
    description: "Injuries from animal attacks or bites",
    medianVerdict: 50000,
    winRate: 55,
    typicalRange: [5000, 50000],
  },
  workplace: {
    label: "Workplace Injury",
    icon: "🦺",
    description: "Third-party workplace injury claims (not workers' comp)",
    medianVerdict: 40000,
    winRate: 50,
    typicalRange: [10000, 200000],
  },
  wrongfuldeath: {
    label: "Wrongful Death",
    icon: "⚖️",
    description: "Death caused by another party's negligence or wrongful act",
    medianVerdict: 1000000,
    winRate: 45,
    typicalRange: [100000, 2000000],
  },
  assault: {
    label: "Assault / Intentional Tort",
    icon: "⚠️",
    description: "Injuries from intentional acts or negligent security failures",
    medianVerdict: 100000,
    winRate: 50,
    typicalRange: [5000, 200000],
  },
};

const INJURY_MULTIPLIERS = {
  soft_tissue: {
    label: "Soft Tissue (Sprains, Strains, Whiplash)",
    ranges: {
      minor:       [1.5, 2.0],
      moderate:    [2.0, 3.0],
      serious:     [3.0, 4.0],
      catastrophic:[4.0, 5.0],
    },
  },
  fracture: {
    label: "Fracture / Broken Bone",
    ranges: {
      minor:       [2.0, 3.0],
      moderate:    [3.0, 4.0],
      serious:     [4.0, 5.0],
      catastrophic:[5.0, 7.0],
    },
  },
  herniated_disc: {
    label: "Herniated Disc",
    ranges: {
      moderate:    [3.0, 4.0],
      serious:     [4.0, 5.0],
      catastrophic:[5.0, 7.0],
    },
  },
  tbi: {
    label: "Traumatic Brain Injury (TBI)",
    ranges: {
      minor:       [2.0, 3.0],
      moderate:    [3.0, 5.0],
      serious:     [5.0, 7.0],
      catastrophic:[7.0, 10.0],
    },
  },
  spinal: {
    label: "Spinal Cord Injury",
    ranges: {
      serious:     [5.0, 8.0],
      catastrophic:[8.0, 15.0],
    },
  },
  burn: {
    label: "Burn Injury",
    ranges: {
      moderate:    [3.0, 5.0],
      serious:     [5.0, 8.0],
      catastrophic:[8.0, 12.0],
    },
  },
  amputation: {
    label: "Amputation / Loss of Limb",
    ranges: {
      serious:     [6.0, 10.0],
      catastrophic:[10.0, 15.0],
    },
  },
  internal: {
    label: "Internal Organ Injury",
    ranges: {
      moderate:    [3.0, 5.0],
      serious:     [5.0, 8.0],
      catastrophic:[8.0, 12.0],
    },
  },
  wrongful_death: {
    label: "Wrongful Death Injuries",
    ranges: {
      catastrophic:[10.0, 20.0],
    },
  },
  other: {
    label: "Other / Multiple Injuries",
    ranges: {
      minor:       [1.5, 2.5],
      moderate:    [2.5, 4.0],
      serious:     [4.0, 6.0],
      catastrophic:[6.0, 10.0],
    },
  },
};

const SEVERITY_LABELS = {
  minor:       "Minor",
  moderate:    "Moderate",
  serious:     "Serious",
  catastrophic:"Severe / Catastrophic",
};

const NEGLIGENCE_LABELS = {
  pure_contributory: "Pure Contributory Negligence",
  pure_comparative:  "Pure Comparative Negligence",
  modified_50:       "Modified Comparative (50% Bar)",
  modified_51:       "Modified Comparative (51% Bar)",
};

// Benchmark stats (Martindale-Nolo, BJS, CCC data)
const BENCHMARKS = {
  avgWithAttorney:    77600,
  avgWithoutAttorney: 17600,
  avgAutoClaimCurrent:27373,
  medianFederalCase:  75000,
};

// ============================================================
// 2. UTILITY FUNCTIONS
// ============================================================

function formatCurrency(n) {
  if (n == null || isNaN(n)) return "$0";
  return new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "USD",
    maximumFractionDigits: 0,
  }).format(Math.round(n));
}

function calculateSettlement(inputs) {
  const stateInfo = STATE_DATA[inputs.state];
  const caseInfo  = CASE_TYPE_DATA[inputs.caseType];

  if (!stateInfo || !caseInfo) return null;

  // 1. Sum economic damages
  const economicDamages =
    (inputs.medicalBills      || 0) +
    (inputs.futureMedical     || 0) +
    (inputs.lostWages         || 0) +
    (inputs.futureLostWages   || 0) +
    (inputs.propertyDamage    || 0) +
    (inputs.otherDamages      || 0);

  // 2. Base multiplier range
  const injuryData = INJURY_MULTIPLIERS[inputs.injuryCategory];
  const baseRange  = injuryData?.ranges[inputs.severity] || [2.0, 3.0];
  let [lowMult, highMult] = [...baseRange];

  // 3. Adjustments to both ends
  if (inputs.evidenceStrength === "weak")  { lowMult -= 0.5; highMult -= 0.5; }
  if (inputs.liabilityDisputed)            { lowMult -= 0.25; highMult -= 0.25; }

  // 4. Treatment bonuses (high end only — widens range upward)
  const treatmentBonuses = [];
  if (inputs.treatments?.surgery)       { highMult += 0.5;  treatmentBonuses.push("Surgery required (+0.5×)"); }
  if (inputs.treatments?.future_surgery){ highMult += 0.25; treatmentBonuses.push("Future surgery anticipated (+0.25×)"); }
  if (inputs.treatments?.long_term_care){ highMult += 0.5;  treatmentBonuses.push("Long-term care needed (+0.5×)"); }

  // 5. Floor multipliers at 1.0
  lowMult  = Math.max(1.0, lowMult);
  highMult = Math.max(1.0, highMult);

  // 6. Raw range
  const rawLow  = economicDamages * lowMult;
  const rawHigh = economicDamages * highMult;
  const rawMid  = (rawLow + rawHigh) / 2;

  // 7. Fault / negligence adjustment
  const fault = inputs.faultPercent || 0;
  const nt    = stateInfo.negligenceType;
  let barred        = false;
  let warningMessage = null;
  let faultMultiplier = 1.0;

  if (nt === "pure_contributory" && fault > 0) {
    barred = true;
    warningMessage = `${stateInfo.name} follows pure contributory negligence. Any fault on the plaintiff's part completely bars recovery — even 1%.`;
  } else if (nt === "modified_50" && fault >= 50) {
    barred = true;
    warningMessage = `${stateInfo.name} bars recovery when the plaintiff is 50% or more at fault.`;
  } else if (nt === "modified_51" && fault >= 51) {
    barred = true;
    warningMessage = `${stateInfo.name} bars recovery when the plaintiff is 51% or more at fault.`;
  } else if (fault > 0) {
    faultMultiplier = 1 - (fault / 100);
  }

  const adjustedLow  = barred ? 0 : Math.round(rawLow  * faultMultiplier);
  const adjustedMid  = barred ? 0 : Math.round(rawMid  * faultMultiplier);
  const adjustedHigh = barred ? 0 : Math.round(rawHigh * faultMultiplier);

  // Build key factors list
  const keyFactors = [];
  if (inputs.evidenceStrength === "weak")
    keyFactors.push("Weak evidence reduced the multiplier range by 0.5×");
  if (inputs.evidenceStrength === "strong")
    keyFactors.push("Strong evidence supports a higher multiplier range");
  if (inputs.liabilityDisputed)
    keyFactors.push("Disputed liability reduced the multiplier range by 0.25×");
  keyFactors.push(...treatmentBonuses);
  if (fault > 0 && !barred)
    keyFactors.push(`${fault}% plaintiff fault reduced the estimate by ${Math.round(fault)}%`);
  if (inputs.treatments?.physical_therapy)
    keyFactors.push("Physical therapy / rehab documented (supports damages)");
  if (inputs.treatments?.hospitalization)
    keyFactors.push("Hospitalization documented (strengthens claim)");

  return {
    economicDamages,
    multiplierRange:  [lowMult, highMult],
    rawRange:         [rawLow, rawMid, rawHigh],
    adjustedRange:    [adjustedLow, adjustedMid, adjustedHigh],
    barred,
    warningMessage,
    faultMultiplier,
    treatmentBonuses,
    keyFactors,
    stateInfo,
    caseInfo,
  };
}

// ============================================================
// 3. UTILITY COMPONENTS
// ============================================================

function CurrencyInput({ label, value, onChange, placeholder = "0", optional = true }) {
  const [display, setDisplay] = useState(value ? value.toLocaleString() : "");

  // Keep display in sync if parent resets value
  useEffect(() => {
    if (value === 0 || value === "") setDisplay("");
  }, [value]);

  function handleChange(e) {
    const raw = e.target.value.replace(/[^0-9]/g, "");
    const num = raw === "" ? 0 : parseInt(raw, 10);
    setDisplay(raw === "" ? "" : num.toLocaleString());
    onChange(num);
  }

  return (
    <div className="mb-3">
      <label className="block text-sm font-medium text-gray-700 mb-1">
        {label}
        {optional && <span className="text-gray-400 font-normal ml-1">(optional)</span>}
      </label>
      <div className="relative">
        <span className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-500 text-sm pointer-events-none">$</span>
        <input
          type="text"
          inputMode="numeric"
          className="currency-field w-full pl-7 pr-3 py-2.5 border border-gray-300 rounded-lg text-sm focus:outline-none focus:ring-2 focus:border-transparent transition-colors"
          style={{ '--tw-ring-color': '#1e3a5f' }}
          onFocus={e => e.target.style.setProperty('box-shadow', '0 0 0 2px #1e3a5f')}
          onBlur={e => e.target.style.setProperty('box-shadow', 'none')}
          value={display}
          onChange={handleChange}
          placeholder={placeholder}
        />
      </div>
    </div>
  );
}

function ProgressIndicator({ step }) {
  const steps = [
    { n: 1, label: "Case Basics" },
    { n: 2, label: "Injury Details" },
    { n: 3, label: "Financials & Fault" },
    { n: 4, label: "Results" },
  ];
  return (
    <div className="mb-8 no-print">
      <div className="flex items-center justify-between relative">
        {/* Connecting line */}
        <div className="absolute top-4 left-0 right-0 h-0.5 bg-gray-200 z-0" />
        <div
          className="absolute top-4 left-0 h-0.5 z-0 transition-all duration-500"
          style={{
            width: `${((step - 1) / 3) * 100}%`,
            backgroundColor: '#1e3a5f',
          }}
        />
        {steps.map(({ n, label }) => {
          const done    = n < step;
          const active  = n === step;
          const pending = n > step;
          return (
            <div key={n} className="flex flex-col items-center z-10 flex-1">
              <div
                className="w-8 h-8 rounded-full flex items-center justify-center text-sm font-bold border-2 transition-all duration-300"
                style={{
                  backgroundColor: done ? '#c9a84c' : active ? '#1e3a5f' : 'white',
                  borderColor:     done ? '#c9a84c' : active ? '#1e3a5f' : '#d1d5db',
                  color:           done || active ? 'white' : '#9ca3af',
                }}
              >
                {done ? "✓" : n}
              </div>
              <span
                className="text-xs mt-1.5 text-center leading-tight hidden sm:block"
                style={{ color: active ? '#1e3a5f' : done ? '#c9a84c' : '#9ca3af', fontWeight: active ? 600 : 400 }}
              >
                {label}
              </span>
            </div>
          );
        })}
      </div>
    </div>
  );
}

function BenchmarkBar({ label, value, maxValue, highlight = false }) {
  const pct = maxValue > 0 ? Math.min(100, Math.round((value / maxValue) * 100)) : 0;
  return (
    <div className="mb-3">
      <div className="flex justify-between items-baseline text-sm mb-1">
        <span className={highlight ? "font-semibold text-gray-800" : "text-gray-600"}>{label}</span>
        <span className={`font-medium tabular-nums ${highlight ? "text-navy" : "text-gray-700"}`}
              style={{ color: highlight ? '#1e3a5f' : undefined }}>
          {formatCurrency(value)}
        </span>
      </div>
      <div className="h-3 bg-gray-100 rounded-full overflow-hidden">
        <div
          className="h-full rounded-full transition-all duration-700"
          style={{
            width: `${pct}%`,
            backgroundColor: highlight ? '#1e3a5f' : '#c9a84c',
          }}
        />
      </div>
    </div>
  );
}

// ============================================================
// 4. LAYOUT COMPONENTS
// ============================================================

function Header() {
  return (
    <header className="bg-white border-b-2 no-print" style={{ borderBottomColor: '#c9a84c' }}>
      <div className="max-w-3xl mx-auto px-4 py-4 flex items-center justify-between">
        <div>
          <h1 className="text-xl font-bold" style={{ color: '#1e3a5f' }}>PI Settlement Estimator</h1>
          <p className="text-xs text-gray-500 mt-0.5">Free · No signup · Results in under 60 seconds</p>
        </div>
        <a
          href="https://www.caisystems.net"
          target="_blank"
          rel="noopener noreferrer"
          className="flex items-center gap-2 opacity-70 hover:opacity-100 transition-opacity"
          title="caiSystems"
        >
          <img src="caisystems-logo.png" alt="caiSystems" className="w-7 h-7 rounded" />
          <span className="text-xs text-gray-400 hidden sm:block">caiSystems</span>
        </a>
      </div>
    </header>
  );
}

function Footer() {
  return (
    <footer className="mt-12 pb-8 no-print">
      <div className="max-w-3xl mx-auto px-4 text-center text-sm text-gray-500">
        <div className="border-t pt-6">
          <div className="flex items-center justify-center gap-2 mb-2">
            <img src="caisystems-logo.png" alt="caiSystems" className="w-6 h-6 rounded opacity-80" />
            <p className="font-medium text-gray-600">Built by caiSystems</p>
          </div>
          <p>Automation & integration consulting for law firms and agencies</p>
          <p className="mt-3 text-xs text-gray-400">
            Data sources: Bureau of Justice Statistics · Martindale-Nolo Research · Insurance Information Institute · CCC Intelligent Solutions · National Practitioner Data Bank
          </p>
        </div>
      </div>
    </footer>
  );
}

// ============================================================
// 5. STEP COMPONENTS
// ============================================================

function Step1_CaseBasics({ inputs, updateInput, onNext }) {
  const stateOptions = Object.entries(STATE_DATA)
    .sort((a, b) => a[1].name.localeCompare(b[1].name));

  const canProceed = inputs.state && inputs.caseType;

  return (
    <div className="step-enter">
      <h2 className="text-xl font-bold mb-1" style={{ color: '#1e3a5f' }}>Case Basics</h2>
      <p className="text-gray-500 text-sm mb-6">Select the state where the injury occurred and the type of case.</p>

      {/* State Selector */}
      <div className="bg-white rounded-xl shadow-sm p-6 mb-4">
        <label className="block text-sm font-semibold text-gray-700 mb-2">State of Injury</label>
        <select
          className="w-full px-3 py-2.5 border border-gray-300 rounded-lg text-sm bg-white focus:outline-none transition-colors"
          style={{ boxShadow: inputs.state ? '0 0 0 2px #1e3a5f' : undefined }}
          value={inputs.state}
          onChange={e => updateInput("state", e.target.value)}
        >
          <option value="">— Select a state —</option>
          {stateOptions.map(([code, { name }]) => (
            <option key={code} value={code}>{name}</option>
          ))}
        </select>
        {inputs.state && (
          <p className="mt-2 text-xs text-gray-500">
            {NEGLIGENCE_LABELS[STATE_DATA[inputs.state].negligenceType]} ·{" "}
            {STATE_DATA[inputs.state].sol}-year statute of limitations
          </p>
        )}
      </div>

      {/* Case Type Grid */}
      <div className="bg-white rounded-xl shadow-sm p-6 mb-6">
        <label className="block text-sm font-semibold text-gray-700 mb-3">Case Type</label>
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
          {Object.entries(CASE_TYPE_DATA).map(([key, ct]) => {
            const selected = inputs.caseType === key;
            return (
              <button
                key={key}
                onClick={() => updateInput("caseType", key)}
                className="flex flex-col items-center p-3 rounded-lg border-2 text-center transition-all duration-150 hover:shadow-md"
                style={{
                  borderColor:     selected ? '#1e3a5f' : '#e5e7eb',
                  backgroundColor: selected ? '#f0f4f8' : 'white',
                }}
              >
                <span className="text-2xl mb-1">{ct.icon}</span>
                <span className="text-xs font-medium leading-tight" style={{ color: selected ? '#1e3a5f' : '#374151' }}>
                  {ct.label}
                </span>
              </button>
            );
          })}
        </div>
      </div>

      <div className="flex justify-end">
        <button
          onClick={onNext}
          disabled={!canProceed}
          className="px-6 py-2.5 rounded-lg font-semibold text-sm text-white transition-all duration-150"
          style={{
            backgroundColor: canProceed ? '#1e3a5f' : '#9ca3af',
            cursor: canProceed ? 'pointer' : 'not-allowed',
          }}
        >
          Next: Injury Details →
        </button>
      </div>
    </div>
  );
}

function Step2_InjuryDetails({ inputs, updateInput, updateTreatment, onBack, onNext }) {
  const injuryCategories = Object.entries(INJURY_MULTIPLIERS)
    .sort((a, b) => a[1].label.localeCompare(b[1].label));

  // Valid severities for current injury category
  const validSeverities = inputs.injuryCategory
    ? Object.keys(INJURY_MULTIPLIERS[inputs.injuryCategory]?.ranges || {})
    : [];

  // Auto-reset severity if not valid for new category
  useEffect(() => {
    if (inputs.severity && !validSeverities.includes(inputs.severity)) {
      updateInput("severity", validSeverities[0] || "moderate");
    }
  }, [inputs.injuryCategory]);

  const treatments = [
    { key: "surgery",        label: "Surgery required" },
    { key: "future_surgery", label: "Future surgery anticipated" },
    { key: "long_term_care", label: "Long-term care / ongoing treatment" },
    { key: "physical_therapy", label: "Physical therapy / rehabilitation" },
    { key: "hospitalization",  label: "Hospitalization" },
  ];

  return (
    <div className="step-enter">
      <h2 className="text-xl font-bold mb-1" style={{ color: '#1e3a5f' }}>Injury Details</h2>
      <p className="text-gray-500 text-sm mb-6">Describe the nature and severity of the injury. This drives the settlement multiplier.</p>

      <div className="bg-white rounded-xl shadow-sm p-6 mb-4 space-y-5">
        {/* Injury Category */}
        <div>
          <label className="block text-sm font-semibold text-gray-700 mb-2">Injury Category</label>
          <select
            className="w-full px-3 py-2.5 border border-gray-300 rounded-lg text-sm bg-white focus:outline-none"
            value={inputs.injuryCategory}
            onChange={e => updateInput("injuryCategory", e.target.value)}
          >
            {injuryCategories.map(([key, { label }]) => (
              <option key={key} value={key}>{label}</option>
            ))}
          </select>
        </div>

        {/* Severity */}
        <div>
          <label className="block text-sm font-semibold text-gray-700 mb-2">Injury Severity</label>
          <div className="grid grid-cols-2 gap-2">
            {validSeverities.map(sev => {
              const selected = inputs.severity === sev;
              return (
                <label
                  key={sev}
                  className="flex items-center gap-2 p-3 rounded-lg border-2 cursor-pointer transition-all"
                  style={{
                    borderColor:     selected ? '#1e3a5f' : '#e5e7eb',
                    backgroundColor: selected ? '#f0f4f8' : 'white',
                  }}
                >
                  <input
                    type="radio"
                    name="severity"
                    value={sev}
                    checked={selected}
                    onChange={() => updateInput("severity", sev)}
                    className="sr-only"
                  />
                  <div
                    className="w-4 h-4 rounded-full border-2 flex-shrink-0 flex items-center justify-center"
                    style={{ borderColor: selected ? '#1e3a5f' : '#d1d5db' }}
                  >
                    {selected && <div className="w-2 h-2 rounded-full" style={{ backgroundColor: '#1e3a5f' }} />}
                  </div>
                  <span className="text-sm" style={{ color: selected ? '#1e3a5f' : '#374151', fontWeight: selected ? 600 : 400 }}>
                    {SEVERITY_LABELS[sev]}
                  </span>
                </label>
              );
            })}
          </div>
        </div>

        {/* Prognosis */}
        <div>
          <label className="block text-sm font-semibold text-gray-700 mb-2">Recovery Prognosis</label>
          <div className="space-y-2">
            {[
              { val: "full_recovery",      label: "Full recovery expected" },
              { val: "partial_recovery",   label: "Partial recovery / ongoing symptoms" },
              { val: "permanent",          label: "Permanent impairment / disability" },
            ].map(({ val, label }) => {
              const selected = inputs.prognosis === val;
              return (
                <label key={val} className="flex items-center gap-3 cursor-pointer">
                  <div
                    className="w-4 h-4 rounded-full border-2 flex-shrink-0 flex items-center justify-center"
                    style={{ borderColor: selected ? '#1e3a5f' : '#d1d5db' }}
                    onClick={() => updateInput("prognosis", val)}
                  >
                    {selected && <div className="w-2 h-2 rounded-full" style={{ backgroundColor: '#1e3a5f' }} />}
                  </div>
                  <span
                    className="text-sm cursor-pointer"
                    style={{ color: '#374151' }}
                    onClick={() => updateInput("prognosis", val)}
                  >
                    {label}
                  </span>
                </label>
              );
            })}
          </div>
        </div>

        {/* Treatment */}
        <div>
          <label className="block text-sm font-semibold text-gray-700 mb-2">Treatment Received / Anticipated</label>
          <p className="text-xs text-gray-500 mb-3">Surgery and long-term care increase the high-end estimate.</p>
          <div className="space-y-2">
            {treatments.map(({ key, label }) => {
              const checked = inputs.treatments?.[key] || false;
              return (
                <label key={key} className="flex items-center gap-3 cursor-pointer group">
                  <div
                    className="w-4 h-4 rounded border-2 flex-shrink-0 flex items-center justify-center transition-all"
                    style={{
                      borderColor:     checked ? '#1e3a5f' : '#d1d5db',
                      backgroundColor: checked ? '#1e3a5f' : 'white',
                    }}
                    onClick={() => updateTreatment(key, !checked)}
                  >
                    {checked && <span className="text-white text-xs leading-none">✓</span>}
                  </div>
                  <span
                    className="text-sm cursor-pointer"
                    style={{ color: '#374151' }}
                    onClick={() => updateTreatment(key, !checked)}
                  >
                    {label}
                  </span>
                </label>
              );
            })}
          </div>
        </div>
      </div>

      <div className="flex justify-between">
        <button onClick={onBack} className="px-4 py-2.5 rounded-lg text-sm font-medium text-gray-600 border border-gray-300 hover:bg-gray-50 transition-colors">
          ← Back
        </button>
        <button
          onClick={onNext}
          className="px-6 py-2.5 rounded-lg font-semibold text-sm text-white transition-all"
          style={{ backgroundColor: '#1e3a5f' }}
        >
          Next: Financials & Fault →
        </button>
      </div>
    </div>
  );
}

function Step3_FinancialsAndFault({ inputs, updateInput, onBack, onNext }) {
  const economicTotal =
    (inputs.medicalBills    || 0) +
    (inputs.futureMedical   || 0) +
    (inputs.lostWages       || 0) +
    (inputs.futureLostWages || 0) +
    (inputs.propertyDamage  || 0) +
    (inputs.otherDamages    || 0);

  const state    = inputs.state ? STATE_DATA[inputs.state] : null;
  const nt       = state?.negligenceType;
  const fault    = inputs.faultPercent || 0;
  const isBarred =
    (nt === "pure_contributory" && fault > 0) ||
    (nt === "modified_50"       && fault >= 50) ||
    (nt === "modified_51"       && fault >= 51);

  const negligenceSummary = state
    ? `${state.name} follows ${NEGLIGENCE_LABELS[nt]}${state.negligenceBar ? ` — recovery barred at ${state.negligenceBar}%+ fault` : ""}.`
    : null;

  const canProceed = inputs.medicalBills > 0;

  return (
    <div className="step-enter">
      <h2 className="text-xl font-bold mb-1" style={{ color: '#1e3a5f' }}>Financials & Fault</h2>
      <p className="text-gray-500 text-sm mb-6">Enter known economic damages and estimated fault percentage.</p>

      {/* Financial Inputs */}
      <div className="bg-white rounded-xl shadow-sm p-6 mb-4">
        <h3 className="text-sm font-semibold text-gray-700 mb-4">Economic Damages</h3>
        <CurrencyInput
          label="Medical bills to date"
          value={inputs.medicalBills}
          onChange={v => updateInput("medicalBills", v)}
          optional={false}
          placeholder="Required"
        />
        <CurrencyInput label="Estimated future medical costs"   value={inputs.futureMedical}   onChange={v => updateInput("futureMedical", v)} />
        <CurrencyInput label="Lost wages to date"               value={inputs.lostWages}       onChange={v => updateInput("lostWages", v)} />
        <CurrencyInput label="Future lost earning capacity"      value={inputs.futureLostWages} onChange={v => updateInput("futureLostWages", v)} />
        <CurrencyInput label="Property damage"                  value={inputs.propertyDamage}  onChange={v => updateInput("propertyDamage", v)} />
        <CurrencyInput label="Other out-of-pocket expenses"     value={inputs.otherDamages}    onChange={v => updateInput("otherDamages", v)} />

        {/* Running Total */}
        <div
          className="mt-4 p-3 rounded-lg flex justify-between items-center"
          style={{ backgroundColor: '#f0f4f8' }}
        >
          <span className="text-sm font-semibold" style={{ color: '#1e3a5f' }}>Total Economic Damages</span>
          <span className="text-lg font-bold tabular-nums" style={{ color: '#1e3a5f' }}>{formatCurrency(economicTotal)}</span>
        </div>
      </div>

      {/* Fault / Liability */}
      <div className="bg-white rounded-xl shadow-sm p-6 mb-6 space-y-5">
        <h3 className="text-sm font-semibold text-gray-700">Fault & Liability</h3>

        {/* Fault Slider */}
        <div>
          <div className="flex justify-between items-center mb-2">
            <label className="text-sm font-medium text-gray-700">Plaintiff's estimated fault</label>
            <span
              className="text-sm font-bold px-2 py-0.5 rounded"
              style={{
                backgroundColor: isBarred ? '#fee2e2' : fault === 0 ? '#f0fdf4' : '#fef3c7',
                color:           isBarred ? '#dc2626' : fault === 0 ? '#15803d' : '#92400e',
              }}
            >
              {fault}%
            </span>
          </div>
          <input
            type="range"
            min={0}
            max={100}
            step={1}
            value={fault}
            onChange={e => updateInput("faultPercent", parseInt(e.target.value, 10))}
          />
          <div className="flex justify-between text-xs text-gray-400 mt-1">
            <span>0% (no fault)</span>
            <span>100% (fully at fault)</span>
          </div>
          {isBarred && (
            <div className="mt-2 p-2.5 rounded-lg border border-red-200 bg-red-50 text-xs text-red-700">
              ⚠ At this fault level, recovery is barred under {state.name}'s negligence rules.
            </div>
          )}
          {negligenceSummary && (
            <p className="mt-2 text-xs text-gray-500">{negligenceSummary}</p>
          )}
        </div>

        {/* Liability Disputed */}
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">Is liability disputed?</label>
          <div className="flex gap-3">
            {[["false", "No (clear liability)"], ["true", "Yes (disputed)"]].map(([val, label]) => {
              const selected = String(inputs.liabilityDisputed) === val;
              return (
                <button
                  key={val}
                  onClick={() => updateInput("liabilityDisputed", val === "true")}
                  className="flex-1 py-2 rounded-lg border-2 text-sm font-medium transition-all"
                  style={{
                    borderColor:     selected ? '#1e3a5f' : '#e5e7eb',
                    backgroundColor: selected ? '#f0f4f8' : 'white',
                    color:           selected ? '#1e3a5f' : '#374151',
                  }}
                >
                  {label}
                </button>
              );
            })}
          </div>
        </div>

        {/* Evidence Strength */}
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">Strength of evidence</label>
          <div className="grid grid-cols-3 gap-2">
            {[
              { val: "weak",     label: "Weak",     desc: "Minimal documentation, conflicting accounts" },
              { val: "moderate", label: "Moderate", desc: "Decent evidence, some gaps" },
              { val: "strong",   label: "Strong",   desc: "Clear liability, well-documented damages" },
            ].map(({ val, label, desc }) => {
              const selected = inputs.evidenceStrength === val;
              return (
                <button
                  key={val}
                  onClick={() => updateInput("evidenceStrength", val)}
                  className="p-3 rounded-lg border-2 text-center transition-all"
                  title={desc}
                  style={{
                    borderColor:     selected ? '#1e3a5f' : '#e5e7eb',
                    backgroundColor: selected ? '#f0f4f8' : 'white',
                  }}
                >
                  <div className="text-sm font-medium" style={{ color: selected ? '#1e3a5f' : '#374151' }}>{label}</div>
                  <div className="text-xs text-gray-400 mt-0.5 leading-tight hidden sm:block">{desc}</div>
                </button>
              );
            })}
          </div>
        </div>
      </div>

      <div className="flex justify-between">
        <button onClick={onBack} className="px-4 py-2.5 rounded-lg text-sm font-medium text-gray-600 border border-gray-300 hover:bg-gray-50 transition-colors">
          ← Back
        </button>
        <button
          onClick={onNext}
          disabled={!canProceed}
          className="px-6 py-2.5 rounded-lg font-semibold text-sm text-white transition-all"
          style={{
            backgroundColor: canProceed ? '#1e3a5f' : '#9ca3af',
            cursor: canProceed ? 'pointer' : 'not-allowed',
          }}
        >
          Calculate Estimate →
        </button>
      </div>
    </div>
  );
}

function Step4_Results({ inputs, results, onBack, onReset }) {
  if (!results) return null;

  const { adjustedRange, rawRange, economicDamages, multiplierRange, barred, warningMessage,
          faultMultiplier, keyFactors, stateInfo, caseInfo, treatmentBonuses } = results;
  const [low, mid, high] = adjustedRange;
  const [rawLow, , rawHigh] = rawRange;

  const fault = inputs.faultPercent || 0;
  const barMax = Math.max(high, BENCHMARKS.avgWithAttorney, 150000);
  const isAuto = inputs.caseType === "auto";

  const negligenceReadable = {
    pure_contributory: "Pure Contributory Negligence (barred at any fault)",
    pure_comparative:  "Pure Comparative Negligence (recovery reduced by fault %)",
    modified_50:       `Modified Comparative — 50% Bar (barred at 50%+ fault)`,
    modified_51:       `Modified Comparative — 51% Bar (barred at 51%+ fault)`,
  };

  return (
    <div className="step-enter">
      <div className="flex items-center justify-between mb-6 no-print">
        <div>
          <h2 className="text-xl font-bold" style={{ color: '#1e3a5f' }}>Settlement Estimate</h2>
          <p className="text-gray-500 text-sm mt-0.5">
            {caseInfo.label} · {stateInfo.name}
          </p>
        </div>
        <button
          onClick={() => window.print()}
          className="no-print flex items-center gap-1.5 px-4 py-2 rounded-lg border border-gray-300 text-sm font-medium text-gray-700 hover:bg-gray-50 transition-colors"
        >
          🖨 Print / Save PDF
        </button>
      </div>

      {/* ── A. Estimated Range ─── */}
      {barred ? (
        <div className="bg-red-50 border-2 border-red-300 rounded-xl p-6 mb-4 text-center">
          <div className="text-3xl font-bold text-red-600 mb-2">$0 — Recovery Barred</div>
          <p className="text-red-700 text-sm">{warningMessage}</p>
          <p className="text-red-600 text-xs mt-2">Reduce the fault percentage or consult counsel about available defenses.</p>
        </div>
      ) : (
        <div className="grid grid-cols-3 gap-3 mb-4">
          {[
            { label: "Low Estimate",  value: low,  small: true },
            { label: "Mid Estimate",  value: mid,  small: false },
            { label: "High Estimate", value: high, small: true },
          ].map(({ label, value, small }) => (
            <div
              key={label}
              className="rounded-xl text-center py-4 px-2 border-2"
              style={small
                ? { backgroundColor: '#f9fafb', borderColor: '#e5e7eb' }
                : { backgroundColor: '#1e3a5f', borderColor: '#1e3a5f' }
              }
            >
              <div className="text-xs font-medium mb-1" style={{ color: small ? '#6b7280' : '#c9a84c' }}>{label}</div>
              <div className="font-bold tabular-nums" style={{
                fontSize: small ? '1.1rem' : '1.4rem',
                color: small ? '#1e3a5f' : 'white',
              }}>
                {formatCurrency(value)}
              </div>
            </div>
          ))}
        </div>
      )}

      {/* ── B. Math Breakdown ─── */}
      <div className="bg-white rounded-xl shadow-sm p-5 mb-4">
        <h3 className="text-sm font-semibold text-gray-700 mb-3">How We Got Here</h3>
        <div className="space-y-2 text-sm">
          <div className="flex justify-between">
            <span className="text-gray-600">Total economic damages</span>
            <span className="font-medium tabular-nums">{formatCurrency(economicDamages)}</span>
          </div>
          <div className="flex justify-between">
            <span className="text-gray-600">Multiplier range</span>
            <span className="font-medium">{multiplierRange[0].toFixed(1)}× — {multiplierRange[1].toFixed(1)}×</span>
          </div>
          {treatmentBonuses.length > 0 && (
            <div className="text-xs text-gray-500 pl-3 border-l-2" style={{ borderLeftColor: '#c9a84c' }}>
              {treatmentBonuses.join(" · ")}
            </div>
          )}
          <div className="flex justify-between border-t pt-2">
            <span className="text-gray-600">Pre-fault range</span>
            <span className="font-medium tabular-nums">{formatCurrency(rawLow)} — {formatCurrency(rawHigh)}</span>
          </div>
          {fault > 0 && !barred && (
            <div className="flex justify-between">
              <span className="text-gray-600">{fault}% fault reduction</span>
              <span className="font-medium text-red-600 tabular-nums">−{formatCurrency(rawHigh - high)}</span>
            </div>
          )}
          {!barred && (
            <div className="flex justify-between border-t pt-2">
              <span className="font-semibold" style={{ color: '#1e3a5f' }}>Adjusted range</span>
              <span className="font-bold tabular-nums" style={{ color: '#1e3a5f' }}>{formatCurrency(low)} — {formatCurrency(high)}</span>
            </div>
          )}
        </div>
      </div>

      {/* ── C. Benchmark Comparison ─── */}
      {!barred && (
        <div className="bg-white rounded-xl shadow-sm p-5 mb-4">
          <h3 className="text-sm font-semibold text-gray-700 mb-1">How This Compares</h3>
          <p className="text-xs text-gray-500 mb-4">National benchmarks from BJS, Martindale-Nolo, and insurance industry data.</p>
          <BenchmarkBar label="Your Mid Estimate"               value={mid}                       maxValue={barMax} highlight />
          <BenchmarkBar label="Avg PI Settlement (with attorney)" value={BENCHMARKS.avgWithAttorney} maxValue={barMax} />
          {isAuto && (
            <BenchmarkBar label="Avg Auto Claim 2024 (CCC data)"  value={BENCHMARKS.avgAutoClaimCurrent} maxValue={barMax} />
          )}
          <BenchmarkBar label={`${caseInfo.label} Median Verdict`} value={caseInfo.medianVerdict}  maxValue={barMax} />
          <p className="text-xs text-gray-400 mt-3">
            Plaintiff win rate for {caseInfo.label.toLowerCase()} cases: <strong>{caseInfo.winRate}%</strong> ·
            Claimants with attorney representation receive on average <strong>4.4×</strong> more than those without.
          </p>
        </div>
      )}

      {/* ── D. State Legal Context ─── */}
      <div
        className="bg-white rounded-xl shadow-sm p-5 mb-4 border-l-4"
        style={{ borderLeftColor: '#1e3a5f' }}
      >
        <h3 className="text-sm font-semibold text-gray-700 mb-3">State Legal Context — {stateInfo.name}</h3>
        <div className="space-y-2 text-sm">
          <div>
            <span className="font-medium text-gray-700">Negligence Rule: </span>
            <span className="text-gray-600">{negligenceReadable[stateInfo.negligenceType]}</span>
          </div>
          <div>
            <span className="font-medium text-gray-700">Statute of Limitations: </span>
            <span className="text-gray-600">
              {stateInfo.sol} year{stateInfo.sol !== 1 ? "s" : ""} from the date of injury to file a personal injury lawsuit.
            </span>
          </div>
          {inputs.caseType === "medmal" && stateInfo.medMalSOL && (
            <div className="p-2 rounded bg-yellow-50 border border-yellow-200 text-xs text-yellow-800">
              ⚠ Medical malpractice in {stateInfo.name} has a separate {stateInfo.medMalSOL}-year statute of limitations.
            </div>
          )}
          <div className="text-xs text-gray-500 border-t pt-2 mt-2">
            Note: SOL may be tolled for minors, incapacitated plaintiffs, or cases involving a discovery rule. Verify with current statutes.
          </div>
        </div>
      </div>

      {/* ── E. Key Factors ─── */}
      {keyFactors.length > 0 && (
        <div className="bg-white rounded-xl shadow-sm p-5 mb-4">
          <h3 className="text-sm font-semibold text-gray-700 mb-3">Factors That Affected This Estimate</h3>
          <ul className="space-y-1.5">
            {keyFactors.map((factor, i) => (
              <li key={i} className="flex items-start gap-2 text-sm text-gray-700">
                <span style={{ color: '#c9a84c' }} className="flex-shrink-0 mt-0.5">•</span>
                {factor}
              </li>
            ))}
          </ul>
          <div className="mt-3 pt-3 border-t">
            <p className="text-xs text-gray-500 font-semibold mb-1">Additional factors that could materially change this estimate:</p>
            <ul className="space-y-1">
              {["Insurance policy limits (could cap recovery below estimate)",
                "Defendant's ability to pay (judgment-proof defendants)",
                "Pre-existing conditions that may be attributed to prior injury",
                "Venue / jury composition (county-level variation can be significant)",
                "Quality of expert witnesses and treating physicians",
                "Time to trial and plaintiff's financial need to settle"].map((f, i) => (
                <li key={i} className="text-xs text-gray-500 flex items-start gap-1.5">
                  <span className="text-gray-400 flex-shrink-0">–</span> {f}
                </li>
              ))}
            </ul>
          </div>
        </div>
      )}

      {/* ── F. Disclaimer ─── */}
      <div className="bg-gray-50 border border-gray-200 rounded-xl p-4 mb-4 text-xs text-gray-500 leading-relaxed">
        <p className="font-semibold text-gray-600 mb-1">Disclaimer</p>
        <p className="mb-1">This tool provides estimated ranges based on publicly available statistical data and industry benchmarks. It is <strong>NOT legal advice</strong>.</p>
        <p className="mb-1">Every case is unique. Actual settlement values depend on specific facts, evidence quality, jurisdiction, insurance coverage limits, and many other factors.</p>
        <p className="mb-1">Settlement data is inherently limited because ~95% of settlements are confidential. Available data is drawn from surveys, insurance industry reports, and the small percentage of cases that go to trial.</p>
        <p>Consult a qualified personal injury attorney for case-specific valuation. Data sources: Bureau of Justice Statistics (2005 CJSS) · Martindale-Nolo Research · Insurance Information Institute · CCC Intelligent Solutions (2024) · National Practitioner Data Bank.</p>
      </div>

      {/* ── G. CTA ─── */}
      <div
        className="rounded-xl p-5 mb-6 border-2 no-print"
        style={{ borderColor: '#c9a84c', backgroundColor: '#fffdf5' }}
      >
        <p className="font-semibold text-gray-800 mb-1">Want this tool integrated into your firm's intake process?</p>
        <p className="text-sm text-gray-600 mb-3">caiSystems builds custom automation and intake tools for PI law firms — branded, integrated, and connected to your CRM.</p>
        <a
          href="https://booking.akiflow.com/mordecai-f77d"
          target="_blank"
          rel="noopener noreferrer"
          className="inline-block px-5 py-2 rounded-lg text-sm font-semibold text-white transition-all"
          style={{ backgroundColor: '#1e3a5f' }}
        >
          Book a Free Intro Call →
        </a>
      </div>

      {/* ── Navigation ─── */}
      <div className="flex gap-3 no-print">
        <button onClick={onBack} className="px-4 py-2.5 rounded-lg text-sm font-medium text-gray-600 border border-gray-300 hover:bg-gray-50 transition-colors">
          ← Edit Inputs
        </button>
        <button
          onClick={onReset}
          className="px-4 py-2.5 rounded-lg text-sm font-medium transition-colors"
          style={{ color: '#1e3a5f', border: '1px solid #1e3a5f' }}
        >
          Start New Estimate
        </button>
      </div>
    </div>
  );
}

// ============================================================
// 6. APP ROOT — Wizard State Machine
// ============================================================

const DEFAULT_INPUTS = {
  // Step 1
  state:    "",
  caseType: "",
  // Step 2
  injuryCategory: "soft_tissue",
  severity:        "moderate",
  prognosis:       "full_recovery",
  treatments: {
    surgery:          false,
    future_surgery:   false,
    long_term_care:   false,
    physical_therapy: false,
    hospitalization:  false,
  },
  // Step 3
  medicalBills:    0,
  futureMedical:   0,
  lostWages:       0,
  futureLostWages: 0,
  propertyDamage:  0,
  otherDamages:    0,
  faultPercent:    0,
  liabilityDisputed: false,
  evidenceStrength:  "moderate",
};

function App() {
  const [step,    setStep]    = useState(1);
  const [inputs,  setInputs]  = useState(DEFAULT_INPUTS);
  const [results, setResults] = useState(null);

  const updateInput = useCallback((key, val) => {
    setInputs(prev => ({ ...prev, [key]: val }));
  }, []);

  const updateTreatment = useCallback((key, val) => {
    setInputs(prev => ({ ...prev, treatments: { ...prev.treatments, [key]: val } }));
  }, []);

  const goToStep = (n) => {
    if (n === 4) {
      const r = calculateSettlement(inputs);
      setResults(r);
    }
    setStep(n);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const handleReset = () => {
    setInputs(DEFAULT_INPUTS);
    setResults(null);
    setStep(1);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <Header />
      <main className="max-w-3xl mx-auto px-4 py-8">
        <ProgressIndicator step={step} />
        {step === 1 && (
          <Step1_CaseBasics
            inputs={inputs}
            updateInput={updateInput}
            onNext={() => goToStep(2)}
          />
        )}
        {step === 2 && (
          <Step2_InjuryDetails
            inputs={inputs}
            updateInput={updateInput}
            updateTreatment={updateTreatment}
            onBack={() => goToStep(1)}
            onNext={() => goToStep(3)}
          />
        )}
        {step === 3 && (
          <Step3_FinancialsAndFault
            inputs={inputs}
            updateInput={updateInput}
            onBack={() => goToStep(2)}
            onNext={() => goToStep(4)}
          />
        )}
        {step === 4 && (
          <Step4_Results
            inputs={inputs}
            results={results}
            onBack={() => goToStep(3)}
            onReset={handleReset}
          />
        )}
      </main>
      <Footer />
    </div>
  );
}

// ── Mount ──────────────────────────────────────────────────
const root = ReactDOM.createRoot(document.getElementById("root"));
root.render(<App />);

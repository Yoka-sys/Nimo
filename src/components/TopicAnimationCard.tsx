import {useEffect, useState} from 'react';
import {useReducedMotion} from 'framer-motion';
import {Pause, Play} from 'lucide-react';
import {AnimationTopicId, LessonStep} from '../types';

export type {AnimationTopicId};

export interface TopicAnimationMeta {
  id: AnimationTopicId;
  title: string;
  subjectTag: string;
  badgeColor: string;
  caption: string;
}

export const TOPIC_ANIMATIONS: TopicAnimationMeta[] = [
  {
    id: 'microscope-optics',
    title: 'Compound Light Microscope',
    subjectTag: 'Biology · Lab Tools',
    badgeColor: '#58CC02',
    caption: 'Light passes from the illuminator through the condenser, specimen slide, objective (4×–100×), and eyepiece (10×) to multiply image size.',
  },
  {
    id: 'cell-biology',
    title: 'Inside a Eukaryotic Cell',
    subjectTag: 'Biology · Cells',
    badgeColor: '#58CC02',
    caption: 'Nucleus holds DNA, mitochondria generate ATP energy, ribosomes build proteins, and plant cells add a cell wall, chloroplasts, and central vacuole.',
  },
  {
    id: 'osmosis-tonicity',
    title: 'Osmosis & Cell Tonicity',
    subjectTag: 'Biology · Transport',
    badgeColor: '#1CB0F6',
    caption: 'Water moves across a semi-permeable membrane toward higher solute concentration: swelling cells in hypotonic water and plasmolyzing in hypertonic salt.',
  },
  {
    id: 'enzyme-lock-key',
    title: 'Enzyme Lock-and-Key Catalysis',
    subjectTag: 'Biology · Enzymes',
    badgeColor: '#58CC02',
    caption: 'A specific substrate fits into the enzyme’s active site, forms an enzyme-substrate complex, and splits into products without consuming the enzyme.',
  },
  {
    id: 'xylem-phloem',
    title: 'Xylem & Phloem Transport',
    subjectTag: 'Biology · Plants',
    badgeColor: '#58CC02',
    caption: 'Xylem vessels pull water and minerals one-way upward from roots to leaves, while phloem sieve tubes carry sugars both up and down.',
  },
  {
    id: 'photosynthesis',
    title: 'Photosynthesis Solar Kitchen',
    subjectTag: 'Biology · Plant Energy',
    badgeColor: '#58CC02',
    caption: 'Chloroplasts absorb sunlight to convert water (H₂O) and carbon dioxide (CO₂) into glucose (C₆H₁₂O₆) and oxygen (O₂).',
  },
  {
    id: 'dna-helix',
    title: 'DNA Double Helix & Base Pairs',
    subjectTag: 'Biology · Genetics',
    badgeColor: '#CE82FF',
    caption: 'Two sugar-phosphate backbones twist in a double helix joined by complementary base pairs: Adenine–Thymine (A–T) and Cytosine–Guanine (C–G).',
  },
  {
    id: 'density-displacement',
    title: 'Density & Water Displacement',
    subjectTag: 'Chemistry & Physics',
    badgeColor: '#1CB0F6',
    caption: 'Submerging a solid displaces an equal volume of water (V = V₂ − V₁) so density d = m / V identifies pure materials.',
  },
  {
    id: 'chemical-conservation',
    title: 'Conservation of Mass & Balancing',
    subjectTag: 'Chemistry · Reactions',
    badgeColor: '#FF9600',
    caption: 'Atoms rearrange without being created or destroyed (2H₂ + O₂ → 2H₂O): reactant mass always equals product mass.',
  },
  {
    id: 'atom-chemistry',
    title: 'Bohr Atom & 2n² Electron Shells',
    subjectTag: 'Chemistry · Atomic Structure',
    badgeColor: '#CE82FF',
    caption: 'Protons (+) and neutrons (0) sit inside the dense nucleus while electrons (−) fill concentric K (2), L (8), M (18) energy shells.',
  },
  {
    id: 'periodic-trends',
    title: 'Periodic Table Trends',
    subjectTag: 'Chemistry · Periodicity',
    badgeColor: '#FF9600',
    caption: 'Across a period left-to-right, atomic radius shrinks while ionization energy and electronegativity rise; down a group, new shells increase radius.',
  },
  {
    id: 'ionic-transfer',
    title: 'Ionic Electron Transfer (NaCl)',
    subjectTag: 'Chemistry · Bonding',
    badgeColor: '#CE82FF',
    caption: 'Sodium transfers its outer 3s¹ electron to chlorine, creating oppositely charged Na⁺ and Cl⁻ ions held together by electrostatic attraction.',
  },
  {
    id: 'covalent-sharing',
    title: 'Covalent Electron Sharing (H₂O)',
    subjectTag: 'Chemistry · Bonding',
    badgeColor: '#1CB0F6',
    caption: 'Nonmetal atoms share valence electron pairs to complete octets/duets; oxygen’s two lone pairs bend water into a polar 104.5° V-shape.',
  },
  {
    id: 'metallic-electron-sea',
    title: 'Metallic Electron-Sea Model',
    subjectTag: 'Chemistry · Bonding',
    badgeColor: '#FF9600',
    caption: 'Positive metal cations sit in a lattice bathed by mobile delocalized valence electrons, explaining electrical conductivity and malleability.',
  },
  {
    id: 'acid-base-ph',
    title: 'Acids, Bases & the pH Scale',
    subjectTag: 'Chemistry · Equilibrium',
    badgeColor: '#CE82FF',
    caption: 'Each step on the 0–14 pH scale represents a 10× change in [H⁺]: acids (<7) donate protons, pH 7 is neutral water, and bases (>7) accept protons.',
  },
  {
    id: 'projectile-motion',
    title: 'Projectile Motion (Split X & Y)',
    subjectTag: 'Physics · Kinematics',
    badgeColor: '#1CB0F6',
    caption: 'Horizontal velocity stays constant while vertical gravity pulls downward, carving a symmetric parabola with maximum range at 45°.',
  },
  {
    id: 'circuit-ohms',
    title: 'Ohm’s Law Electric Circuit',
    subjectTag: 'Physics · Electricity',
    badgeColor: '#FF9600',
    caption: 'Battery voltage (V) pushes electric current (I) through resistance (R): doubling voltage doubles electron flow (I = V ÷ R).',
  },
  {
    id: 'trig-wave',
    title: 'Unit Circle & Sine Wave',
    subjectTag: 'Math · Trigonometry',
    badgeColor: '#CE82FF',
    caption: 'As an angle θ rotates smoothly around the unit circle, its vertical height traces y = A sin(Bx) across radians.',
  },
  {
    id: 'calculus-graph',
    title: 'Derivative Tangent & Area Under Curve',
    subjectTag: 'Math · Calculus',
    badgeColor: '#CE82FF',
    caption: 'The derivative f′(x) tracks instantaneous tangent slope (0 at peaks), while the definite integral sums area beneath the curve.',
  },
  {
    id: 'supply-demand',
    title: 'Supply & Demand Equilibrium',
    subjectTag: 'Economics · Markets',
    badgeColor: '#FF9600',
    caption: 'Demand slopes down and supply slopes up; market equilibrium occurs where buyers’ quantity demanded equals sellers’ quantity supplied.',
  },
  {
    id: 'plate-tectonics',
    title: 'Plate Boundaries & Rift Formation',
    subjectTag: 'Geography · Earth',
    badgeColor: '#FF9600',
    caption: 'Mantle convection pulls divergent plates apart to form rift valleys (like the East African Rift) while convergent plates collide to raise mountains.',
  },
  {
    id: 'water-cycle',
    title: 'The Hydrologic (Water) Cycle',
    subjectTag: 'Geography · Climate',
    badgeColor: '#1CB0F6',
    caption: 'Solar heat drives evaporation from lakes and rivers, condensation forms clouds at altitude, and precipitation returns water to the land.',
  },
  {
    id: 'orographic-rainfall',
    title: 'Orographic (Relief) Rainfall',
    subjectTag: 'Geography · Climate',
    badgeColor: '#1CB0F6',
    caption: 'Moist air climbs the windward mountain slope, cools, condenses, and rains heavily — leaving the leeward side warm and dry (rain shadow).',
  },
  {
    id: 'itcz-seasons',
    title: 'Axial Tilt, Sun & ITCZ Seasons',
    subjectTag: 'Geography · Seasons',
    badgeColor: '#FF9600',
    caption: 'Earth’s 23.5° tilt shifts the overhead sun and rain belt (ITCZ) between June (Kiremt), March/Sept (Belg/Meher), and December (Bega).',
  },
  {
    id: 'population-pyramid',
    title: 'Population Pyramid Shapes',
    subjectTag: 'Geography · Population',
    badgeColor: '#7B5CFF',
    caption: 'A wide triangle base (Ethiopia) shows high birth rates and many young dependents; a rectangular shape (Sweden) shows low, stable growth.',
  },
  {
    id: 'compass-bearing',
    title: 'Compass Rose & Clockwise Bearings',
    subjectTag: 'Geography · Map Skills',
    badgeColor: '#58CC02',
    caption: 'Bearings are measured clockwise from North (0°): East = 90°, Southeast = 135°, South = 180°, and West = 270°.',
  },
  {
    id: 'map-scale',
    title: 'Map Scale (MD vs. GD)',
    subjectTag: 'Geography · Map Skills',
    badgeColor: '#00B8A9',
    caption: 'Scale = Map Distance ÷ Ground Distance. Since 1 km = 100,000 cm, 1 cm on a 1:100,000 map equals 1 km on the ground.',
  },
  {
    id: 'wave-motion',
    title: 'Transverse Wave Parts',
    subjectTag: 'Physics · Waves',
    badgeColor: '#1CB0F6',
    caption: 'Amplitude (A) is height from rest line to crest; wavelength (λ) is the distance between two consecutive crests (v = f · λ).',
  },
  {
    id: 'vector-addition',
    title: 'Tip-to-Tail Vector Addition',
    subjectTag: 'Physics · Vectors',
    badgeColor: '#58CC02',
    caption: 'Place vector B’s tail at vector A’s tip; the resultant R draws straight from A’s start to B’s finish.',
  },
  {
    id: 'states-of-matter',
    title: 'Solid, Liquid & Gas Particles',
    subjectTag: 'Chemistry · Matter',
    badgeColor: '#FF9600',
    caption: 'Adding heat speeds particles up: locked in solids, sliding past each other in liquids, and bouncing freely in gases.',
  },
];

const ANIMATION_BY_ID = new Map<AnimationTopicId, TopicAnimationMeta>(
  TOPIC_ANIMATIONS.map((anim) => [anim.id, anim]),
);

function findAnimation(id: AnimationTopicId): TopicAnimationMeta | null {
  return ANIMATION_BY_ID.get(id) ?? null;
}

function normalize(value: string): string {
  return value.toLowerCase().replace(/[^a-z0-9\s]/g, ' ').replace(/\s+/g, ' ').trim();
}

export function matchAnimationForStep({
  step,
  lessonTitle,
  subject,
}: {
  step: LessonStep;
  lessonTitle: string;
  subject: string;
}): TopicAnimationMeta | null {
  if (step.type !== 'concept') return null;
  // Never show animations on exam mnemonic / shortcut steps or auto-generated review steps
  if (step.variant === 'trick') return null;
  if (step.id.includes('-x-')) return null;

  if (step.animationId) {
    return findAnimation(step.animationId);
  }

  // Strict allowlist fallback (checks ONLY subject + lesson/step titles, never prose body)
  const subj = normalize(subject);
  const stepTitle = normalize(step.title);
  const titleText = normalize(`${lessonTitle} ${step.title}`);

  if (subj.includes('biology')) {
    if (/\bmicroscop|magnification\b/.test(stepTitle) || (/\bmicroscop/.test(titleText) && !/\bhistory|discover\b/.test(stepTitle))) {
      return findAnimation('microscope-optics');
    }
    if (/\bosmosis|tonicity|hypertonic|hypotonic|plasmolysis\b/.test(stepTitle)) {
      return findAnimation('osmosis-tonicity');
    }
    if (/\benzyme|lock and key|active site|catalys\b/.test(titleText)) {
      return findAnimation('enzyme-lock-key');
    }
    if (/\bxylem|phloem|transpiration\b/.test(titleText)) return findAnimation('xylem-phloem');
    if (/\bphotosynthesis|chloroplast|calvin|thylakoid\b/.test(titleText)) {
      return findAnimation('photosynthesis');
    }
    if (/\bdna|double helix|base pair|chargaff|transcription\b/.test(titleText)) {
      return findAnimation('dna-helix');
    }
    if (/\bcell theory|organelle|prokaryote|eukaryote|plant cell\b/.test(stepTitle)) {
      return findAnimation('cell-biology');
    }
  }

  if (subj.includes('chemistry')) {
    if (/\bdensity|displacement\b/.test(stepTitle)) return findAnimation('density-displacement');
    if (/\bconservation of mass|balancing equation|balanced equation|atoms in atoms out\b/.test(titleText)) {
      return findAnimation('chemical-conservation');
    }
    if (/\bperiodic trend|electronegativity|ionization energy|atomic radius\b/.test(titleText)) {
      return findAnimation('periodic-trends');
    }
    if (/\bionic bond|ionic compound|electron transfer\b/.test(stepTitle)) {
      return findAnimation('ionic-transfer');
    }
    if (/\bcovalent|vsepr|lone pair|bond polarity\b/.test(stepTitle)) {
      return findAnimation('covalent-sharing');
    }
    if (/\bmetallic bond|electron sea\b/.test(stepTitle)) {
      return findAnimation('metallic-electron-sea');
    }
    if (/\bacid\s*(?:and|or)?\s*base|ph\s*scale|neutralization|buffer|titration|bronsted|arrhenius|log scale acidity\b/.test(titleText)) {
      return findAnimation('acid-base-ph');
    }
    if (/\batom|isotope|electron shell|bohr|subatomic|2n\b/.test(stepTitle)) {
      return findAnimation('atom-chemistry');
    }
  }

  if (subj.includes('physics')) {
    if (/\bprojectile|trajectory|parabol\b/.test(titleText)) return findAnimation('projectile-motion');
    if (/\bohm|circuit|resistor|voltage|current\b/.test(titleText)) return findAnimation('circuit-ohms');
    if (/\bdensity|buoyancy|archimedes|fluid statics\b/.test(titleText)) {
      return findAnimation('density-displacement');
    }
    if (/\bvector addition|resultant vector|tip to tail|head to tail\b/.test(stepTitle)) {
      return findAnimation('vector-addition');
    }
    if (/\btransverse wave|wavelength|crest|trough|wave equation|sound wave\b/.test(titleText)) {
      return findAnimation('wave-motion');
    }
    if (/\bstates of matter|phase change|solid liquid gas\b/.test(stepTitle)) {
      return findAnimation('states-of-matter');
    }
  }

  if (subj.includes('chemistry')) {
    if (/\bstates of matter|kinetic theory|solid liquid gas|phase change\b/.test(stepTitle)) {
      return findAnimation('states-of-matter');
    }
  }

  if (subj.includes('math')) {
    if (/\bsine|cosine|trigonometr|unit circle|wave graph|amplitude\b/.test(titleText)) {
      return findAnimation('trig-wave');
    }
    if (/\bderivative|integral|calculus|power rule|tangent slope\b/.test(titleText)) {
      return findAnimation('calculus-graph');
    }
  }

  if (subj.includes('economics')) {
    if (/\bsupply|demand|equilibrium\b/.test(titleText)) return findAnimation('supply-demand');
  }

  if (subj.includes('geography')) {
    if (/\bplate tectonic|continental drift|pangaea|rift\b/.test(titleText)) {
      return findAnimation('plate-tectonics');
    }
    if (/\bwater cycle|hydrologic cycle|evaporation and condensation\b/.test(titleText)) {
      return findAnimation('water-cycle');
    }
    if (/\borographic|relief rain|windward|leeward|rain shadow|mountain barrier\b/.test(titleText)) {
      return findAnimation('orographic-rainfall');
    }
    if (/\bitcz|axial tilt|solstice|equinox|kiremt|bega|seasons of ethiopia\b/.test(stepTitle)) {
      return findAnimation('itcz-seasons');
    }
    if (/\bpopulation pyramid|age sex|dependency ratio\b/.test(titleText)) {
      return findAnimation('population-pyramid');
    }
    if (/\bcompass|bearing|cardinal point|true north\b/.test(titleText)) {
      return findAnimation('compass-bearing');
    }
    if (/\bmap scale|representative fraction|ground distance|large scale\b/.test(titleText)) {
      return findAnimation('map-scale');
    }
  }

  return null;
}

const ANIMATION_STYLES = `
  @keyframes nimoOrbitSlow {
    from { transform: rotate(0deg); }
    to { transform: rotate(360deg); }
  }
  @keyframes nimoOrbitReverse {
    from { transform: rotate(360deg); }
    to { transform: rotate(0deg); }
  }
  @keyframes nimoPulseSoft {
    0%, 100% { transform: scale(1); opacity: 0.85; }
    50% { transform: scale(1.07); opacity: 1; }
  }
  @keyframes nimoFloatY {
    0%, 100% { transform: translateY(0px); }
    50% { transform: translateY(-6px); }
  }
  @keyframes nimoRiseWater {
    0% { transform: translateY(10px); opacity: 0; }
    25% { opacity: 0.9; }
    80% { opacity: 0.9; }
    100% { transform: translateY(-34px); opacity: 0; }
  }
  @keyframes nimoDropFall {
    0% { transform: translateY(-10px); opacity: 0; }
    20% { opacity: 0.95; }
    85% { opacity: 0.95; }
    100% { transform: translateY(36px); opacity: 0; }
  }
  @keyframes nimoDashFlow {
    from { stroke-dashoffset: 32; }
    to { stroke-dashoffset: 0; }
  }
  @keyframes nimoDashFlowReverse {
    from { stroke-dashoffset: 0; }
    to { stroke-dashoffset: 32; }
  }
  @keyframes nimoSway {
    0%, 100% { transform: rotate(-2deg); }
    50% { transform: rotate(2deg); }
  }
  @keyframes nimoOsmosisRight {
    0%, 100% { transform: translateX(0px); opacity: 0.85; }
    50% { transform: translateX(34px); opacity: 1; }
  }
  @keyframes nimoOsmosisLeft {
    0%, 100% { transform: translateX(0px); opacity: 0.65; }
    50% { transform: translateX(-18px); opacity: 1; }
  }
  @keyframes nimoEnzymeDock {
    0%, 100% { transform: translate(0px, 0px); }
    35%, 60% { transform: translate(42px, 0px); }
    85% { transform: translate(78px, -10px); opacity: 0.25; }
  }
  @keyframes nimoProductSplit {
    0%, 55% { transform: translate(0px, 0px); opacity: 0; }
    70% { transform: translate(10px, 0px); opacity: 1; }
    95%, 100% { transform: translate(46px, -14px); opacity: 0; }
  }
  @keyframes nimoIonicHop {
    0%, 15% { transform: translate(0px, 0px); }
    50%, 85% { transform: translate(96px, 0px); }
    100% { transform: translate(0px, 0px); }
  }
  @keyframes nimoPlunge {
    0%, 20% { transform: translateY(0px); }
    50%, 80% { transform: translateY(40px); }
    100% { transform: translateY(0px); }
  }
  @keyframes nimoLevelRise {
    0%, 20% { transform: translateY(0px); }
    50%, 80% { transform: translateY(-16px); }
    100% { transform: translateY(0px); }
  }
  @keyframes nimoPlateApartLeft {
    0%, 100% { transform: translateX(0px); }
    50% { transform: translateX(-10px); }
  }
  @keyframes nimoPlateApartRight {
    0%, 100% { transform: translateX(0px); }
    50% { transform: translateX(10px); }
  }
  @keyframes nimoClimbSlope {
    0% { transform: translate(0px, 0px); opacity: 0.2; }
    35% { opacity: 1; }
    65% { transform: translate(96px, -62px); opacity: 1; }
    100% { transform: translate(118px, -68px); opacity: 0; }
  }
  @keyframes nimoWarmDescend {
    0% { transform: translate(0px, 0px); opacity: 0; }
    30% { opacity: 0.9; }
    85% { transform: translate(88px, 60px); opacity: 0.9; }
    100% { transform: translate(106px, 66px); opacity: 0; }
  }
  @keyframes nimoSwingNeedle {
    0% { transform: rotate(0deg); }
    22% { transform: rotate(90deg); }
    44% { transform: rotate(135deg); }
    66% { transform: rotate(180deg); }
    84% { transform: rotate(270deg); }
    100% { transform: rotate(360deg); }
  }
  @keyframes nimoBarPulse {
    0%, 100% { transform: scaleX(1); }
    50% { transform: scaleX(1.06); }
  }
  @keyframes nimoVibrate {
    0%, 100% { transform: translate(0px, 0px); }
    25% { transform: translate(1.8px, -1.2px); }
    50% { transform: translate(-1.6px, 1.5px); }
    75% { transform: translate(1.2px, 1.4px); }
  }
  @keyframes nimoGasBounceA {
    0%, 100% { transform: translate(0px, 0px); }
    50% { transform: translate(32px, -36px); }
  }
  @keyframes nimoGasBounceB {
    0%, 100% { transform: translate(0px, 0px); }
    50% { transform: translate(-28px, 34px); }
  }
  @keyframes nimoWaveShift {
    from { transform: translateX(0px); }
    to { transform: translateX(-64px); }
  }
  @keyframes nimoItczBand {
    0%, 100% { transform: translateY(0px); }
    25% { transform: translateY(-20px); }
    50% { transform: translateY(0px); }
    75% { transform: translateY(20px); }
  }
  .nimo-anim-paused * {
    animation-play-state: paused !important;
  }
`;

function renderSvgScene(id: AnimationTopicId, playing: boolean) {
  switch (id) {
    case 'microscope-optics':
      return (
        <svg
          viewBox="0 0 360 175"
          className={`w-full h-44 select-none ${playing ? '' : 'nimo-anim-paused'}`}
          role="img"
          aria-label="Compound light microscope path animation"
        >
          {/* Base & arm */}
          <rect x="38" y="142" width="122" height="14" rx="6" fill="#475569" />
          <path
            d="M 60 142 Q 44 92 78 44 L 116 38 L 122 50 L 90 54 Q 68 92 80 142 Z"
            fill="#64748B"
          />
          {/* Eyepiece */}
          <rect x="114" y="16" width="22" height="24" rx="4" fill="#1E293B" />
          <rect x="110" y="12" width="30" height="7" rx="3" fill="#0EA5E9" />
          <text x="148" y="25" fontSize="9.5" fontWeight="700" fill="#0EA5E9">
            Eyepiece (10×)
          </text>
          {/* Body tube */}
          <rect x="116" y="40" width="18" height="32" rx="3" fill="#94A3B8" />
          {/* Nosepiece & objective lenses */}
          <circle cx="125" cy="74" r="9" fill="#334155" />
          <rect x="120" y="76" width="10" height="20" rx="2" fill="#58CC02" />
          <rect x="104" y="74" width="8" height="14" rx="2" transform="rotate(24 108 74)" fill="#94A3B8" />
          <text x="146" y="88" fontSize="9.5" fontWeight="700" fill="#58CC02">
            Objective (40×)
          </text>
          {/* Stage & slide */}
          <rect x="86" y="106" width="76" height="7" rx="3" fill="#334155" />
          <rect x="104" y="101" width="40" height="5" rx="2" fill="#BAE6FD" stroke="#0284C7" strokeWidth="1" />
          <ellipse cx="125" cy="103" rx="6" ry="2.2" fill="#22C55E" />
          {/* Illuminator */}
          <circle cx="125" cy="133" r="8" fill="#FACC15" />
          {/* Animated light beam going up */}
          <line
            x1="125"
            y1="125"
            x2="125"
            y2="20"
            stroke="#FDE047"
            strokeWidth="3"
            strokeDasharray="6 6"
            opacity="0.9"
            style={{animation: 'nimoDashFlow 1.2s linear infinite'}}
          />
          {/* Zoomed specimen callout */}
          <circle
            cx="278"
            cy="88"
            r="46"
            fill="#ECFDF5"
            stroke="#58CC02"
            strokeWidth="3"
          />
          <g style={{transformOrigin: '278px 88px', animation: 'nimoPulseSoft 2.8s ease-in-out infinite'}}>
            <rect x="252" y="66" width="52" height="44" rx="10" fill="#BBF7D0" stroke="#16A34A" strokeWidth="2" />
            <circle cx="276" cy="88" r="10" fill="#8B5CF6" opacity="0.85" />
            <ellipse cx="292" cy="78" rx="6" ry="3.5" fill="#15803D" />
            <ellipse cx="264" cy="99" rx="5" ry="3" fill="#15803D" />
          </g>
          <path d="M 142 22 Q 210 22 246 52" fill="none" stroke="#1CB0F6" strokeWidth="2" strokeDasharray="4 4" />
          <text x="278" y="150" textAnchor="middle" fontSize="10.5" fontWeight="800" fill="#16A34A">
            Total = 10× × 40× = 400×
          </text>
        </svg>
      );

    case 'cell-biology':
      return (
        <svg
          viewBox="0 0 360 175"
          className={`w-full h-44 select-none ${playing ? '' : 'nimo-anim-paused'}`}
          role="img"
          aria-label="Plant and animal cell organelles animation"
        >
          {/* Outer Cell Wall & Membrane */}
          <rect
            x="48"
            y="18"
            width="264"
            height="136"
            rx="32"
            fill="#DCFCE7"
            stroke="#46A302"
            strokeWidth="6"
          />
          <rect
            x="58"
            y="28"
            width="244"
            height="116"
            rx="24"
            fill="#F0FDF4"
            stroke="#58CC02"
            strokeWidth="2.5"
            strokeDasharray="6 3"
          />
          {/* Vacuole */}
          <path
            d="M 176 42 Q 248 36 254 88 Q 248 128 188 126 Q 162 116 176 42 Z"
            fill="#BAE6FD"
            stroke="#1CB0F6"
            strokeWidth="2.5"
            style={{transformOrigin: '215px 84px', animation: 'nimoPulseSoft 3.4s ease-in-out infinite'}}
          />
          <text x="212" y="88" textAnchor="middle" fontSize="10.5" fontWeight="800" fill="#0369A1">
            Vacuole
          </text>
          {/* Nucleus */}
          <g style={{transformOrigin: '112px 72px', animation: 'nimoFloatY 3.8s ease-in-out infinite'}}>
            <circle cx="112" cy="72" r="25" fill="#EDE9FE" stroke="#8B5CF6" strokeWidth="3" />
            <circle cx="112" cy="72" r="10" fill="#7C3AED" />
          </g>
          <text x="112" y="108" textAnchor="middle" fontSize="10" fontWeight="800" fill="#6D28D9">
            Nucleus
          </text>
          {/* Mitochondrion */}
          <g style={{transformOrigin: '114px 125px', animation: 'nimoPulseSoft 2.2s ease-in-out infinite'}}>
            <ellipse cx="114" cy="126" rx="22" ry="10" fill="#FED7AA" stroke="#EA580C" strokeWidth="2.2" />
            <path d="M 98 126 Q 105 120 112 126 T 128 126" fill="none" stroke="#C2410C" strokeWidth="2" />
          </g>
          <text x="158" y="130" fontSize="9.5" fontWeight="700" fill="#C2410C">
            ATP
          </text>
          {/* Chloroplast */}
          <g style={{transformOrigin: '275px 55px', animation: 'nimoFloatY 2.9s ease-in-out infinite'}}>
            <ellipse cx="274" cy="54" rx="18" ry="10" fill="#86EFAC" stroke="#15803D" strokeWidth="2" />
            <line x1="264" y1="54" x2="284" y2="54" stroke="#15803D" strokeWidth="2" />
          </g>
          <text x="274" y="124" textAnchor="middle" fontSize="9.5" fontWeight="700" fill="#15803D">
            Chloroplast
          </text>
          {/* Ribosomes */}
          <circle cx="152" cy="50" r="3" fill="#475569" />
          <circle cx="160" cy="56" r="3" fill="#475569" />
          <circle cx="148" cy="62" r="3" fill="#475569" />
          <text x="180" y="168" textAnchor="middle" fontSize="9.5" fontWeight="800" fill="#15803D">
            Cell Wall · Chloroplast · Large Vacuole (Plant)
          </text>
        </svg>
      );

    case 'osmosis-tonicity':
      return (
        <svg
          viewBox="0 0 360 175"
          className={`w-full h-44 select-none ${playing ? '' : 'nimo-anim-paused'}`}
          role="img"
          aria-label="Osmosis across semi-permeable membrane animation"
        >
          {/* Beaker box */}
          <rect x="30" y="20" width="300" height="126" rx="14" fill="#EFF6FF" stroke="#93C5FD" strokeWidth="2.5" />
          {/* Left side label: Hypotonic */}
          <text x="100" y="38" textAnchor="middle" fontSize="10" fontWeight="800" fill="#0284C7">
            Hypotonic (More H₂O)
          </text>
          {/* Right side label: Hypertonic */}
          <text x="260" y="38" textAnchor="middle" fontSize="10" fontWeight="800" fill="#EA580C">
            Hypertonic (More Salt)
          </text>
          {/* Semi-permeable dashed membrane */}
          <line x1="180" y1="26" x2="180" y2="142" stroke="#0F766E" strokeWidth="4" strokeDasharray="7 6" />
          <text x="180" y="162" textAnchor="middle" fontSize="9.5" fontWeight="800" fill="#0F766E">
            Semi-permeable Membrane → Net H₂O Flow
          </text>
          {/* Solute particles (large, mostly right) */}
          <circle cx="222" cy="70" r="8" fill="#F97316" />
          <circle cx="256" cy="98" r="8" fill="#F97316" />
          <circle cx="288" cy="64" r="8" fill="#F97316" />
          <circle cx="296" cy="116" r="8" fill="#F97316" />
          <circle cx="232" cy="122" r="8" fill="#F97316" />
          <circle cx="84" cy="118" r="8" fill="#F97316" />
          {/* Water molecules moving left to right */}
          {[
            {cx: 72, cy: 62, delay: '0s'},
            {cx: 112, cy: 86, delay: '0.5s'},
            {cx: 95, cy: 102, delay: '1.1s'},
            {cx: 132, cy: 68, delay: '1.6s'},
          ].map((w, i) => (
            <circle
              key={i}
              cx={w.cx}
              cy={w.cy}
              r="5"
              fill="#0EA5E9"
              style={{animation: `nimoOsmosisRight 2.6s ease-in-out ${w.delay} infinite`}}
            />
          ))}
          <circle
            cx="210"
            cy="88"
            r="5"
            fill="#0EA5E9"
            style={{animation: 'nimoOsmosisLeft 3.2s ease-in-out infinite'}}
          />
          {/* Direction arrow */}
          <path d="M 150 92 L 210 92" stroke="#0284C7" strokeWidth="3" />
          <polygon points="210,87 220,92 210,97" fill="#0284C7" />
        </svg>
      );

    case 'enzyme-lock-key':
      return (
        <svg
          viewBox="0 0 360 175"
          className={`w-full h-44 select-none ${playing ? '' : 'nimo-anim-paused'}`}
          role="img"
          aria-label="Enzyme lock and key model animation"
        >
          {/* Enzyme with notched active site */}
          <path
            d="M 128 52 L 222 52 Q 238 52 238 68 L 238 124 Q 238 140 222 140 L 128 140 Q 112 140 112 124 L 112 112 L 146 112 L 160 96 L 146 80 L 112 80 L 112 68 Q 112 52 128 52 Z"
            fill="#A7F3D0"
            stroke="#059669"
            strokeWidth="3"
          />
          <text x="184" y="102" textAnchor="middle" fontSize="12" fontWeight="800" fill="#065F46">
            Enzyme
          </text>
          <text x="176" y="158" textAnchor="middle" fontSize="10" fontWeight="700" fill="#059669">
            Active Site (Lock)
          </text>
          {/* Moving Substrate (Key) */}
          <g style={{animation: 'nimoEnzymeDock 3.6s ease-in-out infinite'}}>
            <path
              d="M 46 80 L 96 80 L 110 96 L 96 112 L 46 112 Z"
              fill="#FDE68A"
              stroke="#D97706"
              strokeWidth="2.5"
            />
            <text x="72" y="100" textAnchor="middle" fontSize="9.5" fontWeight="800" fill="#92400E">
              Substrate
            </text>
          </g>
          {/* Released Products */}
          <g style={{animation: 'nimoProductSplit 3.6s ease-in-out infinite'}}>
            <rect x="248" y="66" width="38" height="22" rx="6" fill="#BAE6FD" stroke="#0284C7" strokeWidth="2" />
            <rect x="256" y="96" width="38" height="22" rx="6" fill="#DDD6FE" stroke="#7C3AED" strokeWidth="2" />
            <text x="292" y="56" fontSize="9.5" fontWeight="800" fill="#0284C7">
              Products
            </text>
          </g>
        </svg>
      );

    case 'xylem-phloem':
      return (
        <svg
          viewBox="0 0 360 175"
          className={`w-full h-44 select-none ${playing ? '' : 'nimo-anim-paused'}`}
          role="img"
          aria-label="Xylem upward water flow and phloem bidirectional sugar flow"
        >
          {/* Xylem tube */}
          <rect x="78" y="24" width="60" height="122" rx="10" fill="#E0F2FE" stroke="#0284C7" strokeWidth="3" />
          <line x1="108" y1="32" x2="108" y2="140" stroke="#0284C7" strokeWidth="2" strokeDasharray="6 6" />
          {[0, 0.7, 1.4].map((d, i) => (
            <circle
              key={i}
              cx="108"
              cy="128"
              r="6"
              fill="#0EA5E9"
              style={{animation: `nimoRiseWater 2.1s linear ${d}s infinite`}}
            />
          ))}
          <text x="108" y="162" textAnchor="middle" fontSize="10.5" fontWeight="800" fill="#0284C7">
            Xylem: H₂O ↑ Only
          </text>
          {/* Phloem sieve tube */}
          <rect x="220" y="24" width="64" height="122" rx="10" fill="#FEF3C7" stroke="#D97706" strokeWidth="3" />
          {/* Sieve plates */}
          <line x1="224" y1="64" x2="280" y2="64" stroke="#B45309" strokeWidth="2.5" strokeDasharray="4 4" />
          <line x1="224" y1="106" x2="280" y2="106" stroke="#B45309" strokeWidth="2.5" strokeDasharray="4 4" />
          {/* Sucrose moving up and down */}
          <polygon
            points="240,124 246,132 234,132"
            fill="#16A34A"
            style={{animation: 'nimoRiseWater 2.3s linear infinite'}}
          />
          <polygon
            points="266,46 272,38 260,38"
            fill="#EA580C"
            style={{animation: 'nimoDropFall 2.3s linear 0.6s infinite'}}
          />
          <text x="252" y="162" textAnchor="middle" fontSize="10.5" fontWeight="800" fill="#B45309">
            Phloem: Food ↑ & ↓
          </text>
          {/* Leaf + Root hints */}
          <text x="180" y="20" textAnchor="middle" fontSize="10" fontWeight="800" fill="#15803D">
            Leaves (Source / Transpiration)
          </text>
        </svg>
      );

    case 'photosynthesis':
      return (
        <svg
          viewBox="0 0 360 175"
          className={`w-full h-44 select-none ${playing ? '' : 'nimo-anim-paused'}`}
          role="img"
          aria-label="Photosynthesis sunlight and chloroplast animation"
        >
          <g style={{transformOrigin: '54px 44px', animation: 'nimoPulseSoft 2.4s ease-in-out infinite'}}>
            <circle cx="54" cy="44" r="19" fill="#FFC800" />
            {[0, 45, 90, 135, 180, 225, 270, 315].map((deg) => (
              <line
                key={deg}
                x1="54"
                y1="44"
                x2={54 + Math.cos((deg * Math.PI) / 180) * 30}
                y2={44 + Math.sin((deg * Math.PI) / 180) * 30}
                stroke="#FF9600"
                strokeWidth="2.8"
                strokeLinecap="round"
              />
            ))}
          </g>
          <line
            x1="80"
            y1="56"
            x2="148"
            y2="82"
            stroke="#FFC800"
            strokeWidth="3"
            strokeDasharray="6 4"
            style={{animation: 'nimoDashFlow 1.4s linear infinite'}}
          />
          <g style={{transformOrigin: '198px 98px', animation: 'nimoSway 4s ease-in-out infinite'}}>
            <path
              d="M 134 114 C 144 62, 228 46, 266 76 C 244 128, 174 146, 134 114 Z"
              fill="#58CC02"
              stroke="#46A302"
              strokeWidth="3"
            />
            <path d="M 140 112 Q 198 92 256 78" fill="none" stroke="#E8FFD6" strokeWidth="2.5" />
          </g>
          <text x="56" y="128" fontSize="11" fontWeight="800" fill="#1899D6">
            6CO₂ + 6H₂O
          </text>
          <circle
            cx="286"
            cy="88"
            r="7"
            fill="#1CB0F6"
            style={{animation: 'nimoRiseWater 2.4s ease-out infinite'}}
          />
          <circle
            cx="306"
            cy="98"
            r="5"
            fill="#58CC02"
            style={{animation: 'nimoRiseWater 2.4s ease-out 0.9s infinite'}}
          />
          <text x="278" y="48" fontSize="11" fontWeight="800" fill="#46A302">
            Glucose + 6O₂
          </text>
        </svg>
      );

    case 'dna-helix':
      return (
        <svg
          viewBox="0 0 360 175"
          className={`w-full h-44 select-none ${playing ? '' : 'nimo-anim-paused'}`}
          role="img"
          aria-label="DNA double helix base pairing animation"
        >
          {[0, 1, 2, 3, 4, 5, 6].map((i) => {
            const x = 58 + i * 40;
            const phase = i * 0.9;
            const y1 = 88 + Math.sin(phase) * 34;
            const y2 = 88 - Math.sin(phase) * 34;
            const colors = ['#58CC02', '#1CB0F6', '#FF9600', '#CE82FF'];
            const labels = ['A–T', 'C–G', 'T–A', 'G–C'];
            return (
              <g
                key={i}
                style={{
                  transformOrigin: `${x}px 88px`,
                  animation: `nimoFloatY 2.4s ease-in-out ${i * 0.18}s infinite`,
                }}
              >
                <line x1={x} y1={y1} x2={x} y2={y2} stroke={colors[i % 4]} strokeWidth="4" strokeLinecap="round" />
                <circle cx={x} cy={y1} r="7" fill="#5E3FE0" />
                <circle cx={x} cy={y2} r="7" fill="#1CB0F6" />
                <text x={x} y="156" textAnchor="middle" fontSize="9.5" fontWeight="800" fill="#475569">
                  {labels[i % 4]}
                </text>
              </g>
            );
          })}
          <text x="180" y="22" textAnchor="middle" fontSize="11" fontWeight="800" fill="#5E3FE0">
            Chargaff’s Rule: A = T · C = G
          </text>
        </svg>
      );

    case 'density-displacement':
      return (
        <svg
          viewBox="0 0 360 175"
          className={`w-full h-44 select-none ${playing ? '' : 'nimo-anim-paused'}`}
          role="img"
          aria-label="Density and graduated cylinder water displacement animation"
        >
          {/* Graduated Cylinder */}
          <rect x="112" y="24" width="64" height="122" rx="6" fill="#F8FAFC" stroke="#475569" strokeWidth="3" />
          {/* Water level */}
          <g style={{animation: 'nimoLevelRise 3.2s ease-in-out infinite'}}>
            <rect x="115" y="92" width="58" height="51" rx="3" fill="#BAE6FD" opacity="0.9" />
            <line x1="115" y1="92" x2="173" y2="92" stroke="#0284C7" strokeWidth="2.5" />
          </g>
          {/* Cylinder ticks */}
          {[48, 68, 88, 108, 128].map((y, idx) => (
            <line key={idx} x1="115" y1={y} x2="127" y2={y} stroke="#64748B" strokeWidth="1.8" />
          ))}
          {/* Metal weight descending into water */}
          <g style={{animation: 'nimoPlunge 3.2s ease-in-out infinite'}}>
            <rect x="132" y="56" width="24" height="26" rx="4" fill="#F59E0B" stroke="#B45309" strokeWidth="2" />
            <text x="144" y="73" textAnchor="middle" fontSize="9.5" fontWeight="800" fill="#FFFFFF">
              m
            </text>
          </g>
          {/* Formula & readout */}
          <text x="262" y="64" textAnchor="middle" fontSize="12" fontWeight="800" fill="#0284C7">
            V = V₂ − V₁
          </text>
          <text x="262" y="90" textAnchor="middle" fontSize="14" fontWeight="800" fill="#1E293B">
            d = m / V
          </text>
          <text x="262" y="116" textAnchor="middle" fontSize="10" fontWeight="700" fill="#64748B">
            1 mL = 1 cm³
          </text>
        </svg>
      );

    case 'chemical-conservation':
      return (
        <svg
          viewBox="0 0 360 175"
          className={`w-full h-44 select-none ${playing ? '' : 'nimo-anim-paused'}`}
          role="img"
          aria-label="Conservation of mass balance scale animation"
        >
          {/* Fulcrum & balance beam */}
          <polygon points="180,104 164,142 196,142" fill="#64748B" />
          <line x1="72" y1="104" x2="288" y2="104" stroke="#334155" strokeWidth="5" strokeLinecap="round" />
          {/* Left pan: 2H2 + O2 */}
          <rect x="44" y="106" width="76" height="8" rx="4" fill="#475569" />
          <g style={{animation: 'nimoFloatY 2.8s ease-in-out infinite'}}>
            <circle cx="64" cy="82" r="9" fill="#0EA5E9" />
            <circle cx="78" cy="82" r="9" fill="#0EA5E9" />
            <circle cx="64" cy="60" r="9" fill="#0EA5E9" />
            <circle cx="78" cy="60" r="9" fill="#0EA5E9" />
            <circle cx="102" cy="72" r="11" fill="#EF4444" />
            <circle cx="102" cy="92" r="11" fill="#EF4444" />
          </g>
          <text x="82" y="132" textAnchor="middle" fontSize="10.5" fontWeight="800" fill="#0369A1">
            2H₂ + O₂
          </text>
          {/* Right pan: 2H2O */}
          <rect x="240" y="106" width="76" height="8" rx="4" fill="#475569" />
          <g style={{animation: 'nimoFloatY 2.8s ease-in-out 0.3s infinite'}}>
            <circle cx="264" cy="74" r="11" fill="#EF4444" />
            <circle cx="251" cy="84" r="8" fill="#0EA5E9" />
            <circle cx="277" cy="84" r="8" fill="#0EA5E9" />
            <circle cx="298" cy="74" r="11" fill="#EF4444" />
            <circle cx="285" cy="84" r="8" fill="#0EA5E9" />
            <circle cx="311" cy="84" r="8" fill="#0EA5E9" />
          </g>
          <text x="278" y="132" textAnchor="middle" fontSize="10.5" fontWeight="800" fill="#15803D">
            2H₂O
          </text>
          <text x="180" y="34" textAnchor="middle" fontSize="11.5" fontWeight="800" fill="#EA580C">
            Mass(Reactants) = Mass(Products)
          </text>
          <text x="180" y="162" textAnchor="middle" fontSize="10" fontWeight="700" fill="#64748B">
            4 H + 2 O atoms on both sides
          </text>
        </svg>
      );

    case 'atom-chemistry':
      return (
        <svg
          viewBox="0 0 360 175"
          className={`w-full h-44 select-none ${playing ? '' : 'nimo-anim-paused'}`}
          role="img"
          aria-label="Bohr atomic model and electron shells animation"
        >
          <g style={{transformOrigin: '150px 88px', animation: 'nimoOrbitSlow 7s linear infinite'}}>
            <ellipse cx="150" cy="88" rx="64" ry="26" fill="none" stroke="#1CB0F6" strokeWidth="2.5" />
            <circle cx="214" cy="88" r="5" fill="#1CB0F6" />
            <circle cx="86" cy="88" r="5" fill="#1CB0F6" />
          </g>
          <g style={{transformOrigin: '150px 88px', animation: 'nimoOrbitReverse 5.5s linear infinite'}}>
            <ellipse
              cx="150"
              cy="88"
              rx="64"
              ry="26"
              fill="none"
              stroke="#CE82FF"
              strokeWidth="2.5"
              transform="rotate(60 150 88)"
            />
            <circle cx="150" cy="40" r="5" fill="#CE82FF" />
          </g>
          <g style={{transformOrigin: '150px 88px', animation: 'nimoOrbitSlow 8.5s linear infinite'}}>
            <ellipse
              cx="150"
              cy="88"
              rx="64"
              ry="26"
              fill="none"
              stroke="#58CC02"
              strokeWidth="2.5"
              transform="rotate(-60 150 88)"
            />
            <circle cx="150" cy="136" r="5" fill="#58CC02" />
          </g>
          <circle cx="146" cy="84" r="7" fill="#FF4B4B" />
          <circle cx="155" cy="86" r="7" fill="#FF9600" />
          <circle cx="149" cy="94" r="7" fill="#FF4B4B" />
          <circle cx="142" cy="92" r="6" fill="#94A3B8" />
          <text x="276" y="66" textAnchor="middle" fontSize="11.5" fontWeight="800" fill="#5E3FE0">
            A = Z + N
          </text>
          <text x="276" y="88" textAnchor="middle" fontSize="11" fontWeight="800" fill="#0284C7">
            Max e⁻ = 2n²
          </text>
          <text x="276" y="108" textAnchor="middle" fontSize="9.5" fontWeight="700" fill="#64748B">
            K=2 · L=8 · M=18
          </text>
        </svg>
      );

    case 'periodic-trends':
      return (
        <svg
          viewBox="0 0 360 175"
          className={`w-full h-44 select-none ${playing ? '' : 'nimo-anim-paused'}`}
          role="img"
          aria-label="Periodic table atomic radius and electronegativity trends animation"
        >
          {/* Period 2 shrinking atoms left to right */}
          {[
            {x: 68, r: 22, lbl: 'Li'},
            {x: 136, r: 18, lbl: 'Be'},
            {x: 204, r: 14, lbl: 'C'},
            {x: 272, r: 10, lbl: 'F'},
          ].map((atom, idx) => (
            <g
              key={atom.lbl}
              style={{
                transformOrigin: `${atom.x}px 52px`,
                animation: `nimoPulseSoft 2.6s ease-in-out ${idx * 0.25}s infinite`,
              }}
            >
              <circle cx={atom.x} cy="52" r={atom.r} fill="#DBEAFE" stroke="#2563EB" strokeWidth="2.5" />
              <text x={atom.x} y="56" textAnchor="middle" fontSize="10" fontWeight="800" fill="#1E3A8A">
                {atom.lbl}
              </text>
            </g>
          ))}
          {/* Group 1 growing atoms top to bottom */}
          {[
            {y: 96, r: 24, lbl: 'Na'},
            {y: 144, r: 28, lbl: 'K'},
          ].map((atom, idx) => (
            <g
              key={atom.lbl}
              style={{
                transformOrigin: `68px ${atom.y}px`,
                animation: `nimoPulseSoft 2.6s ease-in-out ${0.4 + idx * 0.3}s infinite`,
              }}
            >
              <circle cx="68" cy={atom.y} r={atom.r * 0.72} fill="#FEF3C7" stroke="#D97706" strokeWidth="2.5" />
              <text x="68" y={atom.y + 4} textAnchor="middle" fontSize="10" fontWeight="800" fill="#92400E">
                {atom.lbl}
              </text>
            </g>
          ))}
          {/* Trend arrows */}
          <line x1="120" y1="98" x2="292" y2="98" stroke="#58CC02" strokeWidth="3.5" />
          <polygon points="292,92 304,98 292,104" fill="#58CC02" />
          <text x="208" y="90" textAnchor="middle" fontSize="10" fontWeight="800" fill="#15803D">
            IE & EN ↑ Across · Radius ↓
          </text>
          <text x="212" y="132" textAnchor="middle" fontSize="10" fontWeight="700" fill="#EA580C">
            Down Group: More Shells → Radius ↑
          </text>
          <text x="212" y="152" textAnchor="middle" fontSize="9.5" fontWeight="800" fill="#7C3AED">
            Exceptions: Be &gt; B · N &gt; O · EA(Cl &gt; F)
          </text>
        </svg>
      );

    case 'ionic-transfer':
      return (
        <svg
          viewBox="0 0 360 175"
          className={`w-full h-44 select-none ${playing ? '' : 'nimo-anim-paused'}`}
          role="img"
          aria-label="Ionic bonding electron transfer from Na to Cl animation"
        >
          {/* Na atom */}
          <circle cx="104" cy="88" r="34" fill="#EDE9FE" stroke="#7C3AED" strokeWidth="2.5" />
          <circle cx="104" cy="88" r="16" fill="#7C3AED" />
          <text x="104" y="92" textAnchor="middle" fontSize="11" fontWeight="800" fill="#FFFFFF">
            Na⁺
          </text>
          {/* Cl atom */}
          <circle cx="246" cy="88" r="38" fill="#DCFCE7" stroke="#16A34A" strokeWidth="2.5" />
          <circle cx="246" cy="88" r="16" fill="#16A34A" />
          <text x="246" y="92" textAnchor="middle" fontSize="11" fontWeight="800" fill="#FFFFFF">
            Cl⁻
          </text>
          {/* Cl outer valence electrons (7 static) */}
          {[0, 50, 100, 150, 210, 260, 310].map((deg) => (
            <circle
              key={deg}
              cx={246 + Math.cos((deg * Math.PI) / 180) * 38}
              cy={88 + Math.sin((deg * Math.PI) / 180) * 38}
              r="4"
              fill="#15803D"
            />
          ))}
          {/* Transferred electron */}
          <circle
            cx="138"
            cy="88"
            r="6"
            fill="#F59E0B"
            stroke="#FFFFFF"
            strokeWidth="1.5"
            style={{animation: 'nimoIonicHop 3.2s ease-in-out infinite'}}
          />
          <text x="180" y="28" textAnchor="middle" fontSize="11" fontWeight="800" fill="#7C3AED">
            Electron Transfer: Metal → Nonmetal
          </text>
          <text x="180" y="154" textAnchor="middle" fontSize="10.5" fontWeight="800" fill="#15803D">
            Na (2,8,1) + Cl (2,8,7) → Na⁺Cl⁻ (Crystal)
          </text>
        </svg>
      );

    case 'covalent-sharing':
      return (
        <svg
          viewBox="0 0 360 175"
          className={`w-full h-44 select-none ${playing ? '' : 'nimo-anim-paused'}`}
          role="img"
          aria-label="Covalent electron sharing in bent water molecule animation"
        >
          {/* Bent H2O geometry */}
          <g style={{transformOrigin: '180px 84px', animation: 'nimoPulseSoft 3s ease-in-out infinite'}}>
            {/* Oxygen center */}
            <circle cx="180" cy="64" r="32" fill="#FEE2E2" stroke="#EF4444" strokeWidth="3" />
            <text x="180" y="69" textAnchor="middle" fontSize="12" fontWeight="800" fill="#B91C1C">
              O (δ⁻)
            </text>
            {/* Hydrogens at ~104.5° */}
            <circle cx="132" cy="110" r="22" fill="#DBEAFE" stroke="#2563EB" strokeWidth="2.5" />
            <text x="132" y="115" textAnchor="middle" fontSize="11" fontWeight="800" fill="#1D4ED8">
              H (δ⁺)
            </text>
            <circle cx="228" cy="110" r="22" fill="#DBEAFE" stroke="#2563EB" strokeWidth="2.5" />
            <text x="228" y="115" textAnchor="middle" fontSize="11" fontWeight="800" fill="#1D4ED8">
              H (δ⁺)
            </text>
            {/* Shared electron pairs in overlap regions */}
            <circle cx="152" cy="86" r="4" fill="#0F172A" />
            <circle cx="158" cy="92" r="4" fill="#0F172A" />
            <circle cx="208" cy="86" r="4" fill="#0F172A" />
            <circle cx="202" cy="92" r="4" fill="#0F172A" />
            {/* Lone pairs on top of Oxygen */}
            <circle cx="172" cy="26" r="3.5" fill="#7C3AED" />
            <circle cx="188" cy="26" r="3.5" fill="#7C3AED" />
          </g>
          <text x="180" y="156" textAnchor="middle" fontSize="10.5" fontWeight="800" fill="#1D4ED8">
            Shared Pairs · Lone Pairs Bend H₂O (104.5°) → Polar
          </text>
        </svg>
      );

    case 'metallic-electron-sea':
      return (
        <svg
          viewBox="0 0 360 175"
          className={`w-full h-44 select-none ${playing ? '' : 'nimo-anim-paused'}`}
          role="img"
          aria-label="Metallic bonding delocalized electron sea animation"
        >
          <rect x="44" y="28" width="272" height="108" rx="16" fill="#FEF3C7" stroke="#D97706" strokeWidth="2.5" />
          {/* Metal cation lattice */}
          {[96, 152, 208, 264].map((x) =>
            [60, 106].map((y) => (
              <g key={`${x}-${y}`}>
                <circle cx={x} cy={y} r="14" fill="#F59E0B" stroke="#B45309" strokeWidth="2" />
                <text x={x} y={y + 4} textAnchor="middle" fontSize="10" fontWeight="800" fill="#FFFFFF">
                  M⁺
                </text>
              </g>
            )),
          )}
          {/* Delocalized sea electrons drifting */}
          {[
            {cx: 72, cy: 82, d: '0s'},
            {cx: 124, cy: 44, d: '0.4s'},
            {cx: 178, cy: 84, d: '0.8s'},
            {cx: 236, cy: 122, d: '1.2s'},
            {cx: 124, cy: 120, d: '1.6s'},
          ].map((e, i) => (
            <circle
              key={i}
              cx={e.cx}
              cy={e.cy}
              r="4.5"
              fill="#0284C7"
              style={{animation: `nimoOsmosisRight 2.4s ease-in-out ${e.d} infinite`}}
            />
          ))}
          <text x="180" y="158" textAnchor="middle" fontSize="10.5" fontWeight="800" fill="#B45309">
            Positive Cations in a Sea of Mobile Electrons (e⁻)
          </text>
        </svg>
      );

    case 'acid-base-ph':
      return (
        <svg
          viewBox="0 0 360 175"
          className={`w-full h-44 select-none ${playing ? '' : 'nimo-anim-paused'}`}
          role="img"
          aria-label="pH scale from 0 acid to 14 base animation"
        >
          <defs>
            <linearGradient id="nimoPhScaleGrad" x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="#EF4444" />
              <stop offset="30%" stopColor="#F59E0B" />
              <stop offset="50%" stopColor="#22C55E" />
              <stop offset="75%" stopColor="#0EA5E9" />
              <stop offset="100%" stopColor="#7C3AED" />
            </linearGradient>
          </defs>
          <rect x="36" y="72" width="288" height="24" rx="12" fill="url(#nimoPhScaleGrad)" />
          {/* Number markers */}
          {[
            {x: 42, lbl: '0', tag: 'Strong Acid'},
            {x: 180, lbl: '7', tag: 'Neutral H₂O'},
            {x: 318, lbl: '14', tag: 'Strong Base'},
          ].map((m) => (
            <g key={m.lbl}>
              <line x1={m.x} y1="68" x2={m.x} y2="102" stroke="#1E293B" strokeWidth="2.5" />
              <text x={m.x} y="118" textAnchor="middle" fontSize="11" fontWeight="800" fill="#1E293B">
                pH {m.lbl}
              </text>
              <text x={m.x} y="134" textAnchor="middle" fontSize="9.5" fontWeight="700" fill="#475569">
                {m.tag}
              </text>
            </g>
          ))}
          {/* Indicator drop */}
          <g style={{animation: 'nimoFloatY 2.4s ease-in-out infinite'}}>
            <polygon points="180,64 172,48 188,48" fill="#15803D" />
            <text x="180" y="38" textAnchor="middle" fontSize="10.5" fontWeight="800" fill="#15803D">
              pH = −log₁₀[H⁺] · pH + pOH = 14
            </text>
          </g>
          <text x="180" y="160" textAnchor="middle" fontSize="10" fontWeight="700" fill="#7C3AED">
            Acid donates H⁺ (Blue Litmus → Red) · Base accepts H⁺ (Red → Blue)
          </text>
        </svg>
      );

    case 'projectile-motion':
      return (
        <svg
          viewBox="0 0 360 175"
          className={`w-full h-44 select-none ${playing ? '' : 'nimo-anim-paused'}`}
          role="img"
          aria-label="Projectile parabola animation"
        >
          <line x1="24" y1="145" x2="336" y2="145" stroke="#58CC02" strokeWidth="4" strokeLinecap="round" />
          <path
            d="M 42 143 Q 180 18 318 143"
            fill="none"
            stroke="#1CB0F6"
            strokeWidth="3.5"
            strokeDasharray="8 6"
            style={{animation: 'nimoDashFlow 1.6s linear infinite'}}
          />
          <g>
            <circle r="11" fill="#FF9600" stroke="#FFFFFF" strokeWidth="2.5">
              {playing && (
                <animateMotion dur="2.6s" repeatCount="indefinite" path="M 42 143 Q 180 18 318 143" />
              )}
            </circle>
          </g>
          <circle cx="180" cy="80" r="4" fill="#CE82FF" />
          <text x="180" y="34" textAnchor="middle" fontSize="11" fontWeight="800" fill="#5E3FE0">
            v_y = 0 at Peak
          </text>
          <text x="68" y="164" fontSize="10.5" fontWeight="700" fill="#1899D6">
            θ = 45° Max Range
          </text>
          <text x="275" y="164" fontSize="10.5" fontWeight="700" fill="#46A302">
            v_x = constant
          </text>
        </svg>
      );

    case 'circuit-ohms':
      return (
        <svg
          viewBox="0 0 360 175"
          className={`w-full h-44 select-none ${playing ? '' : 'nimo-anim-paused'}`}
          role="img"
          aria-label="Ohm's law electric circuit animation"
        >
          <rect
            x="54"
            y="36"
            width="252"
            height="102"
            rx="16"
            fill="none"
            stroke="#1899D6"
            strokeWidth="5"
          />
          <rect
            x="54"
            y="36"
            width="252"
            height="102"
            rx="16"
            fill="none"
            stroke="#FFC800"
            strokeWidth="4"
            strokeDasharray="10 22"
            strokeLinecap="round"
            style={{animation: 'nimoDashFlow 1.1s linear infinite'}}
          />
          <rect x="38" y="64" width="32" height="46" rx="8" fill="#FFC800" stroke="#CC7700" strokeWidth="2.5" />
          <text x="54" y="92" textAnchor="middle" fontSize="11" fontWeight="800" fill="#3C3C3C">
            12V
          </text>
          <rect x="148" y="20" width="66" height="32" rx="10" fill="#FF9600" stroke="#FFFFFF" strokeWidth="2.5" />
          <text x="181" y="40" textAnchor="middle" fontSize="12" fontWeight="800" fill="#FFFFFF">
            R = 4Ω
          </text>
          <g style={{transformOrigin: '306px 86px', animation: 'nimoPulseSoft 1.8s ease-in-out infinite'}}>
            <circle cx="306" cy="86" r="19" fill="#FFF3C4" stroke="#FFC800" strokeWidth="3" />
            <text x="306" y="91" textAnchor="middle" fontSize="11" fontWeight="800" fill="#CC7700">
              3A
            </text>
          </g>
          <text x="180" y="160" textAnchor="middle" fontSize="11" fontWeight="800" fill="#5E3FE0">
            I = V ÷ R = 12V ÷ 4Ω = 3A
          </text>
        </svg>
      );

    case 'trig-wave':
      return (
        <svg
          viewBox="0 0 360 175"
          className={`w-full h-44 select-none ${playing ? '' : 'nimo-anim-paused'}`}
          role="img"
          aria-label="Unit circle generating sine wave"
        >
          <circle cx="78" cy="88" r="46" fill="#E8F7FF" stroke="#1CB0F6" strokeWidth="3" />
          <line x1="28" y1="88" x2="342" y2="88" stroke="#94A3B8" strokeWidth="1.5" />
          <line x1="78" y1="30" x2="78" y2="146" stroke="#94A3B8" strokeWidth="1.5" />
          <g style={{transformOrigin: '78px 88px', animation: 'nimoOrbitSlow 4s linear infinite'}}>
            <line x1="78" y1="88" x2="124" y2="88" stroke="#5E3FE0" strokeWidth="3" />
            <circle cx="124" cy="88" r="5" fill="#FF9600" />
          </g>
          <path
            d="M 142 88 Q 167 34 192 88 T 242 88 T 292 88 T 342 88"
            fill="none"
            stroke="#58CC02"
            strokeWidth="3.5"
            strokeDasharray="24 6"
            style={{animation: 'nimoDashFlow 1.8s linear infinite'}}
          />
          <text x="240" y="34" textAnchor="middle" fontSize="11" fontWeight="800" fill="#5E3FE0">
            y = A sin(Bx) · sin²θ + cos²θ = 1
          </text>
        </svg>
      );

    case 'calculus-graph':
      return (
        <svg
          viewBox="0 0 360 175"
          className={`w-full h-44 select-none ${playing ? '' : 'nimo-anim-paused'}`}
          role="img"
          aria-label="Parabola derivative tangent slope and integral area animation"
        >
          <line x1="36" y1="142" x2="328" y2="142" stroke="#94A3B8" strokeWidth="2" />
          <line x1="56" y1="20" x2="56" y2="152" stroke="#94A3B8" strokeWidth="2" />
          {/* Integral shaded area under curve */}
          <path
            d="M 76 142 L 76 116 Q 178 20 282 116 L 282 142 Z"
            fill="#58CC02"
            opacity="0.16"
          />
          <path d="M 76 116 Q 178 20 282 116" fill="none" stroke="#5E3FE0" strokeWidth="4" />
          <g style={{transformOrigin: '178px 68px', animation: 'nimoSway 3s ease-in-out infinite'}}>
            <line x1="122" y1="68" x2="234" y2="68" stroke="#FF9600" strokeWidth="3.5" strokeLinecap="round" />
            <circle cx="178" cy="68" r="6" fill="#58CC02" stroke="#FFFFFF" strokeWidth="2" />
          </g>
          <text x="178" y="34" textAnchor="middle" fontSize="11" fontWeight="800" fill="#FF9600">
            Peak: f′(x) = 0
          </text>
          <text x="178" y="162" textAnchor="middle" fontSize="10.5" fontWeight="800" fill="#46A302">
            Slope = Derivative f′(x) · Area = Integral ∫f(x)dx
          </text>
        </svg>
      );

    case 'supply-demand':
      return (
        <svg
          viewBox="0 0 360 175"
          className={`w-full h-44 select-none ${playing ? '' : 'nimo-anim-paused'}`}
          role="img"
          aria-label="Supply and demand equilibrium intersection animation"
        >
          <line x1="56" y1="22" x2="56" y2="144" stroke="#94A3B8" strokeWidth="2.5" />
          <line x1="56" y1="144" x2="314" y2="144" stroke="#94A3B8" strokeWidth="2.5" />
          <text x="42" y="30" fontSize="11" fontWeight="800" fill="#64748B">
            P
          </text>
          <text x="318" y="148" fontSize="11" fontWeight="800" fill="#64748B">
            Q
          </text>
          <line x1="88" y1="36" x2="284" y2="128" stroke="#1CB0F6" strokeWidth="4" strokeLinecap="round" />
          <text x="278" y="114" fontSize="11" fontWeight="800" fill="#1899D6">
            Demand
          </text>
          <line x1="88" y1="128" x2="284" y2="36" stroke="#FF9600" strokeWidth="4" strokeLinecap="round" />
          <text x="278" y="48" fontSize="11" fontWeight="800" fill="#EA580C">
            Supply
          </text>
          <g style={{transformOrigin: '186px 82px', animation: 'nimoPulseSoft 2s ease-in-out infinite'}}>
            <circle cx="186" cy="82" r="14" fill="#58CC02" opacity="0.25" />
            <circle cx="186" cy="82" r="7" fill="#58CC02" stroke="#FFFFFF" strokeWidth="2" />
          </g>
          <text x="186" y="162" textAnchor="middle" fontSize="10.5" fontWeight="800" fill="#46A302">
            Equilibrium: Qd = Qs
          </text>
        </svg>
      );

    case 'plate-tectonics':
      return (
        <svg
          viewBox="0 0 360 175"
          className={`w-full h-44 select-none ${playing ? '' : 'nimo-anim-paused'}`}
          role="img"
          aria-label="Divergent tectonic plates forming East African Rift animation"
        >
          {/* Rising magma mantle plume */}
          <path d="M 142 152 Q 180 72 218 152 Z" fill="#F97316" opacity="0.88" />
          <path
            d="M 164 148 Q 180 96 196 148 Z"
            fill="#FACC15"
            style={{transformOrigin: '180px 140px', animation: 'nimoPulseSoft 2.4s ease-in-out infinite'}}
          />
          {/* Left diverging crust plate */}
          <g style={{animation: 'nimoPlateApartLeft 3.4s ease-in-out infinite'}}>
            <polygon points="36,52 162,52 146,88 36,88" fill="#84CC16" stroke="#4D7C0F" strokeWidth="2.5" />
            <line x1="126" y1="68" x2="72" y2="68" stroke="#1E293B" strokeWidth="3" />
            <polygon points="72,63 60,68 72,73" fill="#1E293B" />
          </g>
          {/* Right diverging crust plate */}
          <g style={{animation: 'nimoPlateApartRight 3.4s ease-in-out infinite'}}>
            <polygon points="198,52 324,52 324,88 214,88" fill="#84CC16" stroke="#4D7C0F" strokeWidth="2.5" />
            <line x1="234" y1="68" x2="288" y2="68" stroke="#1E293B" strokeWidth="3" />
            <polygon points="288,63 300,68 288,73" fill="#1E293B" />
          </g>
          <text x="180" y="34" textAnchor="middle" fontSize="11" fontWeight="800" fill="#EA580C">
            Divergent Plates → Rift Valley
          </text>
          <text x="180" y="164" textAnchor="middle" fontSize="10" fontWeight="700" fill="#64748B">
            Mantle Convection Drives Continental Drift
          </text>
        </svg>
      );

    case 'water-cycle':
      return (
        <svg
          viewBox="0 0 360 175"
          className={`w-full h-44 select-none ${playing ? '' : 'nimo-anim-paused'}`}
          role="img"
          aria-label="Water cycle evaporation condensation precipitation animation"
        >
          <circle cx="58" cy="40" r="16" fill="#FFC800" />
          <path d="M 24 138 Q 180 124 336 138 L 336 164 L 24 164 Z" fill="#1CB0F6" opacity="0.85" />
          <g style={{transformOrigin: '240px 46px', animation: 'nimoFloatY 3.2s ease-in-out infinite'}}>
            <circle cx="220" cy="48" r="18" fill="#E2E8F0" />
            <circle cx="244" cy="42" r="22" fill="#F8FAFC" />
            <circle cx="268" cy="50" r="17" fill="#E2E8F0" />
          </g>
          {[96, 118, 140].map((x, idx) => (
            <path
              key={x}
              d={`M ${x} 122 Q ${x + 6} 102 ${x} 86`}
              fill="none"
              stroke="#38BDF8"
              strokeWidth="3"
              strokeLinecap="round"
              style={{animation: `nimoRiseWater 2.1s ease-out ${idx * 0.45}s infinite`}}
            />
          ))}
          {[220, 244, 266].map((x, idx) => (
            <line
              key={x}
              x1={x}
              y1="72"
              x2={x - 4}
              y2="86"
              stroke="#0284C7"
              strokeWidth="3"
              strokeLinecap="round"
              style={{animation: `nimoDropFall 1.6s linear ${idx * 0.35}s infinite`}}
            />
          ))}
          <text x="118" y="76" textAnchor="middle" fontSize="10" fontWeight="800" fill="#0284C7">
            Evaporation
          </text>
          <text x="245" y="18" textAnchor="middle" fontSize="10" fontWeight="800" fill="#475569">
            Condensation → Rain
          </text>
        </svg>
      );

    case 'orographic-rainfall':
      return (
        <svg
          viewBox="0 0 360 175"
          className={`w-full h-40 select-none ${playing ? '' : 'nimo-anim-paused'}`}
          role="img"
          aria-label="Orographic rainfall on windward mountain slope and dry leeward rain shadow"
        >
          {/* Mountain silhouette */}
          <polygon points="96,144 182,56 268,144" fill="#64748B" />
          <polygon points="182,56 268,144 202,144" fill="#94A3B8" opacity="0.55" />
          <polygon points="164,74 182,56 200,74 191,78 182,70 173,78" fill="#F8FAFC" />
          {/* Moist sea base */}
          <rect x="20" y="140" width="320" height="20" rx="6" fill="#E2E8F0" />
          <rect x="20" y="138" width="90" height="22" rx="6" fill="#38BDF8" opacity="0.75" />
          {/* Windward cloud + rain */}
          <g style={{transformOrigin: '132px 44px', animation: 'nimoFloatY 3.2s ease-in-out infinite'}}>
            <circle cx="114" cy="48" r="16" fill="#CBD5E1" />
            <circle cx="136" cy="42" r="20" fill="#94A3B8" />
            <circle cx="156" cy="50" r="14" fill="#CBD5E1" />
          </g>
          {[116, 132, 148].map((x, idx) => (
            <line
              key={x}
              x1={x}
              y1="68"
              x2={x - 4}
              y2="82"
              stroke="#0284C7"
              strokeWidth="3"
              strokeLinecap="round"
              style={{animation: `nimoDropFall 1.3s linear ${idx * 0.35}s infinite`}}
            />
          ))}
          {/* Rising moist air arrows */}
          {[0, 0.9, 1.8].map((delay, i) => (
            <circle
              key={i}
              cx="56"
              cy="126"
              r="5"
              fill="#0EA5E9"
              style={{animation: `nimoClimbSlope 2.7s ease-in-out ${delay}s infinite`}}
            />
          ))}
          {/* Descending dry air arrows */}
          {[0.4, 1.5].map((delay, i) => (
            <circle
              key={i}
              cx="202"
              cy="64"
              r="5"
              fill="#F97316"
              style={{animation: `nimoWarmDescend 2.7s ease-in-out ${delay}s infinite`}}
            />
          ))}
          <text x="72" y="128" textAnchor="middle" fontSize="9.5" fontWeight="800" fill="#0369A1">
            Moist air ↑
          </text>
          <text x="86" y="168" textAnchor="middle" fontSize="10" fontWeight="800" fill="#0284C7">
            Windward (Wet)
          </text>
          <text x="276" y="168" textAnchor="middle" fontSize="10" fontWeight="800" fill="#EA580C">
            Leeward (Rain Shadow)
          </text>
        </svg>
      );

    case 'itcz-seasons':
      return (
        <svg
          viewBox="0 0 360 175"
          className={`w-full h-40 select-none ${playing ? '' : 'nimo-anim-paused'}`}
          role="img"
          aria-label="Earth 23.5 degree axial tilt and ITCZ rain belt shifting with seasons"
        >
          {/* Sun rays on left */}
          <circle cx="48" cy="86" r="22" fill="#FFC800" />
          {[56, 76, 96, 116].map((y) => (
            <line
              key={y}
              x1="78"
              y1={y}
              x2="132"
              y2={y}
              stroke="#FF9600"
              strokeWidth="2.4"
              strokeDasharray="6 5"
              style={{animation: 'nimoDashFlow 1.6s linear infinite'}}
            />
          ))}
          {/* Globe */}
          <circle cx="204" cy="86" r="52" fill="#DBEAFE" stroke="#1CB0F6" strokeWidth="3" />
          {/* Tilted axis (23.5 deg) */}
          <line x1="184" y1="22" x2="224" y2="150" stroke="#475569" strokeWidth="2.5" strokeDasharray="5 4" />
          {/* Equator & tropics */}
          <line x1="152" y1="86" x2="256" y2="86" stroke="#64748B" strokeWidth="1.4" strokeDasharray="3 3" />
          <text x="270" y="64" fontSize="9.5" fontWeight="700" fill="#EA580C">
            23½°N (Kiremt)
          </text>
          <text x="270" y="89" fontSize="9.5" fontWeight="700" fill="#475569">
            0° (Belg/Meher)
          </text>
          <text x="270" y="114" fontSize="9.5" fontWeight="700" fill="#0284C7">
            23½°S (Bega)
          </text>
          {/* Animated ITCZ rain belt */}
          <g style={{animation: 'nimoItczBand 5.6s ease-in-out infinite'}}>
            <rect x="155" y="79" width="98" height="14" rx="7" fill="#58CC02" opacity="0.72" />
            <text x="204" y="89" textAnchor="middle" fontSize="9" fontWeight="800" fill="#FFFFFF">
              ITCZ Rain Belt
            </text>
          </g>
          <text x="204" y="164" textAnchor="middle" fontSize="10" fontWeight="800" fill="#475569">
            23.5° Axial Tilt Shifts Sun & Rainfall All Year
          </text>
        </svg>
      );

    case 'population-pyramid':
      return (
        <svg
          viewBox="0 0 360 175"
          className={`w-full h-40 select-none ${playing ? '' : 'nimo-anim-paused'}`}
          role="img"
          aria-label="Ethiopia broad-base population pyramid compared to Sweden rectangular pyramid"
        >
          {/* Left: Ethiopia triangle */}
          <text x="98" y="24" textAnchor="middle" fontSize="10.5" fontWeight="800" fill="#7C3AED">
            Ethiopia (Expansive)
          </text>
          {[
            {y: 38, w: 12, c: '#C4B5FD'},
            {y: 54, w: 22, c: '#A78BFA'},
            {y: 70, w: 34, c: '#8B5CF6'},
            {y: 86, w: 46, c: '#7C3AED'},
            {y: 102, w: 58, c: '#6D28D9'},
            {y: 118, w: 70, c: '#5B21B6'},
          ].map((row, idx) => (
            <g
              key={idx}
              style={{
                transformOrigin: `98px ${row.y + 6}px`,
                animation: `nimoBarPulse 2.8s ease-in-out ${idx * 0.14}s infinite`,
              }}
            >
              <rect x={98 - row.w} y={row.y} width={row.w - 1} height="11" rx="2.5" fill={row.c} />
              <rect x="99" y={row.y} width={row.w - 1} height="11" rx="2.5" fill="#38BDF8" opacity="0.85" />
            </g>
          ))}
          <text x="98" y="148" textAnchor="middle" fontSize="9.5" fontWeight="700" fill="#64748B">
            Wide base = High birth rate
          </text>

          {/* Right: Sweden rectangle */}
          <text x="264" y="24" textAnchor="middle" fontSize="10.5" fontWeight="800" fill="#0F766E">
            Sweden (Stationary)
          </text>
          {[
            {y: 38, w: 26},
            {y: 54, w: 36},
            {y: 70, w: 40},
            {y: 86, w: 42},
            {y: 102, w: 40},
            {y: 118, w: 38},
          ].map((row, idx) => (
            <g
              key={idx}
              style={{
                transformOrigin: `264px ${row.y + 6}px`,
                animation: `nimoBarPulse 3.2s ease-in-out ${idx * 0.16}s infinite`,
              }}
            >
              <rect x={264 - row.w} y={row.y} width={row.w - 1} height="11" rx="2.5" fill="#14B8A6" />
              <rect x="265" y={row.y} width={row.w - 1} height="11" rx="2.5" fill="#0EA5E9" opacity="0.75" />
            </g>
          ))}
          <text x="264" y="148" textAnchor="middle" fontSize="9.5" fontWeight="700" fill="#64748B">
            Even bars = Low, stable growth
          </text>
          <text x="180" y="166" textAnchor="middle" fontSize="9.5" fontWeight="800" fill="#475569">
            Top: 65+ · Middle: 15–64 · Bottom: 0–14
          </text>
        </svg>
      );

    case 'compass-bearing':
      return (
        <svg
          viewBox="0 0 360 175"
          className={`w-full h-40 select-none ${playing ? '' : 'nimo-anim-paused'}`}
          role="img"
          aria-label="Compass rose showing cardinal points and clockwise degree bearings"
        >
          <circle cx="132" cy="88" r="56" fill="#F0FDF4" stroke="#58CC02" strokeWidth="3" />
          <circle cx="132" cy="88" r="44" fill="none" stroke="#CBD5E1" strokeWidth="1.5" strokeDasharray="3 3" />
          {/* Crosshairs */}
          <line x1="132" y1="30" x2="132" y2="146" stroke="#94A3B8" strokeWidth="1.6" />
          <line x1="74" y1="88" x2="190" y2="88" stroke="#94A3B8" strokeWidth="1.6" />
          <line x1="92" y1="48" x2="172" y2="128" stroke="#CBD5E1" strokeWidth="1.4" />
          <line x1="172" y1="48" x2="92" y2="128" stroke="#CBD5E1" strokeWidth="1.4" />
          {/* Rotating bearing pointer */}
          <g style={{transformOrigin: '132px 88px', animation: 'nimoSwingNeedle 6.4s ease-in-out infinite'}}>
            <polygon points="132,38 139,88 125,88" fill="#FF4B4B" />
            <polygon points="132,126 138,88 126,88" fill="#64748B" />
            <circle cx="132" cy="88" r="6" fill="#1E293B" />
          </g>
          <text x="132" y="23" textAnchor="middle" fontSize="11" fontWeight="800" fill="#15803D">
            N (0°)
          </text>
          <text x="206" y="92" fontSize="10.5" fontWeight="800" fill="#334155">
            E (90°)
          </text>
          <text x="132" y="162" textAnchor="middle" fontSize="10.5" fontWeight="800" fill="#334155">
            S (180°)
          </text>
          <text x="58" y="92" textAnchor="end" fontSize="10.5" fontWeight="800" fill="#334155">
            W (270°)
          </text>
          {/* Key bearing legend */}
          <text x="282" y="64" textAnchor="middle" fontSize="11" fontWeight="800" fill="#15803D">
            Measure Clockwise
          </text>
          <text x="282" y="84" textAnchor="middle" fontSize="10.5" fontWeight="700" fill="#475569">
            NE = 45° · SE = 135°
          </text>
          <text x="282" y="102" textAnchor="middle" fontSize="10.5" fontWeight="700" fill="#475569">
            SW = 225° · NW = 315°
          </text>
        </svg>
      );

    case 'map-scale':
      return (
        <svg
          viewBox="0 0 360 175"
          className={`w-full h-40 select-none ${playing ? '' : 'nimo-anim-paused'}`}
          role="img"
          aria-label="Map distance to ground distance scale conversion diagram"
        >
          {/* Map ruler bar */}
          <text x="180" y="28" textAnchor="middle" fontSize="11" fontWeight="800" fill="#0F766E">
            Scale = Map Distance (MD) ÷ Ground Distance (GD)
          </text>
          <rect x="70" y="48" width="220" height="22" rx="6" fill="#E6FBF9" stroke="#00B8A9" strokeWidth="2.5" />
          {[70, 114, 158, 202, 246, 290].map((x, idx) => (
            <g key={x}>
              <line x1={x} y1="48" x2={x} y2="70" stroke="#0F766E" strokeWidth="2" />
              <text x={x} y="85" textAnchor="middle" fontSize="9.5" fontWeight="800" fill="#0F766E">
                {idx} cm
              </text>
            </g>
          ))}
          {/* Connector pulse */}
          <g style={{animation: 'nimoFloatY 2.4s ease-in-out infinite'}}>
            <text x="180" y="108" textAnchor="middle" fontSize="11" fontWeight="800" fill="#0284C7">
              ↓  RF  1 : 100,000  ↓
            </text>
          </g>
          {/* Ground bar */}
          <rect x="70" y="120" width="220" height="22" rx="6" fill="#DBEAFE" stroke="#1CB0F6" strokeWidth="2.5" />
          {[70, 114, 158, 202, 246, 290].map((x, idx) => (
            <g key={x}>
              <line x1={x} y1="120" x2={x} y2="142" stroke="#0369A1" strokeWidth="2" />
              <text x={x} y="158" textAnchor="middle" fontSize="9.5" fontWeight="800" fill="#0369A1">
                {idx} km
              </text>
            </g>
          ))}
        </svg>
      );

    case 'wave-motion':
      return (
        <svg
          viewBox="0 0 360 175"
          className={`w-full h-40 select-none ${playing ? '' : 'nimo-anim-paused'}`}
          role="img"
          aria-label="Transverse wave animation showing crest, trough, amplitude, and wavelength"
        >
          <defs>
            <clipPath id="nimoWaveClip">
              <rect x="30" y="26" width="300" height="122" />
            </clipPath>
          </defs>
          {/* Rest line */}
          <line x1="30" y1="88" x2="330" y2="88" stroke="#94A3B8" strokeWidth="1.8" strokeDasharray="5 5" />
          {/* Moving sine wave */}
          <g clipPath="url(#nimoWaveClip)">
            <path
              d="M 0 88 Q 16 40 32 88 T 64 88 T 96 88 T 128 88 T 160 88 T 192 88 T 224 88 T 256 88 T 288 88 T 320 88 T 352 88 T 384 88 T 416 88"
              fill="none"
              stroke="#1CB0F6"
              strokeWidth="4"
              strokeLinecap="round"
              style={{animation: 'nimoWaveShift 1.9s linear infinite'}}
            />
          </g>
          {/* Amplitude & wavelength guides */}
          <line x1="112" y1="64" x2="112" y2="88" stroke="#FF9600" strokeWidth="2.5" />
          <text x="112" y="54" textAnchor="middle" fontSize="10" fontWeight="800" fill="#EA580C">
            Amplitude (A)
          </text>
          <line x1="144" y1="36" x2="208" y2="36" stroke="#58CC02" strokeWidth="2.5" />
          <circle cx="144" cy="36" r="3.5" fill="#58CC02" />
          <circle cx="208" cy="36" r="3.5" fill="#58CC02" />
          <text x="176" y="28" textAnchor="middle" fontSize="10" fontWeight="800" fill="#46A302">
            Wavelength (λ)
          </text>
          <text x="180" y="162" textAnchor="middle" fontSize="10.5" fontWeight="800" fill="#475569">
            Wave Speed: v = f · λ
          </text>
        </svg>
      );

    case 'vector-addition':
      return (
        <svg
          viewBox="0 0 360 175"
          className={`w-full h-40 select-none ${playing ? '' : 'nimo-anim-paused'}`}
          role="img"
          aria-label="Tip-to-tail vector addition showing resultant vector R equals A plus B"
        >
          {/* Light grid */}
          {[60, 120, 180, 240, 300].map((x) => (
            <line key={x} x1={x} y1="24" x2={x} y2="144" stroke="#E2E8F0" strokeWidth="1" />
          ))}
          {[44, 84, 124].map((y) => (
            <line key={y} x1="40" y1={y} x2="320" y2={y} stroke="#E2E8F0" strokeWidth="1" />
          ))}
          {/* Vector A */}
          <line x1="74" y1="126" x2="188" y2="126" stroke="#1CB0F6" strokeWidth="5" strokeLinecap="round" />
          <polygon points="188,118 202,126 188,134" fill="#1CB0F6" />
          <text x="136" y="144" textAnchor="middle" fontSize="11.5" fontWeight="800" fill="#0284C7">
            A
          </text>
          {/* Vector B */}
          <line x1="202" y1="126" x2="262" y2="54" stroke="#FF9600" strokeWidth="5" strokeLinecap="round" />
          <polygon points="254,52 270,44 266,62" fill="#FF9600" />
          <text x="256" y="96" fontSize="11.5" fontWeight="800" fill="#EA580C">
            B
          </text>
          {/* Resultant R */}
          <line
            x1="74"
            y1="126"
            x2="264"
            y2="48"
            stroke="#58CC02"
            strokeWidth="4.5"
            strokeDasharray="10 6"
            strokeLinecap="round"
            style={{animation: 'nimoDashFlow 1.6s linear infinite'}}
          />
          <circle cx="74" cy="126" r="5" fill="#1E293B" />
          <circle cx="270" cy="44" r="5" fill="#58CC02" />
          <text x="152" y="76" fontSize="12" fontWeight="800" fill="#46A302">
            R = A + B
          </text>
          <text x="180" y="164" textAnchor="middle" fontSize="10" fontWeight="700" fill="#64748B">
            Draw Resultant from Start of A to Tip of B
          </text>
        </svg>
      );

    case 'states-of-matter':
      return (
        <svg
          viewBox="0 0 360 175"
          className={`w-full h-40 select-none ${playing ? '' : 'nimo-anim-paused'}`}
          role="img"
          aria-label="Particle arrangement in solid, liquid, and gas states of matter"
        >
          {/* Solid box */}
          <rect x="20" y="34" width="94" height="94" rx="14" fill="#EDE9FE" stroke="#7C3AED" strokeWidth="2.5" />
          {[44, 67, 90].map((cx) =>
            [58, 81, 104].map((cy) => (
              <circle
                key={`${cx}-${cy}`}
                cx={cx}
                cy={cy}
                r="8"
                fill="#7C3AED"
                style={{animation: 'nimoVibrate 0.7s ease-in-out infinite'}}
              />
            )),
          )}
          <text x="67" y="146" textAnchor="middle" fontSize="10.5" fontWeight="800" fill="#6D28D9">
            Solid (Fixed)
          </text>
          {/* Liquid box */}
          <rect x="133" y="34" width="94" height="94" rx="14" fill="#E0F2FE" stroke="#0284C7" strokeWidth="2.5" />
          {[156, 178, 200].map((cx, i) => (
            <circle
              key={`lq1-${cx}`}
              cx={cx}
              cy={106}
              r="8"
              fill="#0EA5E9"
              style={{animation: `nimoFloatY 1.8s ease-in-out ${i * 0.28}s infinite`}}
            />
          ))}
          {[164, 190].map((cx, i) => (
            <circle
              key={`lq2-${cx}`}
              cx={cx}
              cy={84}
              r="8"
              fill="#38BDF8"
              style={{animation: `nimoFloatY 2.1s ease-in-out ${i * 0.4}s infinite`}}
            />
          ))}
          <text x="180" y="146" textAnchor="middle" fontSize="10.5" fontWeight="800" fill="#0369A1">
            Liquid (Slides)
          </text>
          {/* Gas box */}
          <rect x="246" y="34" width="94" height="94" rx="14" fill="#FFF7ED" stroke="#EA580C" strokeWidth="2.5" />
          <circle
            cx="268"
            cy="98"
            r="7.5"
            fill="#F97316"
            style={{animation: 'nimoGasBounceA 2.2s ease-in-out infinite'}}
          />
          <circle
            cx="316"
            cy="56"
            r="7.5"
            fill="#FB923C"
            style={{animation: 'nimoGasBounceB 2.5s ease-in-out infinite'}}
          />
          <circle
            cx="284"
            cy="112"
            r="7.5"
            fill="#EA580C"
            style={{animation: 'nimoGasBounceA 2.8s ease-in-out 0.6s infinite'}}
          />
          <text x="293" y="146" textAnchor="middle" fontSize="10.5" fontWeight="800" fill="#C2410C">
            Gas (Free)
          </text>
          <text x="180" y="21" textAnchor="middle" fontSize="10" fontWeight="800" fill="#475569">
            Add Heat → Particles Move Faster & Spread Apart
          </text>
        </svg>
      );
  }
}

export function TopicAnimationCard({animation}: {animation: TopicAnimationMeta}) {
  const prefersReducedMotion = useReducedMotion();
  const [playing, setPlaying] = useState(() => !prefersReducedMotion);

  useEffect(() => {
    setPlaying(!prefersReducedMotion);
  }, [animation.id, prefersReducedMotion]);

  return (
    <div className="mt-5 rounded-2xl bg-[#F8FAFC] dark:bg-[#131F24] border border-[#E5E7EB] dark:border-[#24363F] overflow-hidden">
      <style>{ANIMATION_STYLES}</style>
      <div className="flex items-center justify-between gap-2 px-3.5 pt-2.5 pb-1">
        <div className="flex items-center gap-2 min-w-0">
          <span
            className="w-2 h-2 rounded-full shrink-0"
            style={{backgroundColor: animation.badgeColor}}
          />
          <h4 className="font-display font-bold text-[13px] text-[#3C3C3C] dark:text-white truncate">
            {animation.title}
          </h4>
        </div>
        <button
          type="button"
          onClick={() => setPlaying((p) => !p)}
          aria-label={playing ? `Pause ${animation.title} animation` : `Play ${animation.title} animation`}
          className="w-11 h-11 -my-2 -mr-2 rounded-xl flex items-center justify-center text-[#64748B] dark:text-slate-300 hover:bg-black/5 dark:hover:bg-white/10 cursor-pointer shrink-0 transition-colors"
        >
          {playing ? <Pause className="w-4 h-4" /> : <Play className="w-4 h-4" />}
        </button>
      </div>

      <div className="px-2 pb-1">
        {renderSvgScene(animation.id, playing)}
      </div>

      <p className="px-3.5 pb-3 pt-0.5 text-[11px] font-semibold text-[#64748B] dark:text-slate-400 leading-snug">
        {animation.caption}
      </p>
    </div>
  );
}

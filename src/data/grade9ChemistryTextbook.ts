import {Course} from '../types';

export const GRADE_9_CHEMISTRY_TEXTBOOK: Course = {
  "id": "g9-chem",
  "grade": 9,
  "subject": "Chemistry",
  "shortTitle": "Chemistry · G9",
  "code": "CHM-09",
  "accent": "teal",
  "textbookRef": "MoE New Curriculum (Aug 2023) · Grade 9 Chemistry Student Textbook (pp. 1–175)",
  "description": "Complete section-by-section Grade 9 Ethiopian New Curriculum Chemistry covering every topic from scope & Ethiopian industries through measurements, atomic structure, periodic trends, and chemical bonding.",
  "textbookVerified": true,
  "units": [
    {
      "id": "g9-chem-u1",
      "unitNumber": 1,
      "title": "Chemistry and Its Importance",
      "subtitle": "Sections 1.1–1.4: Definition, scope, natural sciences, society & Ethiopian industries (pp. 1–17)",
      "color": "teal",
      "guideSummary": "Unit 1 defines Chemistry and its five main branches, connects Chemistry to other natural sciences, highlights Chemistry's role in agriculture, medicine, food, energy, and construction, and surveys major chemical industries in Ethiopia.",
      "guideNotes": [
        {
          "term": "Chemistry (1.1.1)",
          "detail": "The science of the properties, composition, structure, transformation of substances, and the energy released or absorbed in those changes."
        },
        {
          "term": "Main Branches (1.1.2)",
          "detail": "Organic (carbon-based), Inorganic (non-carbon/minerals), Physical (energy & laws), Analytical (identification/measurement), Biochemistry (life processes)."
        },
        {
          "term": "Ethiopian Chemical Industries (1.4)",
          "detail": "Cement, sugar, soap & detergent, paint, glass, plastics, pharmaceuticals, sulfuric acid/fertilizer, and textile/leather processing."
        }
      ],
      "lessons": [
        {
          "id": "g9-chem-u1-l1",
          "title": "1.1.1 Definition of Chemistry",
          "shortLabel": "1.1.1 Definition",
          "xp": 20,
          "durationMin": 4,
          "kind": "lesson",
          "steps": [
            {
              "id": "g9-chem-u1-l1-s1",
              "type": "concept",
              "kicker": "Section 1.1.1 · Core Definition",
              "title": "What Is Chemistry?",
              "body": "Chemistry is the branch of natural science that studies the properties, composition, structure, and transformation of substances—along with the energy changes involved. It examines matter at both macroscopic (visible) and microscopic (atomic/molecular) levels.",
              "variant": "definition",
              "tipFromPip": "Remember all 4 pillars: properties, composition, structure, transformation!",
              "textbookPage": "pp. 2–4",
              "workedSteps": [
                "Property: distinctive traits (color, boiling point, reactivity).",
                "Composition: what ingredients/elements make up a substance.",
                "Structure: how parts/atoms are arranged and linked.",
                "Transformation: change in form, nature, or composition."
              ]
            },
            {
              "id": "g9-chem-u1-l1-s2",
              "type": "true-false",
              "statement": "The study of chemistry involves only microscopic information about atoms.",
              "correctAnswer": false,
              "explanation": "Unit 1 Review Q4: chemistry connects BOTH macroscopic observations and microscopic atomic behavior."
            }
          ]
        },
        {
          "id": "g9-chem-u1-l2",
          "title": "1.1.2 Scope & Branches of Chemistry",
          "shortLabel": "1.1.2 Branches",
          "xp": 20,
          "durationMin": 4,
          "kind": "lesson",
          "steps": [
            {
              "id": "g9-chem-u1-l2-s1",
              "type": "concept",
              "kicker": "Section 1.1.2 · Five Major Branches",
              "title": "Sub-Fields of Chemistry",
              "body": "Because matter is vast, chemistry divides into specialized branches: Organic chemistry (carbon-containing compounds), Inorganic chemistry (minerals, metals, salts), Physical chemistry (laws, rates, and energy changes), Analytical chemistry (determining composition and amounts), and Biochemistry (chemical processes in living organisms).",
              "variant": "definition",
              "tipFromPip": "Organic = carbon; Analytical = measure/identify; Bio = life!",
              "textbookPage": "pp. 4–6"
            },
            {
              "id": "g9-chem-u1-l2-s2",
              "type": "match-pairs",
              "prompt": "Match each branch of chemistry with what it studies:",
              "pairs": [
                {
                  "id": "g9-chem-u1-l2-s2-p1",
                  "left": "Organic chemistry",
                  "right": "Carbon-based compounds"
                },
                {
                  "id": "g9-chem-u1-l2-s2-p2",
                  "left": "Inorganic chemistry",
                  "right": "Metals, salts, and minerals"
                },
                {
                  "id": "g9-chem-u1-l2-s2-p3",
                  "left": "Analytical chemistry",
                  "right": "Identifying composition and quantity"
                },
                {
                  "id": "g9-chem-u1-l2-s2-p4",
                  "left": "Biochemistry",
                  "right": "Chemical reactions inside living things"
                }
              ],
              "explanation": "Core branch classification from Section 1.1.2."
            }
          ]
        },
        {
          "id": "g9-chem-u1-l3",
          "title": "1.2 Chemistry & Other Natural Sciences",
          "shortLabel": "1.2 Other Sciences",
          "xp": 20,
          "durationMin": 4,
          "kind": "lesson",
          "steps": [
            {
              "id": "g9-chem-u1-l3-s1",
              "type": "concept",
              "kicker": "Section 1.2 · Central Science",
              "title": "Links to Physics, Biology & Geology",
              "body": "Chemistry is called the 'central science' because it bridges Physics (atoms, energy, thermodynamics), Biology (cells, DNA, digestion, photosynthesis), Geology (rock minerals, soil formation), and Medicine/Environmental Science.",
              "variant": "definition",
              "tipFromPip": "Where sciences overlap, chemistry is right in the middle!",
              "textbookPage": "pp. 6–8"
            },
            {
              "id": "g9-chem-u1-l3-s2",
              "type": "mcq",
              "prompt": "Why is chemistry often called the 'central science'?",
              "options": [
                "It connects and supports physics, biology, geology, and medicine",
                "It is the only science taught in Grade 9",
                "It ignores all other fields",
                "It only studies stars"
              ],
              "correctIndex": 0,
              "explanation": "Chemical principles explain physical materials, biological reactions, and geological minerals."
            }
          ]
        },
        {
          "id": "g9-chem-u1-l4",
          "title": "1.3 Role of Chemistry in Society & Production",
          "shortLabel": "1.3 Society",
          "xp": 20,
          "durationMin": 4,
          "kind": "lesson",
          "steps": [
            {
              "id": "g9-chem-u1-l4-s1",
              "type": "concept",
              "kicker": "Section 1.3 · Everyday Impact",
              "title": "Agriculture, Medicine, Food, Energy & Construction",
              "body": "Chemistry improves daily life across major sectors: agriculture (fertilizers, pesticides, soil testing), medicine (pharmaceuticals, vaccines, antiseptics), food production (preservation, packaging, fortification), construction (cement, glass, steel, paint), and energy (fuels, batteries, solar materials).",
              "variant": "definition",
              "tipFromPip": "Tie each sector to one real product you use every day!",
              "textbookPage": "pp. 8–11"
            },
            {
              "id": "g9-chem-u1-l4-s2",
              "type": "mcq",
              "prompt": "Which chemical product primarily boosts soil nutrient levels in agriculture?",
              "options": [
                "Fertilizers",
                "Cement",
                "Detergents",
                "Glass"
              ],
              "correctIndex": 0,
              "explanation": "Fertilizers supply key plant nutrients such as nitrogen, phosphorus, and potassium."
            }
          ]
        },
        {
          "id": "g9-chem-u1-l5",
          "title": "1.4 Chemical Industries in Ethiopia",
          "shortLabel": "1.4 Industries",
          "xp": 20,
          "durationMin": 4,
          "kind": "lesson",
          "steps": [
            {
              "id": "g9-chem-u1-l5-s1",
              "type": "concept",
              "kicker": "Section 1.4 · Local Industry",
              "title": "Common Chemical Industries in Ethiopia",
              "body": "An industry processes raw materials into finished goods in factories. Over recent decades Ethiopia has expanded industrial parks and chemical manufacturing, including cement (Mugher, Derba, Dangote), sugar factories (Wonji, Metahara, Fincha), soap & detergent plants, pharmaceuticals, paints, plastics, glass, and leather/textile processing.",
              "variant": "definition",
              "tipFromPip": "Know real Ethiopian factories like cement, sugar, soap, and pharmaceuticals!",
              "textbookPage": "pp. 12–14"
            },
            {
              "id": "g9-chem-u1-l5-s2",
              "type": "true-false",
              "statement": "Chemical industries in Ethiopia convert raw materials into products like cement, sugar, soap, and pharmaceuticals.",
              "correctAnswer": true,
              "explanation": "Section 1.4 highlights these key manufacturing industries supporting Ethiopia's economy."
            }
          ]
        },
        {
          "id": "g9-chem-u1-boss",
          "title": "Unit 1 Review Checkpoint",
          "shortLabel": "Unit 1 Review",
          "xp": 40,
          "durationMin": 6,
          "kind": "boss",
          "steps": [
            {
              "id": "g9-chem-u1-b1",
              "type": "true-false",
              "statement": "Organic chemistry is the study of chemicals that are NOT based on carbon.",
              "correctAnswer": false,
              "explanation": "Unit 1 Review Q5: organic chemistry studies carbon-based compounds."
            },
            {
              "id": "g9-chem-u1-b2",
              "type": "true-false",
              "statement": "Every substance in the universe has its own properties by which we can distinguish it from other substances.",
              "correctAnswer": true,
              "explanation": "Unit 1 Review Q2: physical and chemical properties uniquely identify substances."
            },
            {
              "id": "g9-chem-u1-b3",
              "type": "fill-blank",
              "promptBefore": "The arrangement of and relations between parts of a complex substance is known as its ",
              "promptAfter": ".",
              "wordBank": [
                "structure",
                "energy",
                "density",
                "color"
              ],
              "correctAnswer": "structure",
              "explanation": "Unit 1 Review Q8 defines structure this way."
            }
          ]
        }
      ]
    },
    {
      "id": "g9-chem-u2",
      "unitNumber": 2,
      "title": "Measurements and Scientific Methods",
      "subtitle": "Sections 2.1–2.2: SI units, prefixes, precision, sig figs, scientific notation & lab skills (pp. 18–49)",
      "color": "blue",
      "guideSummary": "Unit 2 masters quantitative chemistry: 7 SI base units, derived units (volume, density), metric prefixes, uncertainty, precision vs accuracy, significant figures, scientific notation, the scientific method, experimental skills, and writing a formal lab report.",
      "guideNotes": [
        {
          "term": "7 SI Base Units (2.1.1)",
          "detail": "Length (m), Mass (kg), Time (s), Temperature (K), Electric current (A), Amount of substance (mol), Luminous intensity (cd)."
        },
        {
          "term": "Density Formula (2.1.2)",
          "detail": "Density = Mass / Volume (ρ = m / V), typical units g/cm³ or kg/m³."
        },
        {
          "term": "Precision vs Accuracy (2.1.5)",
          "detail": "Accuracy = closeness to the true value. Precision = repeatability / closeness of measurements to each other."
        },
        {
          "term": "Significant Figures (2.1.6)",
          "detail": "All certain digits plus one estimated (doubtful) digit. Leading zeros are never significant; trailing zeros are significant if a decimal point is shown."
        }
      ],
      "lessons": [
        {
          "id": "g9-chem-u2-l1",
          "title": "2.1.1 SI Base Units",
          "shortLabel": "2.1.1 SI Units",
          "xp": 20,
          "durationMin": 4,
          "kind": "lesson",
          "steps": [
            {
              "id": "g9-chem-u2-l1-s1",
              "type": "concept",
              "kicker": "Section 2.1.1 · Standards",
              "title": "The Seven SI Base Units",
              "body": "Scientists worldwide use the International System of Units (SI) so measurements are comparable everywhere. The seven base quantities are length (meter, m), mass (kilogram, kg), time (second, s), thermodynamic temperature (kelvin, K), amount of substance (mole, mol), electric current (ampere, A), and luminous intensity (candela, cd).",
              "variant": "definition",
              "tipFromPip": "Never mix up mass (kg) with weight (N) or temperature (K) with Celsius (°C)!",
              "textbookPage": "pp. 19–22",
              "workedSteps": [
                "K = °C + 273.15",
                "Mole (mol) measures the amount of chemical particles."
              ]
            },
            {
              "id": "g9-chem-u2-l1-s2",
              "type": "mcq",
              "prompt": "What is the SI base unit for thermodynamic temperature?",
              "options": [
                "Kelvin (K)",
                "Celsius (°C)",
                "Fahrenheit (°F)",
                "Joule (J)"
              ],
              "correctIndex": 0,
              "explanation": "Kelvin (K) is the official SI base unit of temperature."
            }
          ]
        },
        {
          "id": "g9-chem-u2-l2",
          "title": "2.1.2 Derived Units & Density",
          "shortLabel": "2.1.2 Density",
          "xp": 25,
          "durationMin": 5,
          "kind": "lesson",
          "steps": [
            {
              "id": "g9-chem-u2-l2-s1",
              "type": "concept",
              "kicker": "Section 2.1.2 · Combined Units",
              "title": "Volume, Density & Speed",
              "body": "Derived units combine SI base units: area (m²), volume (m³ or L; 1 cm³ = 1 mL), speed (m/s), and density (ρ = mass / volume, in kg/m³ or g/cm³). Water displacement lets you measure the volume of irregular solid objects accurately.",
              "variant": "formula",
              "tipFromPip": "Try the interactive density displacement animation!",
              "textbookPage": "pp. 22–25",
              "animationId": "density-displacement",
              "formula": "ρ = m / V   (Density = Mass ÷ Volume)",
              "formulaLabel": "Density Formula",
              "workedSteps": [
                "A metal block of mass 50 g displaces 10 cm³ of water.",
                "ρ = 50 g ÷ 10 cm³ = 5.0 g/cm³."
              ]
            },
            {
              "id": "g9-chem-u2-l2-s2",
              "type": "mcq",
              "prompt": "A sample has mass 40 g and volume 8 cm³. What is its density?",
              "options": [
                "5 g/cm³",
                "320 g/cm³",
                "0.2 g/cm³",
                "48 g/cm³"
              ],
              "correctIndex": 0,
              "explanation": "ρ = m / V = 40 / 8 = 5 g/cm³."
            }
          ]
        },
        {
          "id": "g9-chem-u2-l3",
          "title": "2.1.3 Common SI Prefixes",
          "shortLabel": "2.1.3 Prefixes",
          "xp": 20,
          "durationMin": 4,
          "kind": "lesson",
          "steps": [
            {
              "id": "g9-chem-u2-l3-s1",
              "type": "concept",
              "kicker": "Section 2.1.3 · Metric Powers of 10",
              "title": "Converting with SI Prefixes",
              "body": "SI prefixes scale units up or down by powers of 10: mega (M = 10⁶), kilo (k = 10³), deci (d = 10⁻¹), centi (c = 10⁻²), milli (m = 10⁻³), micro (μ = 10⁻⁶), nano (n = 10⁻⁹).",
              "variant": "definition",
              "tipFromPip": "kilo = ×1000, centi = ÷100, milli = ÷1000!",
              "textbookPage": "pp. 25–27",
              "workedSteps": [
                "1 kg = 1,000 g",
                "1 m = 100 cm = 1,000 mm",
                "1 L = 1,000 mL = 1,000 cm³"
              ]
            },
            {
              "id": "g9-chem-u2-l3-s2",
              "type": "fill-blank",
              "promptBefore": "The SI prefix 'milli-' represents a factor of ",
              "promptAfter": ".",
              "wordBank": [
                "10⁻³",
                "10³",
                "10⁻²",
                "10⁶"
              ],
              "correctAnswer": "10⁻³",
              "explanation": "1 millimeter = 0.001 m = 10⁻³ m."
            }
          ]
        },
        {
          "id": "g9-chem-u2-l4",
          "title": "2.1.4–2.1.5 Uncertainty, Precision & Accuracy",
          "shortLabel": "2.1.5 Accuracy",
          "xp": 20,
          "durationMin": 4,
          "kind": "lesson",
          "steps": [
            {
              "id": "g9-chem-u2-l4-s1",
              "type": "concept",
              "kicker": "Sections 2.1.4–2.1.5 · Measurement Quality",
              "title": "Uncertainty, Accuracy & Precision",
              "body": "Every measurement has a degree of uncertainty limited by the instrument's scale. Accuracy measures how close a result is to the true accepted value. Precision measures how close repeated measurements are to one another (reproducibility).",
              "variant": "definition",
              "tipFromPip": "Bullseye = accurate; tight cluster = precise!",
              "textbookPage": "pp. 27–30"
            },
            {
              "id": "g9-chem-u2-l4-s2",
              "type": "mcq",
              "prompt": "If three students weigh a 10.0 g mass and get 7.21 g, 7.20 g, and 7.22 g, the results are:",
              "options": [
                "Precise but NOT accurate",
                "Accurate and precise",
                "Accurate but NOT precise",
                "Neither accurate nor precise"
              ],
              "correctIndex": 0,
              "explanation": "The readings agree closely with each other (precise) but miss the true 10.0 g value (not accurate)."
            }
          ]
        },
        {
          "id": "g9-chem-u2-l5",
          "title": "2.1.6 Significant Figures",
          "shortLabel": "2.1.6 Sig Figs",
          "xp": 25,
          "durationMin": 5,
          "kind": "lesson",
          "steps": [
            {
              "id": "g9-chem-u2-l5-s1",
              "type": "concept",
              "kicker": "Section 2.1.6 · Counting Digits",
              "title": "Rules for Significant Figures",
              "body": "Significant figures include all certain digits plus ONE estimated (doubtful) digit. Non-zero digits always count. Zeros BETWEEN non-zero digits count (70.03 has 4 sig figs). Leading zeros (0.0045) never count. Trailing zeros count when a decimal point is present (52.00 has 4). For multiplication/division, match the fewest sig figs; for addition/subtraction, match the fewest decimal places.",
              "variant": "definition",
              "tipFromPip": "Sandwich zeros count; leading zeros don't!",
              "textbookPage": "pp. 30–33"
            },
            {
              "id": "g9-chem-u2-l5-s2",
              "type": "mcq",
              "prompt": "How many significant figures are in 70.03?",
              "options": [
                "4",
                "3",
                "2",
                "5"
              ],
              "correctIndex": 0,
              "explanation": "Unit 2 Review Q3: zeros between non-zero digits are significant, so 7, 0, 0, 3 = 4 sig figs."
            }
          ]
        },
        {
          "id": "g9-chem-u2-l6",
          "title": "2.1.7 Scientific Notation & Decimal Places",
          "shortLabel": "2.1.7 Sci Notation",
          "xp": 20,
          "durationMin": 4,
          "kind": "lesson",
          "steps": [
            {
              "id": "g9-chem-u2-l6-s1",
              "type": "concept",
              "kicker": "Section 2.1.7 · Very Big & Very Small",
              "title": "Writing Numbers in Scientific Notation",
              "body": "Scientific notation writes any number as N × 10ⁿ, where 1 ≤ N < 10 and n is an integer. Move the decimal left → positive n (big number); move the decimal right → negative n (tiny number). All digits in N are significant.",
              "variant": "formula",
              "tipFromPip": "Big number = positive exponent; tiny number = negative exponent!",
              "textbookPage": "pp. 33–34",
              "formula": "N × 10ⁿ   (where 1 ≤ N < 10)",
              "formulaLabel": "Scientific Notation Format",
              "workedSteps": [
                "0.00045 = 4.5 × 10⁻⁴",
                "602,000 = 6.02 × 10⁵"
              ]
            },
            {
              "id": "g9-chem-u2-l6-s2",
              "type": "mcq",
              "prompt": "Write 0.0052 in proper scientific notation:",
              "options": [
                "5.2 × 10⁻³",
                "52 × 10⁻⁴",
                "5.2 × 10³",
                "0.52 × 10⁻²"
              ],
              "correctIndex": 0,
              "explanation": "Move decimal 3 places right → negative exponent −3."
            }
          ]
        },
        {
          "id": "g9-chem-u2-l7",
          "title": "2.2.1–2.2.3 Experimental Science & Lab Reports",
          "shortLabel": "2.2 Lab Skills",
          "xp": 20,
          "durationMin": 4,
          "kind": "lesson",
          "steps": [
            {
              "id": "g9-chem-u2-l7-s1",
              "type": "concept",
              "kicker": "Sections 2.2.1–2.2.3 · Lab Practice",
              "title": "Scientific Method, Skills & Formal Report",
              "body": "Chemistry tests ideas experimentally using safe skills: reading a graduated cylinder at eye level at the bottom of the meniscus, wafting gases gently instead of sniffing directly, heating test tubes safely, and recording observations honestly. A formal lab report follows: Title → Objective → Theory → Apparatus/Chemicals → Procedure → Data/Observations → Calculations/Analysis → Conclusion.",
              "variant": "definition",
              "tipFromPip": "Always read liquid volume at eye level at the bottom of the meniscus!",
              "textbookPage": "pp. 35–46"
            },
            {
              "id": "g9-chem-u2-l7-s2",
              "type": "true-false",
              "statement": "When adding or subtracting measured values, the answer should contain no more decimal places than the least precise measurement.",
              "correctAnswer": true,
              "explanation": "Unit 2 Review Q4 confirms the decimal-place rule for addition and subtraction."
            }
          ]
        },
        {
          "id": "g9-chem-u2-boss",
          "title": "Unit 2 Review Checkpoint",
          "shortLabel": "Unit 2 Review",
          "xp": 40,
          "durationMin": 6,
          "kind": "boss",
          "steps": [
            {
              "id": "g9-chem-u2-b1",
              "type": "true-false",
              "statement": "There is always a degree of uncertainty involved with every experimental measurement.",
              "correctAnswer": true,
              "explanation": "Unit 2 Review Q1."
            },
            {
              "id": "g9-chem-u2-b2",
              "type": "true-false",
              "statement": "Significant figures include all certain digits plus one doubtful (estimated) digit.",
              "correctAnswer": true,
              "explanation": "Unit 2 Review Q5."
            },
            {
              "id": "g9-chem-u2-b3",
              "type": "mcq",
              "prompt": "Using proper significant figures, what is (20.035 × 0.03120) / (4 × 0.333)?",
              "options": [
                "0.47 (or 0.5 for 1 sig fig if 4 is measured; textbook Q8 gives 0.47/0.469)",
                "4.692",
                "0.047",
                "46.9"
              ],
              "correctIndex": 0,
              "explanation": "Unit 2 Review Q8 practices rounding calculations to appropriate precision."
            }
          ]
        }
      ]
    },
    {
      "id": "g9-chem-u3",
      "unitNumber": 3,
      "title": "Structure of the Atom",
      "subtitle": "Sections 3.1–3.5: Laws, Dalton, subatomic particles, atomic/mass number, isotopes, shells (pp. 50–108)",
      "color": "purple",
      "guideSummary": "Unit 3 traces atomic theory from Democritus to Dalton and Modern Atomic Theory, covers the three fundamental chemical laws, details the discovery of protons, electrons, nucleus, and neutrons, calculates atomic/mass numbers and isotopes, and teaches main-shell electron configurations and valence electrons.",
      "guideNotes": [
        {
          "term": "Three Chemical Laws (3.2)",
          "detail": "Conservation of Mass (Lavoisier), Definite Proportions (Proust), Multiple Proportions (Dalton)."
        },
        {
          "term": "Subatomic Particles (3.4–3.5)",
          "detail": "Proton (+1, ~1 amu, nucleus), Neutron (0, ~1 amu, nucleus), Electron (−1, ~1/1836 amu, shells)."
        },
        {
          "term": "Atomic & Mass Numbers (3.5.2)",
          "detail": "Z = number of protons; A = protons + neutrons; neutrons = A − Z."
        },
        {
          "term": "Isotopes (3.5.3)",
          "detail": "Atoms of the same element with the same Z (protons) but different A (neutrons)."
        },
        {
          "term": "Main Shells (3.5.5)",
          "detail": "Maximum electrons per shell = 2n² (K=2, L=8, M=18, N=32)."
        }
      ],
      "lessons": [
        {
          "id": "g9-chem-u3-l1",
          "title": "3.1 Historical Development of Atomic Ideas",
          "shortLabel": "3.1 Early Ideas",
          "xp": 20,
          "durationMin": 4,
          "kind": "lesson",
          "steps": [
            {
              "id": "g9-chem-u3-l1-s1",
              "type": "concept",
              "kicker": "Section 3.1 · Ancient Philosophy",
              "title": "Democritus vs Aristotle",
              "body": "Long before lab experiments, Greek thinkers debated whether matter was continuous or made of tiny particles. Democritus proposed indivisible particles called 'atomos' (meaning uncuttable). Aristotle rejected atoms and argued matter was continuous (four elements: earth, air, fire, water)—a view that persisted for nearly 2,000 years.",
              "variant": "definition",
              "tipFromPip": "Democritus guessed atoms; Aristotle favored continuous matter!",
              "textbookPage": "pp. 51–55"
            },
            {
              "id": "g9-chem-u3-l1-s2",
              "type": "mcq",
              "prompt": "Which ancient philosopher introduced the idea of indivisible particles called 'atomos'?",
              "options": [
                "Democritus",
                "Aristotle",
                "Plato",
                "Socrates"
              ],
              "correctIndex": 0,
              "explanation": "Democritus coined the word atomos (~400 BC)."
            }
          ]
        },
        {
          "id": "g9-chem-u3-l2",
          "title": "3.2.1 Law of Conservation of Mass",
          "shortLabel": "3.2.1 Mass Law",
          "xp": 20,
          "durationMin": 4,
          "kind": "lesson",
          "steps": [
            {
              "id": "g9-chem-u3-l2-s1",
              "type": "concept",
              "kicker": "Section 3.2.1 · Lavoisier",
              "title": "Mass Is Neither Created Nor Destroyed",
              "body": "Antoine Lavoisier proved experimentally that in a closed system, the total mass of reactants before a chemical reaction ALWAYS equals the total mass of products afterward. Atoms simply rearrange—none vanish or appear from nothing.",
              "variant": "formula",
              "tipFromPip": "Total mass in = Total mass out!",
              "textbookPage": "pp. 56–60",
              "animationId": "chemical-conservation",
              "formula": "Mass of Reactants = Mass of Products",
              "formulaLabel": "Law of Conservation of Mass"
            },
            {
              "id": "g9-chem-u3-l2-s2",
              "type": "mcq",
              "prompt": "If 12 g of carbon reacts completely with 32 g of oxygen in a closed vessel, what mass of CO₂ forms?",
              "options": [
                "44 g",
                "20 g",
                "32 g",
                "12 g"
              ],
              "correctIndex": 0,
              "explanation": "12 g + 32 g = 44 g by conservation of mass."
            }
          ]
        },
        {
          "id": "g9-chem-u3-l3",
          "title": "3.2.2–3.2.3 Definite & Multiple Proportions",
          "shortLabel": "3.2.2–3 Laws",
          "xp": 20,
          "durationMin": 4,
          "kind": "lesson",
          "steps": [
            {
              "id": "g9-chem-u3-l3-s1",
              "type": "concept",
              "kicker": "Sections 3.2.2–3.2.3 · Proust & Dalton",
              "title": "Fixed Ratios & Small Whole Numbers",
              "body": "The Law of Definite Proportions (Proust) states a pure compound always contains the same elements in the exact same mass ratio (e.g., water is always 1:8 H to O by mass). The Law of Multiple Proportions (Dalton) states when two elements form more than one compound (like CO and CO₂), the masses of one element combining with a fixed mass of the other form small whole-number ratios (1:2).",
              "variant": "definition",
              "tipFromPip": "Definite = one compound, same ratio; Multiple = two compounds, whole-number ratio!",
              "textbookPage": "pp. 60–64"
            },
            {
              "id": "g9-chem-u3-l3-s2",
              "type": "mcq",
              "prompt": "Comparing CO and CO₂ illustrates which fundamental law?",
              "options": [
                "Law of Multiple Proportions",
                "Law of Gravity",
                "Octet Rule",
                "Law of Reflection"
              ],
              "correctIndex": 0,
              "explanation": "The oxygen masses combining with a fixed mass of carbon are in a 1:2 ratio."
            }
          ]
        },
        {
          "id": "g9-chem-u3-l4",
          "title": "3.3.1–3.3.2 Dalton's vs Modern Atomic Theory",
          "shortLabel": "3.3 Atomic Theory",
          "xp": 25,
          "durationMin": 5,
          "kind": "lesson",
          "steps": [
            {
              "id": "g9-chem-u3-l4-s1",
              "type": "concept",
              "kicker": "Sections 3.3.1–3.3.2 · Evolution of Theory",
              "title": "What Dalton Got Right & What Changed",
              "body": "Dalton proposed matter consists of indivisible atoms, identical for the same element, combining in simple whole-number ratios. Modern atomic theory keeps the idea that elements consist of atoms combining in whole-number ratios, BUT corrects two claims: (1) atoms ARE divisible into protons, neutrons, and electrons, and (2) atoms of the same element can differ in mass (isotopes!).",
              "variant": "definition",
              "tipFromPip": "Isotopes disproved 'all atoms of one element are identical'!",
              "textbookPage": "pp. 64–68",
              "callout": "Unit 3 Review Q2: discovery of isotopes contradicted Dalton's claim that identical-element atoms have identical mass."
            },
            {
              "id": "g9-chem-u3-l4-s2",
              "type": "mcq",
              "prompt": "Which discovery directly contradicted Dalton's postulate that all atoms of the same element are identical in mass?",
              "options": [
                "Discovery of isotopes",
                "Law of conservation of mass",
                "Periodic table",
                "Metallic bonding"
              ],
              "correctIndex": 0,
              "explanation": "Isotopes have the same protons but different numbers of neutrons and masses."
            }
          ]
        },
        {
          "id": "g9-chem-u3-l5",
          "title": "3.4.1–3.4.4 Discovery of Subatomic Particles",
          "shortLabel": "3.4 Discoveries",
          "xp": 25,
          "durationMin": 6,
          "kind": "lesson",
          "steps": [
            {
              "id": "g9-chem-u3-l5-s1",
              "type": "concept",
              "kicker": "Sections 3.4.1–3.4.4 · Historic Experiments",
              "title": "Electron, Proton, Nucleus & Neutron",
              "body": "Key experiments uncovered the atom's interior: J. J. Thomson (1897) discovered the negatively charged electron using cathode-ray tubes (plum-pudding model). Goldstein/Rutherford identified the positively charged proton. Ernest Rutherford's gold-foil experiment (1911) proved the atom is mostly empty space with a tiny, dense, positively charged nucleus. James Chadwick (1932) discovered the neutral neutron.",
              "variant": "definition",
              "tipFromPip": "Thomson = electron; Rutherford = nucleus; Chadwick = neutron!",
              "textbookPage": "pp. 69–84",
              "animationId": "atom-chemistry"
            },
            {
              "id": "g9-chem-u3-l5-s2",
              "type": "match-pairs",
              "prompt": "Match each scientist with his atomic discovery:",
              "pairs": [
                {
                  "id": "g9-chem-u3-l5-s2-p1",
                  "left": "J. J. Thomson",
                  "right": "Electron (cathode-ray tube)"
                },
                {
                  "id": "g9-chem-u3-l5-s2-p2",
                  "left": "Ernest Rutherford",
                  "right": "Dense positive nucleus (gold foil)"
                },
                {
                  "id": "g9-chem-u3-l5-s2-p3",
                  "left": "James Chadwick",
                  "right": "Neutron"
                },
                {
                  "id": "g9-chem-u3-l5-s2-p4",
                  "left": "John Dalton",
                  "right": "First scientific atomic theory"
                }
              ],
              "explanation": "Core matching set from Section 3.4."
            }
          ]
        },
        {
          "id": "g9-chem-u3-l6",
          "title": "3.5.1–3.5.3 Atomic Number, Mass Number & Isotopes",
          "shortLabel": "3.5.2–3 Isotopes",
          "xp": 25,
          "durationMin": 5,
          "kind": "lesson",
          "steps": [
            {
              "id": "g9-chem-u3-l6-s1",
              "type": "concept",
              "kicker": "Sections 3.5.1–3.5.3 · Counting Particles",
              "title": "Z, A, Neutrons & Isotopes",
              "body": "Every atom is identified by its atomic number Z (number of protons; equals electrons in a neutral atom). Its mass number A = protons + neutrons, so neutrons = A − Z. Isotopes share the same Z but differ in neutron count and mass number (e.g., Carbon-12 and Carbon-14). Relative atomic mass is the weighted average of an element's natural isotopes.",
              "variant": "formula",
              "tipFromPip": "Remember: A − Z = Neutrons!",
              "textbookPage": "pp. 85–95",
              "formula": "A = Z + n   ⇒   n = A − Z",
              "formulaLabel": "Mass Number & Neutrons",
              "workedSteps": [
                "For ²³₁₁Na: Z = 11 protons, 11 electrons (neutral), n = 23 − 11 = 12 neutrons."
              ]
            },
            {
              "id": "g9-chem-u3-l6-s2",
              "type": "mcq",
              "prompt": "How many neutrons are in an atom of ³⁵₁₇Cl?",
              "options": [
                "18",
                "17",
                "35",
                "52"
              ],
              "correctIndex": 0,
              "explanation": "n = A − Z = 35 − 17 = 18 neutrons."
            }
          ]
        },
        {
          "id": "g9-chem-u3-l7",
          "title": "3.5.5–3.5.6 Main Shell Configuration & Valence Electrons",
          "shortLabel": "3.5.5 Shells",
          "xp": 25,
          "durationMin": 5,
          "kind": "lesson",
          "steps": [
            {
              "id": "g9-chem-u3-l7-s1",
              "type": "concept",
              "kicker": "Sections 3.5.5–3.5.6 · Shells",
              "title": "Electron Shells (2n²) & Valence Electrons",
              "body": "Electrons occupy main energy shells (K, L, M, N for n = 1, 2, 3, 4), each holding at most 2n² electrons (2, 8, 18, 32). Electrons in the outermost shell are called valence electrons and determine how the element bonds and reacts.",
              "variant": "formula",
              "tipFromPip": "For the first 20 elements, fill shells as 2, 8, 8, 2!",
              "textbookPage": "pp. 96–100",
              "animationId": "atom-chemistry",
              "formula": "Max electrons in shell n = 2n²   (K=2, L=8, M=18, N=32)",
              "formulaLabel": "Shell Capacity Rule",
              "workedSteps": [
                "Sodium (Z=11): 2, 8, 1 → 1 valence electron.",
                "Oxygen (Z=8): 2, 6 → 6 valence electrons."
              ]
            },
            {
              "id": "g9-chem-u3-l7-s2",
              "type": "mcq",
              "prompt": "What is the main-shell electron configuration and valence electron count of chlorine (Z = 17)?",
              "options": [
                "2, 8, 7 (7 valence electrons)",
                "2, 8, 8 (8 valence electrons)",
                "2, 7, 8 (8 valence electrons)",
                "2, 15 (15 valence electrons)"
              ],
              "correctIndex": 0,
              "explanation": "17 = 2 + 8 + 7, so chlorine has 7 valence electrons."
            }
          ]
        },
        {
          "id": "g9-chem-u3-boss",
          "title": "Unit 3 Review Checkpoint",
          "shortLabel": "Unit 3 Review",
          "xp": 40,
          "durationMin": 6,
          "kind": "boss",
          "steps": [
            {
              "id": "g9-chem-u3-b1",
              "type": "mcq",
              "prompt": "Where is nearly all the mass of an atom concentrated?",
              "options": [
                "In the tiny central nucleus",
                "In the outer electron cloud",
                "Evenly spread with empty air",
                "Outside the atom"
              ],
              "correctIndex": 0,
              "explanation": "Unit 3 Review Q12: protons and neutrons in the nucleus carry virtually all atomic mass."
            },
            {
              "id": "g9-chem-u3-b2",
              "type": "mcq",
              "prompt": "Which subatomic particle is MUCH lighter than both a proton and a neutron?",
              "options": [
                "Electron",
                "Proton",
                "Neutron",
                "Alpha particle"
              ],
              "correctIndex": 0,
              "explanation": "An electron has about 1/1836 the mass of a proton."
            },
            {
              "id": "g9-chem-u3-b3",
              "type": "fill-blank",
              "promptBefore": "As the radius of an electron's orbit increases further from the nucleus, its energy ",
              "promptAfter": ".",
              "wordBank": [
                "increases",
                "decreases",
                "becomes zero",
                "vanishes"
              ],
              "correctAnswer": "increases",
              "explanation": "Unit 3 Review Q13: outer shells are higher-energy levels."
            }
          ]
        }
      ]
    },
    {
      "id": "g9-chem-u4",
      "unitNumber": 4,
      "title": "Periodic Classification of Elements",
      "subtitle": "Sections 4.1–4.4: History, Mendeleev, modern table, groups/periods & trends (pp. 109–139)",
      "color": "orange",
      "guideSummary": "Unit 4 traces periodic classification from Dobereiner's Triads and Newlands' Octaves through Mendeleev to Moseley's Modern Periodic Law, maps groups, periods, metals/nonmetals/metalloids, and teaches the four major periodic trends (atomic radius, ionization energy, electron affinity, electronegativity).",
      "guideNotes": [
        {
          "term": "Modern Periodic Law (4.3.1)",
          "detail": "Proposed by Henry Moseley: element properties recur periodically when arranged by increasing ATOMIC NUMBER (Z)."
        },
        {
          "term": "Groups vs Periods (4.3.2)",
          "detail": "18 vertical groups (same valence electrons = similar properties); 7 horizontal periods (same number of electron shells)."
        },
        {
          "term": "Periodic Trends (4.4)",
          "detail": "Across a period (L→R): radius decreases; IE, EA, EN increase. Down a group (T→B): radius increases; IE, EA, EN decrease."
        }
      ],
      "lessons": [
        {
          "id": "g9-chem-u4-l1",
          "title": "4.1.1–4.1.2 Dobereiner & Newlands",
          "shortLabel": "4.1 Early Tables",
          "xp": 20,
          "durationMin": 4,
          "kind": "lesson",
          "steps": [
            {
              "id": "g9-chem-u4-l1-s1",
              "type": "concept",
              "kicker": "Sections 4.1.1–4.1.2 · Early Patterns",
              "title": "Triads & Law of Octaves",
              "body": "Johann Dobereiner grouped chemically similar elements into Triads where the middle element's atomic mass was roughly the average of the other two (e.g., Li, Na, K). John Newlands proposed the Law of Octaves: arranging elements by mass, every 8th element repeated similar properties like musical notes.",
              "variant": "definition",
              "tipFromPip": "Dobereiner = 3 (Triads); Newlands = 8 (Octaves)!",
              "textbookPage": "pp. 110–113"
            },
            {
              "id": "g9-chem-u4-l1-s2",
              "type": "mcq",
              "prompt": "In Dobereiner's triads, the atomic mass of the middle element is approximately:",
              "options": [
                "The average of the first and third elements",
                "Twice the third element",
                "Zero",
                "Always equal to the first"
              ],
              "correctIndex": 0,
              "explanation": "For Li (7), Na (23), K (39): (7 + 39) / 2 = 23."
            }
          ]
        },
        {
          "id": "g9-chem-u4-l2",
          "title": "4.2.1–4.2.2 Mendeleev's Classification & Periodicity",
          "shortLabel": "4.2 Mendeleev",
          "xp": 20,
          "durationMin": 4,
          "kind": "lesson",
          "steps": [
            {
              "id": "g9-chem-u4-l2-s1",
              "type": "concept",
              "kicker": "Sections 4.2.1–4.2.2 · First Periodic Table",
              "title": "Mendeleev's Table & Gaps",
              "body": "Dmitri Mendeleev arranged elements by increasing atomic mass and noticed repeating (periodic) chemical properties. Crucially, he left empty gaps and accurately predicted the properties of undiscovered elements like gallium and germanium.",
              "variant": "definition",
              "tipFromPip": "Mendeleev used atomic MASS and famously left predictive gaps!",
              "textbookPage": "pp. 113–115"
            },
            {
              "id": "g9-chem-u4-l2-s2",
              "type": "true-false",
              "statement": "Mendeleev left blank spaces in his table for elements not yet discovered.",
              "correctAnswer": true,
              "explanation": "His accurate predictions for missing elements won wide acceptance."
            }
          ]
        },
        {
          "id": "g9-chem-u4-l3",
          "title": "4.3.1–4.3.2 Modern Periodic Law, Groups & Periods",
          "shortLabel": "4.3.1–2 Table",
          "xp": 25,
          "durationMin": 5,
          "kind": "lesson",
          "steps": [
            {
              "id": "g9-chem-u4-l3-s1",
              "type": "concept",
              "kicker": "Sections 4.3.1–4.3.2 · Moseley's Law",
              "title": "Atomic Number, 18 Groups & 7 Periods",
              "body": "Henry Moseley revised the table using atomic number (Z) instead of mass: similar properties recur periodically when elements are ordered by increasing atomic number. The modern table has 7 horizontal rows (periods = number of shells) and 18 vertical columns (groups; elements in the same group share valence electrons and similar chemistry).",
              "variant": "definition",
              "tipFromPip": "Period = shells; Group = valence electrons!",
              "textbookPage": "pp. 116–121",
              "animationId": "periodic-trends"
            },
            {
              "id": "g9-chem-u4-l3-s2",
              "type": "mcq",
              "prompt": "The Modern Periodic Law arranges elements in order of increasing:",
              "options": [
                "Atomic number",
                "Atomic mass",
                "Density",
                "Color"
              ],
              "correctIndex": 0,
              "explanation": "Unit 4 Review Q6: increasing atomic number (Moseley)."
            }
          ]
        },
        {
          "id": "g9-chem-u4-l4",
          "title": "4.3.3–4.3.4 Metals, Nonmetals, Metalloids & Representative Elements",
          "shortLabel": "4.3.3–4 Blocks",
          "xp": 20,
          "durationMin": 4,
          "kind": "lesson",
          "steps": [
            {
              "id": "g9-chem-u4-l4-s1",
              "type": "concept",
              "kicker": "Sections 4.3.3–4.3.4 · Families",
              "title": "Element Classes & Main Groups",
              "body": "Elements are classified as metals (left/center; shiny, conductive, lose electrons), nonmetals (right; dull, poor conductors, gain/share electrons), and metalloids (staircase border; intermediate properties like silicon). Representative (main-group) elements include Group IA alkali metals, IIA alkaline earth metals, VIIA halogens, and VIIIA noble gases.",
              "variant": "definition",
              "tipFromPip": "Know the classic family names: IA Alkali, IIA Alkaline Earth, VIIA Halogens, VIIIA Noble Gases!",
              "textbookPage": "pp. 121–124"
            },
            {
              "id": "g9-chem-u4-l4-s2",
              "type": "match-pairs",
              "prompt": "Match each group with its family name:",
              "pairs": [
                {
                  "id": "g9-chem-u4-l4-s2-p1",
                  "left": "Group IA",
                  "right": "Alkali metals"
                },
                {
                  "id": "g9-chem-u4-l4-s2-p2",
                  "left": "Group IIA",
                  "right": "Alkaline earth metals"
                },
                {
                  "id": "g9-chem-u4-l4-s2-p3",
                  "left": "Group VIIA",
                  "right": "Halogens"
                },
                {
                  "id": "g9-chem-u4-l4-s2-p4",
                  "left": "Group VIIIA",
                  "right": "Noble gases"
                }
              ],
              "explanation": "Essential representative group names from Section 4.3.4."
            }
          ]
        },
        {
          "id": "g9-chem-u4-l5",
          "title": "4.4.1 Atomic Radius",
          "shortLabel": "4.4.1 Radius",
          "xp": 20,
          "durationMin": 4,
          "kind": "lesson",
          "steps": [
            {
              "id": "g9-chem-u4-l5-s1",
              "type": "concept",
              "kicker": "Section 4.4.1 · Size Trend",
              "title": "How Atomic Size Changes",
              "body": "Across a period (left → right), nuclear charge increases while electrons enter the SAME shell, pulling electrons tighter—so atomic radius DECREASES. Down a group (top → bottom), new electron shells are added—so atomic radius INCREASES.",
              "variant": "definition",
              "tipFromPip": "Radius shrinks → across, grows ↓ down!",
              "textbookPage": "pp. 125–127",
              "animationId": "periodic-trends"
            },
            {
              "id": "g9-chem-u4-l5-s2",
              "type": "mcq",
              "prompt": "Moving down a vertical group in the periodic table, atomic radius generally:",
              "options": [
                "Increases",
                "Decreases",
                "Stays identical",
                "Drops to zero"
              ],
              "correctIndex": 0,
              "explanation": "Each new period adds another electron shell further from the nucleus."
            }
          ]
        },
        {
          "id": "g9-chem-u4-l6",
          "title": "4.4.2–4.4.4 Ionization Energy, Electron Affinity & Electronegativity",
          "shortLabel": "4.4.2–4 Trends",
          "xp": 25,
          "durationMin": 5,
          "kind": "lesson",
          "steps": [
            {
              "id": "g9-chem-u4-l6-s1",
              "type": "concept",
              "kicker": "Sections 4.4.2–4.4.4 · Three Energy Trends",
              "title": "IE, EA & Electronegativity",
              "body": "Ionization energy (energy needed to remove an electron), electron affinity (energy change when gaining an electron), and electronegativity (ability to attract shared bonding electrons) ALL follow the opposite trend of atomic radius: they generally INCREASE across a period (left → right) and DECREASE down a group (top → bottom). Fluorine is the most electronegative element.",
              "variant": "definition",
              "tipFromPip": "Opposite of radius! Small atoms hold & pull electrons tightly!",
              "textbookPage": "pp. 128–136",
              "animationId": "periodic-trends",
              "formula": "Across → : Radius ↓,  IE ↑,  EA ↑,  EN ↑\nDown ↓ : Radius ↑,  IE ↓,  EA ↓,  EN ↓",
              "formulaLabel": "All Four Periodic Trends"
            },
            {
              "id": "g9-chem-u4-l6-s2",
              "type": "mcq",
              "prompt": "Which element has the highest electronegativity on the periodic table?",
              "options": [
                "Fluorine (F)",
                "Francium (Fr)",
                "Sodium (Na)",
                "Hydrogen (H)"
              ],
              "correctIndex": 0,
              "explanation": "Top-right nonmetal (excluding noble gases): fluorine pulls bonding electrons hardest."
            }
          ]
        },
        {
          "id": "g9-chem-u4-boss",
          "title": "Unit 4 Review Checkpoint",
          "shortLabel": "Unit 4 Review",
          "xp": 40,
          "durationMin": 6,
          "kind": "boss",
          "steps": [
            {
              "id": "g9-chem-u4-b1",
              "type": "true-false",
              "statement": "The modern periodic law was proposed by Henry Moseley.",
              "correctAnswer": true,
              "explanation": "Unit 4 Review Q1."
            },
            {
              "id": "g9-chem-u4-b2",
              "type": "true-false",
              "statement": "Elements across a period have consecutive atomic numbers.",
              "correctAnswer": true,
              "explanation": "Unit 4 Review Q2."
            },
            {
              "id": "g9-chem-u4-b3",
              "type": "true-false",
              "statement": "As atomic number increases across a period from left to right, atomic radius increases.",
              "correctAnswer": false,
              "explanation": "Unit 4 Review Q4: across a period atomic radius actually decreases."
            }
          ]
        }
      ]
    },
    {
      "id": "g9-chem-u5",
      "unitNumber": 5,
      "title": "Chemical Bonding",
      "subtitle": "Sections 5.1–5.4: Octet rule, ionic, covalent, polarity, dative & metallic bonds (pp. 140–175)",
      "color": "green",
      "guideSummary": "Unit 5 explains why atoms bond (octet rule & stability), covers ionic bonding (electron transfer, Lewis formulas, properties), covalent bonding (sharing, single/double/triple, Lewis formulas, polarity, coordinate/dative bonds, properties), and metallic bonding (delocalized electron sea & metallic properties).",
      "guideNotes": [
        {
          "term": "Ionic Bonding (5.2)",
          "detail": "Transfer of valence electrons from metal to nonmetal forming cations (+) and anions (−). High melting point, crystalline, conducts electricity when molten/dissolved."
        },
        {
          "term": "Covalent Bonding (5.3)",
          "detail": "Sharing of electron pairs between nonmetals. Polar if electronegativity differs unevenly (e.g., H₂O, HCl); nonpolar if equal (e.g., Cl₂, O₂)."
        },
        {
          "term": "Coordinate Covalent Bond (5.3.4)",
          "detail": "A covalent bond where BOTH shared electrons are donated by the same atom (e.g., NH₄⁺)."
        },
        {
          "term": "Metallic Bonding (5.4)",
          "detail": "Positive metal ions held in a 'sea' of delocalized electrons—explains conductivity, malleability, ductility, and luster."
        }
      ],
      "lessons": [
        {
          "id": "g9-chem-u5-l1",
          "title": "5.1 Chemical Bonding & the Octet Rule",
          "shortLabel": "5.1 Octet Rule",
          "xp": 20,
          "durationMin": 4,
          "kind": "lesson",
          "steps": [
            {
              "id": "g9-chem-u5-l1-s1",
              "type": "concept",
              "kicker": "Section 5.1 · Why Atoms Bond",
              "title": "Achieving Stability via the Octet Rule",
              "body": "Atoms form chemical bonds to reach a lower-energy, stable electronic configuration—typically 8 valence electrons (the octet rule) like noble gases (or 2 for H/He, the duet rule). They achieve this by transferring, sharing, or pooling valence electrons.",
              "variant": "definition",
              "tipFromPip": "Eight is great (or two for hydrogen)!",
              "textbookPage": "pp. 141–142"
            },
            {
              "id": "g9-chem-u5-l1-s2",
              "type": "true-false",
              "statement": "The octet rule states atoms tend to bond so their valence shell attains eight electrons.",
              "correctAnswer": true,
              "explanation": "Unit 5 Review Q6 defines the octet rule (noting exceptions like BCl₃ and expanded octets in period 3+)."
            }
          ]
        },
        {
          "id": "g9-chem-u5-l2",
          "title": "5.2.1–5.2.2 Ionic Bond Formation & Lewis Formulas",
          "shortLabel": "5.2.1 Ionic Bond",
          "xp": 25,
          "durationMin": 5,
          "kind": "lesson",
          "steps": [
            {
              "id": "g9-chem-u5-l2-s1",
              "type": "concept",
              "kicker": "Sections 5.2.1–5.2.2 · Electron Transfer",
              "title": "Forming Cations, Anions & Lewis Formulas",
              "body": "An ionic bond forms between a metal (low IE, loses electrons → positive cation) and a nonmetal (high EA, gains electrons → negative anion). Opposite electrostatic charges attract strongly, as in NaCl (Na⁺ Cl⁻) or MgO (Mg²⁺ O²⁻). Lewis dot formulas show brackets and ionic charges.",
              "variant": "definition",
              "tipFromPip": "Watch the interactive electron-transfer animation for NaCl!",
              "textbookPage": "pp. 143–150",
              "animationId": "ionic-transfer",
              "workedSteps": [
                "Na (2,8,1) loses 1e⁻ → Na⁺ (2,8)",
                "Cl (2,8,7) gains 1e⁻ → Cl⁻ (2,8,8)",
                "Opposites attract → NaCl crystal lattice"
              ]
            },
            {
              "id": "g9-chem-u5-l2-s2",
              "type": "mcq",
              "prompt": "Which compound is formed by ionic bonding?",
              "options": [
                "NaCl",
                "CO₂",
                "HCl",
                "HBr"
              ],
              "correctIndex": 0,
              "explanation": "Unit 5 Review Q3: Na (metal) transfers an electron to Cl (nonmetal)."
            }
          ]
        },
        {
          "id": "g9-chem-u5-l3",
          "title": "5.2.3 Properties of Ionic Compounds",
          "shortLabel": "5.2.3 Properties",
          "xp": 20,
          "durationMin": 4,
          "kind": "lesson",
          "steps": [
            {
              "id": "g9-chem-u5-l3-s1",
              "type": "concept",
              "kicker": "Section 5.2.3 · Ionic Solids",
              "title": "Melting Point, Solubility & Conductivity",
              "body": "Because strong electrostatic forces hold ions in a rigid crystal lattice, ionic compounds are crystalline solids with HIGH melting and boiling points, are generally soluble in water, and conduct electricity when MOLTEN or DISSOLVED in water (when ions are free to move)—but NOT when solid.",
              "variant": "definition",
              "tipFromPip": "Solid ionic = locked ions (no current); liquid/aqueous = free ions (conducts)!",
              "textbookPage": "pp. 151–153"
            },
            {
              "id": "g9-chem-u5-l3-s2",
              "type": "mcq",
              "prompt": "When does sodium chloride (NaCl) conduct electricity?",
              "options": [
                "When molten or dissolved in water",
                "Only as a dry solid crystal",
                "Never under any condition",
                "Only when frozen below 0°C"
              ],
              "correctIndex": 0,
              "explanation": "Electric current requires mobile charged ions."
            }
          ]
        },
        {
          "id": "g9-chem-u5-l4",
          "title": "5.3.1–5.3.2 Covalent Bonding & Lewis Structures",
          "shortLabel": "5.3.1 Covalent",
          "xp": 25,
          "durationMin": 5,
          "kind": "lesson",
          "steps": [
            {
              "id": "g9-chem-u5-l4-s1",
              "type": "concept",
              "kicker": "Sections 5.3.1–5.3.2 · Sharing Pairs",
              "title": "Single, Double & Triple Covalent Bonds",
              "body": "A covalent bond forms when two nonmetal atoms SHARE one or more pairs of valence electrons. Sharing 1 pair = single bond (H–H, Cl–Cl); 2 pairs = double bond (O=O); 3 pairs = triple bond (N≡N). Unshared valence pairs are called lone pairs (e.g., H₂O has 2 lone pairs on O; CCl₄ has none on the central C).",
              "variant": "definition",
              "tipFromPip": "Explore the interactive covalent-sharing animation!",
              "textbookPage": "pp. 154–160",
              "animationId": "covalent-sharing"
            },
            {
              "id": "g9-chem-u5-l4-s2",
              "type": "mcq",
              "prompt": "How many electron pairs are shared in a triple covalent bond such as N≡N?",
              "options": [
                "3 pairs (6 electrons)",
                "1 pair (2 electrons)",
                "2 pairs (4 electrons)",
                "6 pairs (12 electrons)"
              ],
              "correctIndex": 0,
              "explanation": "Each bond line represents one shared pair of electrons."
            }
          ]
        },
        {
          "id": "g9-chem-u5-l5",
          "title": "5.3.3–5.3.4 Polarity & Coordinate Covalent Bonds",
          "shortLabel": "5.3.3–4 Polarity",
          "xp": 25,
          "durationMin": 5,
          "kind": "lesson",
          "steps": [
            {
              "id": "g9-chem-u5-l5-s1",
              "type": "concept",
              "kicker": "Sections 5.3.3–5.3.4 · Unequal Sharing",
              "title": "Polar vs Nonpolar & Dative Bonds",
              "body": "If two identical atoms share electrons equally (Cl₂, O₂, H₂), the bond is NONPOLAR covalent. If electronegativities differ significantly (HCl, H₂O), electrons pull closer to the more electronegative atom, creating partial charges (δ⁺, δ⁻)—a POLAR covalent bond. In a coordinate covalent (dative) bond, ONE atom supplies BOTH shared electrons (such as nitrogen donating its lone pair to H⁺ in NH₄⁺).",
              "variant": "definition",
              "tipFromPip": "Same atoms = nonpolar; different nonmetals = polar; one donor = dative!",
              "textbookPage": "pp. 160–166"
            },
            {
              "id": "g9-chem-u5-l5-s2",
              "type": "mcq",
              "prompt": "In a coordinate covalent (dative) bond:",
              "options": [
                "One atom supplies both electrons in the shared pair",
                "Metals transfer electrons to nonmetals",
                "No electrons are involved",
                "Protons are shared between nuclei"
              ],
              "correctIndex": 0,
              "explanation": "A lone-pair donor atom contributes both bonding electrons."
            }
          ]
        },
        {
          "id": "g9-chem-u5-l6",
          "title": "5.3.5 Properties of Covalent Compounds",
          "shortLabel": "5.3.5 Properties",
          "xp": 20,
          "durationMin": 4,
          "kind": "lesson",
          "steps": [
            {
              "id": "g9-chem-u5-l6-s1",
              "type": "concept",
              "kicker": "Section 5.3.5 · Molecular Properties",
              "title": "Why Covalent Compounds Differ from Ionic",
              "body": "Because intermolecular forces between separate molecules are relatively weak, most covalent compounds are gases, liquids, or soft low-melting solids, generally insoluble in water (if nonpolar), and POOR conductors of electricity in all states because they lack free ions.",
              "variant": "definition",
              "tipFromPip": "Low melting point + poor conductor = covalent!",
              "textbookPage": "pp. 166–167"
            },
            {
              "id": "g9-chem-u5-l6-s2",
              "type": "true-false",
              "statement": "Most simple covalent compounds have much lower melting points than ionic compounds.",
              "correctAnswer": true,
              "explanation": "Weak intermolecular forces between molecules take little energy to overcome."
            }
          ]
        },
        {
          "id": "g9-chem-u5-l7",
          "title": "5.4.1–5.4.2 Metallic Bonding & Properties",
          "shortLabel": "5.4 Metallic",
          "xp": 25,
          "durationMin": 5,
          "kind": "lesson",
          "steps": [
            {
              "id": "g9-chem-u5-l7-s1",
              "type": "concept",
              "kicker": "Sections 5.4.1–5.4.2 · Electron Sea",
              "title": "The Sea of Delocalized Electrons",
              "body": "In metals, valence electrons detach from individual atoms to form a mobile 'sea' of delocalized electrons surrounding a lattice of positive metal cations. This model explains metals' high electrical and thermal conductivity, malleability (sheets), ductility (wires), and shiny luster.",
              "variant": "definition",
              "tipFromPip": "See the electrons glide freely in the metallic sea animation!",
              "textbookPage": "pp. 167–170",
              "animationId": "metallic-electron-sea"
            },
            {
              "id": "g9-chem-u5-l7-s2",
              "type": "mcq",
              "prompt": "Why can metals be hammered into thin sheets (malleable) without shattering like ionic crystals?",
              "options": [
                "Positive ions can slide past each other inside the mobile electron sea",
                "Metals contain no electrons",
                "Metal atoms have covalent triple bonds",
                "Metals have empty nuclei"
              ],
              "correctIndex": 0,
              "explanation": "Delocalized electrons keep bonding the cations together even as layers shift."
            }
          ]
        },
        {
          "id": "g9-chem-u5-boss",
          "title": "Unit 5 Review Checkpoint",
          "shortLabel": "Unit 5 Review",
          "xp": 40,
          "durationMin": 6,
          "kind": "boss",
          "steps": [
            {
              "id": "g9-chem-u5-b1",
              "type": "mcq",
              "prompt": "Which of the following does NOT contain an ionic bond?",
              "options": [
                "Sulfur dioxide (SO₂)",
                "Sodium oxide (Na₂O)",
                "Silver oxide (Ag₂O)",
                "Sodium chloride (NaCl)"
              ],
              "correctIndex": 0,
              "explanation": "Unit 5 Review Q1: SO₂ is made of two nonmetals sharing electrons covalently."
            },
            {
              "id": "g9-chem-u5-b2",
              "type": "mcq",
              "prompt": "Which substance contains ions in its bonding model?",
              "options": [
                "Copper oxide (CuO)",
                "Copper metal (Cu)",
                "Carbon dioxide (CO₂)",
                "Carbon diamond (C)"
              ],
              "correctIndex": 0,
              "explanation": "Unit 5 Review Q2: CuO is an ionic compound of Cu²⁺ and O²⁻."
            },
            {
              "id": "g9-chem-u5-b3",
              "type": "mcq",
              "prompt": "Which molecule does NOT obey the octet rule on its central atom?",
              "options": [
                "BCl₃",
                "CH₄",
                "CCl₄",
                "CO₂"
              ],
              "correctIndex": 0,
              "explanation": "Unit 5 Review Q4: boron in BCl₃ has only 6 valence electrons around it."
            }
          ]
        }
      ]
    }
  ]
};

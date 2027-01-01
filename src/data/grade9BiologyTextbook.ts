import {Course} from '../types';

export const GRADE_9_BIOLOGY_TEXTBOOK: Course = {
  "id": "g9-bio",
  "grade": 9,
  "subject": "Biology",
  "shortTitle": "Biology · G9",
  "code": "BIO-09",
  "accent": "green",
  "textbookRef": "MoE New Curriculum (Aug 2023) · Grade 9 Biology Student Textbook (pp. 1–164)",
  "description": "Complete section-by-section Grade 9 Ethiopian New Curriculum Biology covering every topic from scientific method and microscopy through taxonomy, cells, reproduction, nutrition & disease, and ecology.",
  "textbookVerified": true,
  "units": [
    {
      "id": "g9-bio-u1",
      "unitNumber": 1,
      "title": "Introduction to Biology",
      "subtitle": "Sections 1.1–1.6: Scientific method, lab & field tools, microscope, safety (pp. 1–18)",
      "color": "green",
      "guideSummary": "Unit 1 defines Biology as the study of life, explains why we study it, teaches the step-by-step scientific method, introduces laboratory and field tools, walks through parts and safe handling of the light microscope, and sets core laboratory safety rules.",
      "guideNotes": [
        {
          "term": "Biology (1.1)",
          "detail": "From Greek 'bios' (life) and 'logos' (study); the scientific study of living organisms and their interactions with the environment."
        },
        {
          "term": "Scientific Method (1.3)",
          "detail": "Observation → Question → Hypothesis → Prediction → Experiment (controlled variables) → Results/Analysis → Conclusion."
        },
        {
          "term": "Light vs Electron Microscope (1.5)",
          "detail": "Light microscopes use visible light and glass lenses (up to ~1500x); electron microscopes use electron beams for far higher resolution and magnification."
        },
        {
          "term": "Laboratory Safety (1.6)",
          "detail": "Never return unused chemicals to original bottles, wear goggles/gloves, label containers, and follow hazard signs."
        }
      ],
      "lessons": [
        {
          "id": "g9-bio-u1-l1",
          "title": "1.1 Definition of Biology",
          "shortLabel": "1.1 Biology",
          "xp": 20,
          "durationMin": 4,
          "kind": "lesson",
          "steps": [
            {
              "id": "g9-bio-u1-l1-s1",
              "type": "concept",
              "kicker": "Section 1.1 · Meaning of Biology",
              "title": "What Is Biology?",
              "body": "Biology comes from two Greek words: 'bios' meaning life and 'logos' meaning study. It is the scientific study of living things—their structure, function, growth, origin, evolution, and distribution—and how they interact with one another and their environment.",
              "variant": "definition",
              "tipFromPip": "Split Greek roots in exams: bios = life, logos = study!",
              "textbookPage": "p. 1",
              "workedSteps": [
                "Botany: study of plants.",
                "Zoology: study of animals.",
                "Microbiology: study of microscopic organisms.",
                "Ecology: study of organisms and their environment."
              ]
            },
            {
              "id": "g9-bio-u1-l1-s2",
              "type": "mcq",
              "prompt": "Which two Greek words form the term 'Biology'?",
              "options": [
                "bios (life) and logos (study)",
                "bio (earth) and logy (numbers)",
                "biot (cell) and gen (origin)",
                "vita (air) and scope (look)"
              ],
              "correctIndex": 0,
              "explanation": "'Bios' means life and 'logos' means study in Greek."
            },
            {
              "id": "g9-bio-u1-l1-s3",
              "type": "true-false",
              "statement": "Microbiology is the branch of Biology that studies organisms too small to be seen with the naked eye.",
              "correctAnswer": true,
              "explanation": "Microbiology focuses on bacteria, viruses, fungi, and microscopic protists."
            }
          ]
        },
        {
          "id": "g9-bio-u1-l2",
          "title": "1.2 Why Do We Study Biology?",
          "shortLabel": "1.2 Why Study",
          "xp": 20,
          "durationMin": 4,
          "kind": "lesson",
          "steps": [
            {
              "id": "g9-bio-u1-l2-s1",
              "type": "concept",
              "kicker": "Section 1.2 · Relevance of Biology",
              "title": "Why Biology Matters in Daily Life",
              "body": "Studying biology helps society solve real challenges in medicine, agriculture, environmental conservation, biotechnology, and public health. Understanding living systems lets us improve crop yields, prevent and treat diseases, protect biodiversity, and manage natural resources sustainably.",
              "variant": "definition",
              "tipFromPip": "Think of Ethiopia's agriculture, vaccines, and forest conservation!",
              "textbookPage": "p. 2",
              "workedSteps": [
                "Medicine & health: vaccines, antibiotics, nutrition, disease control.",
                "Agriculture: improved seeds, pest control, livestock breeding.",
                "Environment: protecting endangered species like the Walia ibex and Ethiopian wolf."
              ]
            },
            {
              "id": "g9-bio-u1-l2-s2",
              "type": "mcq",
              "prompt": "Developing disease-resistant crops like improved teff and wheat is mainly an application of biology in:",
              "options": [
                "Agriculture",
                "Astronomy",
                "Metallurgy",
                "Cartography"
              ],
              "correctIndex": 0,
              "explanation": "Biology drives improved seeds, soil health, and pest management in agriculture."
            }
          ]
        },
        {
          "id": "g9-bio-u1-l3",
          "title": "1.3 The Scientific Method",
          "shortLabel": "1.3 Sci Method",
          "xp": 25,
          "durationMin": 5,
          "kind": "lesson",
          "steps": [
            {
              "id": "g9-bio-u1-l3-s1",
              "type": "concept",
              "kicker": "Section 1.3 · Inquiry Steps",
              "title": "Steps of the Scientific Method",
              "body": "Biologists investigate problems systematically through ordered steps: (1) Observation, (2) Asking a question, (3) Formulating a testable hypothesis, (4) Making a prediction, (5) Designing and conducting a controlled experiment, (6) Collecting and analyzing results, and (7) Drawing a conclusion (and communicating findings).",
              "variant": "formula",
              "tipFromPip": "Never confuse a hypothesis with a random guess—it must be testable!",
              "textbookPage": "pp. 2–4",
              "formula": "Observation → Question → Hypothesis → Prediction → Experiment → Results → Conclusion",
              "formulaLabel": "Standard Scientific Method Sequence",
              "callout": "A hypothesis is a possible, testable explanation for an observation."
            },
            {
              "id": "g9-bio-u1-l3-s2",
              "type": "concept",
              "kicker": "Section 1.3 · Controlled Experiments",
              "title": "Variables & Control Groups",
              "body": "A fair experiment changes only ONE factor at a time while holding everything else constant. The independent variable is what you deliberately change; the dependent variable is what you measure; controlled variables stay the same. A control group provides a baseline for comparison.",
              "variant": "definition",
              "tipFromPip": "Change one thing, measure one thing, keep the rest identical!",
              "textbookPage": "pp. 3–4",
              "workedSteps": [
                "Independent variable: the manipulated factor (e.g., light intensity).",
                "Dependent variable: the measured response (e.g., plant height).",
                "Control group: receives no treatment for fair comparison."
              ]
            },
            {
              "id": "g9-bio-u1-l3-s3",
              "type": "mcq",
              "prompt": "Which of the following is the correct sequence of the scientific method?",
              "options": [
                "Observation → Question → Hypothesis → Prediction → Experiment → Results → Conclusion",
                "Experiment → Conclusion → Question → Observation",
                "Question → Observation → Experiment → Opinion → Hypothesis",
                "Hypothesis → Conclusion → Observation → Results"
              ],
              "correctIndex": 0,
              "explanation": "From Unit 1 Review Question 2: inquiry begins with observation and question, then hypothesis, prediction, experiment, results, and conclusion."
            },
            {
              "id": "g9-bio-u1-l3-s4",
              "type": "fill-blank",
              "promptBefore": "In biology, a possible and testable explanation for an observation is called a ",
              "promptAfter": ".",
              "wordBank": [
                "hypothesis",
                "conclusion",
                "variable",
                "control"
              ],
              "correctAnswer": "hypothesis",
              "explanation": "A hypothesis guides predictions and controlled testing."
            }
          ]
        },
        {
          "id": "g9-bio-u1-l4",
          "title": "1.4.1 Laboratory Tools of a Biologist",
          "shortLabel": "1.4.1 Lab Tools",
          "xp": 25,
          "durationMin": 5,
          "kind": "lesson",
          "steps": [
            {
              "id": "g9-bio-u1-l4-s1",
              "type": "concept",
              "kicker": "Section 1.4.1 · Equipment",
              "title": "Common Biology Laboratory Tools",
              "body": "Biologists use specialized glassware and instruments to measure, mix, heat, grind, and dissect specimens accurately. Knowing the exact function of each tool keeps experiments accurate and safe.",
              "variant": "definition",
              "tipFromPip": "Pair each tool with its main action: measure, grind, hold, or wash!",
              "textbookPage": "pp. 5–9",
              "workedSteps": [
                "Test tubes & rack: hold small liquid samples upright.",
                "Flasks (conical/round-bottom): mix, swirl, and boil liquids safely.",
                "Dropper (pipette): transfer small drops of liquid.",
                "Wash bottle: rinse glassware with distilled water.",
                "Spatula: transfer small solid powders.",
                "Mortar and pestle: grind solid samples into powder.",
                "Dissecting pan & kit: hold specimens during dissection."
              ]
            },
            {
              "id": "g9-bio-u1-l4-s2",
              "type": "match-pairs",
              "prompt": "Match each biology laboratory tool to its correct function:",
              "pairs": [
                {
                  "id": "g9-bio-u1-l4-s2-p1",
                  "left": "Mortar and pestle",
                  "right": "Grinds solid specimens into fine powder"
                },
                {
                  "id": "g9-bio-u1-l4-s2-p2",
                  "left": "Dropper",
                  "right": "Transfers small drops of liquid"
                },
                {
                  "id": "g9-bio-u1-l4-s2-p3",
                  "left": "Spatula",
                  "right": "Scoops small amounts of solid powder"
                },
                {
                  "id": "g9-bio-u1-l4-s2-p4",
                  "left": "Test tube rack",
                  "right": "Holds test tubes upright safely"
                }
              ],
              "explanation": "These tools are directly tested in Unit 1 Review Question 6."
            }
          ]
        },
        {
          "id": "g9-bio-u1-l5",
          "title": "1.4.2 Field Tools of a Biologist",
          "shortLabel": "1.4.2 Field Tools",
          "xp": 20,
          "durationMin": 4,
          "kind": "lesson",
          "steps": [
            {
              "id": "g9-bio-u1-l5-s1",
              "type": "concept",
              "kicker": "Section 1.4.2 · Outdoor Study",
              "title": "Field Tools for Ecological Study",
              "body": "Outside the lab, biologists collect samples, measure weather or soil, and observe organisms in their habitats using portable field tools.",
              "variant": "definition",
              "tipFromPip": "Think: catching insects, measuring plots, finding direction, zooming in!",
              "textbookPage": "p. 10",
              "workedSteps": [
                "Sweep net / insect net: capture flying insects or aquatic organisms.",
                "Quadrat: square frame used to sample plant populations.",
                "Pooter: gentle suction device for collecting small insects.",
                "GPS / compass: locate sampling sites and directions.",
                "Binoculars & hand lens: observe wildlife and small features.",
                "Collecting jars & plant press: preserve specimens for study."
              ]
            },
            {
              "id": "g9-bio-u1-l5-s2",
              "type": "mcq",
              "prompt": "Which field tool is a square frame placed on the ground to estimate plant population density?",
              "options": [
                "Quadrat",
                "Mortar and pestle",
                "Bunsen burner",
                "Centrifuge"
              ],
              "correctIndex": 0,
              "explanation": "Quadrats mark standard areas for counting stationary plants or slow organisms."
            }
          ]
        },
        {
          "id": "g9-bio-u1-l6",
          "title": "1.5.1 Parts & Functions of the Light Microscope",
          "shortLabel": "1.5.1 Microscope",
          "xp": 25,
          "durationMin": 5,
          "kind": "lesson",
          "steps": [
            {
              "id": "g9-bio-u1-l6-s1",
              "type": "concept",
              "kicker": "Section 1.5.1 · Optics & Parts",
              "title": "Anatomy of the Compound Light Microscope",
              "body": "The light microscope magnifies tiny objects using visible light and glass lenses. Total magnification equals eyepiece magnification multiplied by objective lens magnification. Switching between low-, medium-, and high-power objectives lets you first locate a specimen and then inspect fine detail.",
              "variant": "formula",
              "tipFromPip": "Try the interactive microscope view to see how lenses focus light!",
              "textbookPage": "pp. 10–12",
              "animationId": "microscope-optics",
              "formula": "Total Magnification = Eyepiece (Ocular) × Objective",
              "formulaLabel": "Compound Microscope Magnification",
              "workedSteps": [
                "Eyepiece (ocular lens): magnifies image you view (usually 10x).",
                "Objective lenses (4x, 10x, 40x, 100x oil immersion): primary magnifiers.",
                "Coarse & fine adjustment knobs: rough and sharp focusing.",
                "Diaphragm & condenser: regulate light amount reaching the specimen.",
                "Stage & clips: hold the glass slide flat.",
                "Arm & base: support and carry the microscope safely."
              ]
            },
            {
              "id": "g9-bio-u1-l6-s2",
              "type": "concept",
              "kicker": "Section 1.5.1 · Light vs Electron",
              "title": "Light Microscope vs Electron Microscope",
              "body": "A light microscope uses visible light and glass lenses to view living or preserved cells at lower magnification (~1,000–1,500x). An electron microscope uses a beam of electrons and electromagnets to achieve much higher magnification and resolution, revealing tiny organelles and viruses—but specimens must be dead and in a vacuum.",
              "variant": "definition",
              "tipFromPip": "Light = glass lenses & can view live cells; Electron = beam & ultra-detail!",
              "textbookPage": "pp. 11–12",
              "callout": "Immersion oil is added with the 100x objective to prevent light refraction and increase resolution."
            },
            {
              "id": "g9-bio-u1-l6-s3",
              "type": "mcq",
              "prompt": "If the eyepiece is 10x and the objective lens is 40x, what is the total magnification?",
              "options": [
                "400x",
                "50x",
                "4,000x",
                "4x"
              ],
              "correctIndex": 0,
              "explanation": "Total magnification = 10 × 40 = 400x."
            },
            {
              "id": "g9-bio-u1-l6-s4",
              "type": "true-false",
              "statement": "Closing the iris diaphragm increases the brightness of the field of view.",
              "correctAnswer": false,
              "explanation": "Closing the diaphragm restricts light, making the field dimmer while increasing contrast."
            }
          ]
        },
        {
          "id": "g9-bio-u1-l7",
          "title": "1.5.2 Handling & Using a Light Microscope",
          "shortLabel": "1.5.2 Using Scope",
          "xp": 20,
          "durationMin": 4,
          "kind": "lesson",
          "steps": [
            {
              "id": "g9-bio-u1-l7-s1",
              "type": "concept",
              "kicker": "Section 1.5.2 · Safe Operation",
              "title": "Proper Microscope Handling & Focusing",
              "body": "Always carry a microscope with TWO hands—one holding the arm and the other supporting the base. Start focusing with the lowest-power objective (4x or 10x). Move the objective AWAY from the slide while looking through the eyepiece so you never crush the slide or scratch the lens. Use only the fine focus knob under high power.",
              "variant": "definition",
              "tipFromPip": "Two hands to carry; move objective AWAY while focusing!",
              "textbookPage": "p. 13",
              "workedSteps": [
                "1. Place microscope flat away from table edge.",
                "2. Select low-power objective and open diaphragm.",
                "3. Secure slide with stage clips over light hole.",
                "4. Focus upward (away from slide) with coarse knob.",
                "5. Switch to higher power and sharpen with fine knob only."
              ]
            },
            {
              "id": "g9-bio-u1-l7-s2",
              "type": "mcq",
              "prompt": "Why should you focus a microscope by moving the objective lens away from the specimen?",
              "options": [
                "To avoid crushing the slide and damaging the objective lens",
                "To make the image upside down",
                "To switch off the light automatically",
                "To avoid using the eyepiece"
              ],
              "correctIndex": 0,
              "explanation": "From Unit 1 Review Question 10: moving away prevents accidental collision between the lens and slide."
            }
          ]
        },
        {
          "id": "g9-bio-u1-l8",
          "title": "1.6 General Laboratory Safety Rules",
          "shortLabel": "1.6 Safety Rules",
          "xp": 20,
          "durationMin": 4,
          "kind": "lesson",
          "steps": [
            {
              "id": "g9-bio-u1-l8-s1",
              "type": "concept",
              "kicker": "Section 1.6 · Lab Safety",
              "title": "Essential Safety Rules & Hazard Symbols",
              "body": "Laboratory safety protects you, classmates, and equipment. Wear protective gear (lab coat, goggles, gloves, closed shoes), tie back hair, never eat or drink in the lab, read labels before pouring, and NEVER return leftover chemicals to their original container (to prevent contamination).",
              "variant": "definition",
              "tipFromPip": "Never pour unused chemicals back into stock bottles!",
              "textbookPage": "pp. 14–16",
              "workedSteps": [
                "Wear a respirator mask when handling toxic volatile fumes.",
                "Never let chemicals touch bare skin or open eyes.",
                "Point heated test tubes away from yourself and classmates.",
                "Recognize standard hazard signs: flammable, corrosive, toxic, biohazard, radioactive."
              ]
            },
            {
              "id": "g9-bio-u1-l8-s2",
              "type": "mcq",
              "prompt": "Which of the following is NOT a correct method for handling laboratory chemicals?",
              "options": [
                "Returning unused leftover chemicals back into their original container",
                "Wearing a mask when handling toxic chemicals",
                "Keeping chemicals off bare skin",
                "Keeping chemical containers tightly closed"
              ],
              "correctIndex": 0,
              "explanation": "From Unit 1 Review Question 4: returning leftovers can contaminate the entire stock bottle."
            }
          ]
        },
        {
          "id": "g9-bio-u1-boss",
          "title": "Unit 1 Review Checkpoint",
          "shortLabel": "Unit 1 Review",
          "xp": 40,
          "durationMin": 6,
          "kind": "boss",
          "steps": [
            {
              "id": "g9-bio-u1-b1",
              "type": "mcq",
              "prompt": "Which of the following is NOT a property of life?",
              "options": [
                "Populations of organisms rarely change over time",
                "Living things exhibit complex, ordered organization",
                "Organisms take in and use energy",
                "Organisms reproduce their own kind"
              ],
              "correctIndex": 0,
              "explanation": "Unit 1 Review Q1: living populations evolve and adapt over time rather than staying fixed."
            },
            {
              "id": "g9-bio-u1-b2",
              "type": "mcq",
              "prompt": "Why does a compound microscope carry several objective lenses?",
              "options": [
                "To view specimens at different magnifications and fields of view",
                "To replace the eyepiece lens",
                "To generate electricity",
                "To dry wet slides faster"
              ],
              "correctIndex": 0,
              "explanation": "Unit 1 Review Q8: low power finds the specimen; high power magnifies fine details."
            },
            {
              "id": "g9-bio-u1-b3",
              "type": "fill-blank",
              "promptBefore": "When using the 100x high-power objective, biologists add ",
              "promptAfter": " to reduce light refraction and sharpen the image.",
              "wordBank": [
                "immersion oil",
                "distilled alcohol",
                "sodium chloride",
                "sand"
              ],
              "correctAnswer": "immersion oil",
              "explanation": "Unit 1 Review Q11: immersion oil prevents light bending between slide and lens."
            }
          ]
        }
      ]
    },
    {
      "id": "g9-bio-u2",
      "unitNumber": 2,
      "title": "Characteristics and Classification of Organisms",
      "subtitle": "Sections 2.1–2.7: Living traits, taxonomy, binomial naming, 5 kingdoms, Ethiopian species (pp. 19–43)",
      "color": "teal",
      "guideSummary": "Unit 2 covers the seven characteristics of living things, principles and hierarchies of taxonomy, Linnaean binomial nomenclature, common endemic Ethiopian plants and animals, Whittaker's five-kingdom system (Monera, Protista, Fungi, Plantae, Animalia), dichotomous keys, and renowned Ethiopian taxonomists.",
      "guideNotes": [
        {
          "term": "Characteristics of Life (2.1)",
          "detail": "Movement, Respiration, Sensitivity, Growth, Reproduction, Excretion, Nutrition (MRS GREN), plus cellular organization and adaptation."
        },
        {
          "term": "Taxonomic Hierarchy (2.2.2)",
          "detail": "Domain → Kingdom → Phylum (Division) → Class → Order → Family → Genus → Species."
        },
        {
          "term": "Binomial Nomenclature (2.4)",
          "detail": "Two-part Latin name: Capitalized Genus + lowercase specific epithet, italicized in print or underlined by hand (e.g., Homo sapiens, Eragrostis tef)."
        },
        {
          "term": "Five Kingdoms (2.6)",
          "detail": "Monera (prokaryotes), Protista (mostly unicellular eukaryotes), Fungi (absorptive heterotrophs, chitin cell wall), Plantae (autotrophs, cellulose), Animalia (multicellular heterotrophs, no cell wall)."
        },
        {
          "term": "Ethiopian Taxonomists (2.7)",
          "detail": "Prof. Sebsebe Demissew, Dr. Mesfin Taddese, Prof. Ensermu Kelbessa, Prof. Silesh Nemomissa, and Prof. Abebe Getahun."
        }
      ],
      "lessons": [
        {
          "id": "g9-bio-u2-l1",
          "title": "2.1 Characteristics of Living Things",
          "shortLabel": "2.1 Living Traits",
          "xp": 20,
          "durationMin": 4,
          "kind": "lesson",
          "steps": [
            {
              "id": "g9-bio-u2-l1-s1",
              "type": "concept",
              "kicker": "Section 2.1 · MRS GREN",
              "title": "Defining Traits of Living Organisms",
              "body": "All living organisms share core life processes remembered by MRS GREN: Movement, Respiration (releasing energy from food), Sensitivity (responding to stimuli), Growth (permanent increase in size/cells), Reproduction (producing offspring), Excretion (removing metabolic waste), and Nutrition (obtaining food). They are also composed of cells and maintain homeostasis.",
              "variant": "definition",
              "tipFromPip": "Use MRS GREN as your instant checklist for living things!",
              "textbookPage": "pp. 19–20",
              "workedSteps": [
                "M – Movement",
                "R – Respiration",
                "S – Sensitivity",
                "G – Growth",
                "R – Reproduction",
                "E – Excretion",
                "N – Nutrition"
              ]
            },
            {
              "id": "g9-bio-u2-l1-s2",
              "type": "mcq",
              "prompt": "Which life process specifically removes toxic metabolic waste products from an organism's body?",
              "options": [
                "Excretion",
                "Respiration",
                "Sensitivity",
                "Reproduction"
              ],
              "correctIndex": 0,
              "explanation": "Excretion eliminates wastes such as CO2 and urea produced by chemical reactions inside cells."
            }
          ]
        },
        {
          "id": "g9-bio-u2-l2",
          "title": "2.2.1 Principles of Classification",
          "shortLabel": "2.2.1 Taxonomy",
          "xp": 20,
          "durationMin": 4,
          "kind": "lesson",
          "steps": [
            {
              "id": "g9-bio-u2-l2-s1",
              "type": "concept",
              "kicker": "Section 2.2.1 · Taxonomy Basics",
              "title": "What Is Taxonomy & Why Classify?",
              "body": "Taxonomy is the science of identifying, naming, and classifying living organisms into meaningful ordered groups. Traditionally, biologists classified organisms by shared morphology and anatomy; modern taxonomy also compares DNA and molecular sequences to reveal evolutionary relationships.",
              "variant": "definition",
              "tipFromPip": "Classify by shared descent and structure—not just where things live!",
              "textbookPage": "p. 21",
              "callout": "Carolus Linnaeus (1707–1778) is known as the Father of Taxonomy."
            },
            {
              "id": "g9-bio-u2-l2-s2",
              "type": "true-false",
              "statement": "Modern taxonomy uses DNA and molecular evidence in addition to physical anatomy to classify organisms.",
              "correctAnswer": true,
              "explanation": "Molecular comparisons reveal evolutionary relationships that body shape alone can hide."
            }
          ]
        },
        {
          "id": "g9-bio-u2-l3",
          "title": "2.2.2 Taxonomic Hierarchies",
          "shortLabel": "2.2.2 Hierarchy",
          "xp": 25,
          "durationMin": 5,
          "kind": "lesson",
          "steps": [
            {
              "id": "g9-bio-u2-l3-s1",
              "type": "concept",
              "kicker": "Section 2.2.2 · Ranks",
              "title": "The Eight Taxonomic Ranks",
              "body": "Organisms are grouped into nested ranks from broadest to most specific: Domain → Kingdom → Phylum (called Division in plants) → Class → Order → Family → Genus → Species. The three domains are Archaea, Bacteria, and Eukarya.",
              "variant": "formula",
              "tipFromPip": "Remember: Dear King Philip Came Over For Good Soup!",
              "textbookPage": "pp. 22–24",
              "formula": "Domain → Kingdom → Phylum/Division → Class → Order → Family → Genus → Species",
              "formulaLabel": "Broadest to Most Specific Rank",
              "workedSteps": [
                "Species: group of organisms that can interbreed to produce fertile offspring.",
                "Moving down the hierarchy: fewer organisms, more shared characteristics."
              ]
            },
            {
              "id": "g9-bio-u2-l3-s2",
              "type": "mcq",
              "prompt": "Which rank contains the most closely related organisms capable of producing fertile offspring together?",
              "options": [
                "Species",
                "Kingdom",
                "Class",
                "Order"
              ],
              "correctIndex": 0,
              "explanation": "Species is the smallest, most specific standard taxonomic rank."
            },
            {
              "id": "g9-bio-u2-l3-s3",
              "type": "fill-blank",
              "promptBefore": "In plant classification, the rank equivalent to Phylum in animals is called ",
              "promptAfter": ".",
              "wordBank": [
                "Division",
                "Domain",
                "Family",
                "Genus"
              ],
              "correctAnswer": "Division",
              "explanation": "Botanists use 'Division' between Kingdom and Class."
            }
          ]
        },
        {
          "id": "g9-bio-u2-l4",
          "title": "2.3 Relevance of Classification",
          "shortLabel": "2.3 Relevance",
          "xp": 20,
          "durationMin": 4,
          "kind": "lesson",
          "steps": [
            {
              "id": "g9-bio-u2-l4-s1",
              "type": "concept",
              "kicker": "Section 2.3 · Practical Value",
              "title": "Why Classification Is Essential",
              "body": "Classification brings order to millions of known species. It provides a universal framework for studying living and extinct organisms, predicting traits of newly discovered species, and guiding practical work in agriculture, forestry, medicine, and conservation.",
              "variant": "definition",
              "tipFromPip": "One universal system lets Ethiopian and global scientists share data!",
              "textbookPage": "p. 24",
              "workedSteps": [
                "Agriculture: identifying crop pests and wild relatives of teff or coffee.",
                "Medicine: distinguishing harmful pathogens from harmless microbes.",
                "Conservation: prioritizing endangered endemic species."
              ]
            },
            {
              "id": "g9-bio-u2-l4-s2",
              "type": "true-false",
              "statement": "Taxonomy helps scientists predict characteristics of closely related organisms.",
              "correctAnswer": true,
              "explanation": "Organisms in the same genus or family share many biological traits."
            }
          ]
        },
        {
          "id": "g9-bio-u2-l5",
          "title": "2.4 Linnaean Binomial Nomenclature",
          "shortLabel": "2.4 Binomial",
          "xp": 25,
          "durationMin": 5,
          "kind": "lesson",
          "steps": [
            {
              "id": "g9-bio-u2-l5-s1",
              "type": "concept",
              "kicker": "Section 2.4 · Scientific Naming",
              "title": "Rules of Binomial Nomenclature",
              "body": "Introduced by Carolus Linnaeus, the binomial system gives every species a unique two-part scientific name: the Genus name followed by the specific epithet. Writing rules are strict: capitalize the FIRST letter of the Genus, write the specific epithet in ALL lowercase, italicize when printed, and underline each word separately when handwritten.",
              "variant": "trick",
              "tipFromPip": "Big Genus, little species, italics or underline!",
              "textbookPage": "p. 25",
              "formula": "Genus species  (e.g., Homo sapiens, Panthera leo)",
              "formulaLabel": "Binomial Naming Format",
              "workedSteps": [
                "Correct printed: Canis simensis (Ethiopian wolf)",
                "Incorrect: canis Simensis or CANIS SIMENSIS"
              ]
            },
            {
              "id": "g9-bio-u2-l5-s2",
              "type": "mcq",
              "prompt": "Which scientific name is written correctly according to binomial nomenclature rules?",
              "options": [
                "Capra walie",
                "capra walie",
                "Capra Walie",
                "CAPRA WALIE"
              ],
              "correctIndex": 0,
              "explanation": "Only the first letter of the genus name (Capra) is capitalized; the specific epithet (walie) is lowercase."
            }
          ]
        },
        {
          "id": "g9-bio-u2-l6",
          "title": "2.5 Common Ethiopian Animals, Plants & Dichotomous Keys",
          "shortLabel": "2.5 Ethiopian Taxa",
          "xp": 25,
          "durationMin": 5,
          "kind": "lesson",
          "steps": [
            {
              "id": "g9-bio-u2-l6-s1",
              "type": "concept",
              "kicker": "Section 2.5 · Endemic Biodiversity",
              "title": "Common Ethiopian Species & Scientific Names",
              "body": "Ethiopia is a biodiversity hotspot with diverse climate zones and topography, and a primary center of diversity for crops like noug, teff, and Ethiopian mustard. Memorize the scientific names from Table 1 of your textbook.",
              "variant": "definition",
              "tipFromPip": "Table 1 is a classic exam favorite—pair local and Latin names!",
              "textbookPage": "pp. 26–27",
              "workedSteps": [
                "Ethiopian wolf: Canis simensis (endemic)",
                "Walia ibex: Capra walie (endemic)",
                "Gelada baboon: Theropithecus gelada (endemic)",
                "Wattled ibis: Bostrychia carunculata",
                "African elephant: Loxodonta africana",
                "Enset: Ensete ventricosum",
                "Teff: Eragrostis tef",
                "Noug: Guizotia abyssinica"
              ]
            },
            {
              "id": "g9-bio-u2-l6-s2",
              "type": "concept",
              "kicker": "Section 2.5 · Identification",
              "title": "Using Dichotomous Keys",
              "body": "A dichotomous key identifies unfamiliar organisms through a series of paired, contrasting choices ('dichotomous' means 'two branches'). At each step you pick the statement that matches your specimen until you reach its exact name.",
              "variant": "definition",
              "tipFromPip": "Always follow one step at a time—two choices per couplet!",
              "textbookPage": "pp. 27–28"
            },
            {
              "id": "g9-bio-u2-l6-s3",
              "type": "match-pairs",
              "prompt": "Match each Ethiopian organism with its correct scientific name:",
              "pairs": [
                {
                  "id": "g9-bio-u2-l6-s3-p1",
                  "left": "Ethiopian wolf",
                  "right": "Canis simensis"
                },
                {
                  "id": "g9-bio-u2-l6-s3-p2",
                  "left": "Walia ibex",
                  "right": "Capra walie"
                },
                {
                  "id": "g9-bio-u2-l6-s3-p3",
                  "left": "Teff",
                  "right": "Eragrostis tef"
                },
                {
                  "id": "g9-bio-u2-l6-s3-p4",
                  "left": "Enset",
                  "right": "Ensete ventricosum"
                }
              ],
              "explanation": "All four appear in Grade 9 Biology Table 1 (p. 26)."
            }
          ]
        },
        {
          "id": "g9-bio-u2-l7",
          "title": "2.6.1 Kingdom Monera",
          "shortLabel": "2.6.1 Monera",
          "xp": 20,
          "durationMin": 4,
          "kind": "lesson",
          "steps": [
            {
              "id": "g9-bio-u2-l7-s1",
              "type": "concept",
              "kicker": "Section 2.6.1 · Prokaryotes",
              "title": "Kingdom Monera (Bacteria & Archaea)",
              "body": "In Whittaker's five-kingdom scheme, Monera includes all prokaryotic organisms—tiny, mostly unicellular organisms WITHOUT a true membrane-bound nucleus or membrane-bound organelles. They typically have a cell wall and reproduce mainly asexually (binary fission).",
              "variant": "definition",
              "tipFromPip": "Monera = No true nucleus (prokaryotes)!",
              "textbookPage": "pp. 28–30",
              "workedSteps": [
                "Includes Bacteria and Archaea.",
                "Some are autotrophs (cyanobacteria); many are heterotrophs/decomposers.",
                "Shapes include spherical (cocci), rod (bacilli), and spiral (spirilla)."
              ]
            },
            {
              "id": "g9-bio-u2-l7-s2",
              "type": "mcq",
              "prompt": "What key cellular feature defines Kingdom Monera?",
              "options": [
                "Lack of a true membrane-bound nucleus",
                "Presence of cellulose cell walls and flowers",
                "Multicellular nervous system",
                "Chitin cell walls and hyphae"
              ],
              "correctIndex": 0,
              "explanation": "Monera consists of prokaryotes without a nucleus or endomembrane system."
            }
          ]
        },
        {
          "id": "g9-bio-u2-l8",
          "title": "2.6.2 Kingdom Protista",
          "shortLabel": "2.6.2 Protista",
          "xp": 20,
          "durationMin": 4,
          "kind": "lesson",
          "steps": [
            {
              "id": "g9-bio-u2-l8-s1",
              "type": "concept",
              "kicker": "Section 2.6.2 · Diverse Eukaryotes",
              "title": "Kingdom Protista",
              "body": "Protists are eukaryotic organisms (have a true nucleus) that do not fit neatly into Plants, Animals, or Fungi. Most are unicellular, live in aquatic or moist environments, and include plant-like algae (photosynthetic), animal-like protozoa (Amoeba, Paramecium, Plasmodium), and fungus-like slime molds.",
              "variant": "definition",
              "tipFromPip": "Protista = mostly single-celled eukaryotes (nucleus inside)!",
              "textbookPage": "pp. 31–32",
              "workedSteps": [
                "Algae: autotrophic protists producing oxygen.",
                "Protozoa: heterotrophic protists (e.g., Plasmodium causes malaria, Amoeba moves with pseudopodia)."
              ]
            },
            {
              "id": "g9-bio-u2-l8-s2",
              "type": "true-false",
              "statement": "Protists are eukaryotic organisms because their cells contain a true nucleus.",
              "correctAnswer": true,
              "explanation": "Unlike Monera, Protista belong to Domain Eukarya."
            }
          ]
        },
        {
          "id": "g9-bio-u2-l9",
          "title": "2.6.3 Kingdom Fungi",
          "shortLabel": "2.6.3 Fungi",
          "xp": 20,
          "durationMin": 4,
          "kind": "lesson",
          "steps": [
            {
              "id": "g9-bio-u2-l9-s1",
              "type": "concept",
              "kicker": "Section 2.6.3 · Decomposers",
              "title": "Kingdom Fungi",
              "body": "Fungi are eukaryotic, mostly multicellular organisms (yeast is unicellular) with cell walls made of CHITIN (not cellulose). They have NO chlorophyll, so they cannot photosynthesize; instead they are heterotrophic decomposers/parasites that digest food outside their bodies and absorb nutrients. Most consist of thread-like hyphae forming a mycelium.",
              "variant": "definition",
              "tipFromPip": "Fungi = chitin cell wall + external digestion (no photosynthesis)!",
              "textbookPage": "pp. 33–34",
              "workedSteps": [
                "Examples: yeast (bread/tella fermentation), molds, mushrooms.",
                "Play a vital ecological role as decomposers recycling nutrients."
              ]
            },
            {
              "id": "g9-bio-u2-l9-s2",
              "type": "mcq",
              "prompt": "What material makes up the cell wall of fungi?",
              "options": [
                "Chitin",
                "Cellulose",
                "Starch",
                "Glycogen"
              ],
              "correctIndex": 0,
              "explanation": "Fungal cell walls contain chitin, distinguishing them from plant cellulose walls."
            }
          ]
        },
        {
          "id": "g9-bio-u2-l10",
          "title": "2.6.4 Kingdom Plantae",
          "shortLabel": "2.6.4 Plantae",
          "xp": 20,
          "durationMin": 4,
          "kind": "lesson",
          "steps": [
            {
              "id": "g9-bio-u2-l10-s1",
              "type": "concept",
              "kicker": "Section 2.6.4 · Autotrophs",
              "title": "Kingdom Plantae",
              "body": "Plants are multicellular eukaryotes with CELLULOSE cell walls and chlorophyll in chloroplasts. They are autotrophs that make their own food via photosynthesis. Major groups include non-vascular bryophytes (mosses), seedless vascular pteridophytes (ferns), naked-seed gymnosperms (conifers), and flowering angiosperms (monocots and dicots).",
              "variant": "definition",
              "tipFromPip": "From moss (no vessels) to flowering plants (seeds in fruits)!",
              "textbookPage": "pp. 35–36",
              "workedSteps": [
                "Bryophytes: no true roots, stems, or vascular tissue.",
                "Pteridophytes: vascular tissue, reproduce by spores.",
                "Gymnosperms: 'naked seeds' in cones.",
                "Angiosperms: flowers and seeds enclosed in fruits."
              ]
            },
            {
              "id": "g9-bio-u2-l10-s2",
              "type": "mcq",
              "prompt": "Which plant group produces seeds enclosed inside flowers and fruits?",
              "options": [
                "Angiosperms",
                "Bryophytes",
                "Pteridophytes",
                "Fungi"
              ],
              "correctIndex": 0,
              "explanation": "Angiosperms are flowering plants whose seeds develop inside fruits."
            }
          ]
        },
        {
          "id": "g9-bio-u2-l11",
          "title": "2.6.5 Kingdom Animalia",
          "shortLabel": "2.6.5 Animalia",
          "xp": 25,
          "durationMin": 5,
          "kind": "lesson",
          "steps": [
            {
              "id": "g9-bio-u2-l11-s1",
              "type": "concept",
              "kicker": "Section 2.6.5 · Multicellular Heterotrophs",
              "title": "Kingdom Animalia: Invertebrates & Vertebrates",
              "body": "Animals are multicellular, eukaryotic heterotrophs that ingest food and have NO cell walls. Most are motile with nervous and muscular coordination. Animalia is broadly grouped into invertebrates (no backbone, e.g., sponges, cnidarians, worms, molluscs, arthropods, echinoderms) and vertebrates (with a backbone in Phylum Chordata: fish, amphibians, reptiles, birds, mammals).",
              "variant": "definition",
              "tipFromPip": "No cell wall + eat food internally + mostly move!",
              "textbookPage": "pp. 36–39",
              "workedSteps": [
                "Invertebrates make up the vast majority of animal species (arthropods are the largest group).",
                "Five vertebrate classes: Pisces (fish), Amphibia, Reptilia, Aves (birds), Mammalia."
              ]
            },
            {
              "id": "g9-bio-u2-l11-s2",
              "type": "match-pairs",
              "prompt": "Match each kingdom with its defining characteristic:",
              "pairs": [
                {
                  "id": "g9-bio-u2-l11-s2-p1",
                  "left": "Monera",
                  "right": "Prokaryotic; no true nucleus"
                },
                {
                  "id": "g9-bio-u2-l11-s2-p2",
                  "left": "Fungi",
                  "right": "Chitin cell wall; absorptive heterotroph"
                },
                {
                  "id": "g9-bio-u2-l11-s2-p3",
                  "left": "Plantae",
                  "right": "Cellulose cell wall; photosynthetic"
                },
                {
                  "id": "g9-bio-u2-l11-s2-p4",
                  "left": "Animalia",
                  "right": "No cell wall; multicellular heterotroph"
                }
              ],
              "explanation": "Core summary of Whittaker's five-kingdom system."
            }
          ]
        },
        {
          "id": "g9-bio-u2-l12",
          "title": "2.7 Renowned Taxonomists in Ethiopia",
          "shortLabel": "2.7 Taxonomists",
          "xp": 20,
          "durationMin": 4,
          "kind": "lesson",
          "steps": [
            {
              "id": "g9-bio-u2-l12-s1",
              "type": "concept",
              "kicker": "Section 2.7 · Ethiopian Science",
              "title": "Ethiopia's Pioneering Taxonomists",
              "body": "Ethiopia has trained distinguished taxonomists who documented the country's remarkable flora and fauna—publishing volumes of the Flora of Ethiopia. Notable names highlighted in your textbook include Professor Sebsebe Demissew (Director of Flora of Ethiopia & Gullele Botanical Garden, Chair of Biological Society of Ethiopia, Secretary-General of AETFAT), Dr. Mesfin Taddese, Professor Ensermu Kelbessa, Professor Silesh Nemomissa, and zoologist Professor Abebe Getahun.",
              "variant": "definition",
              "tipFromPip": "Know Prof. Sebsebe Demissew and the Flora of Ethiopia project!",
              "textbookPage": "p. 39",
              "callout": "Professor Abebe Getahun specializes in animal taxonomy (zoology), while the other four are renowned botanists."
            },
            {
              "id": "g9-bio-u2-l12-s2",
              "type": "mcq",
              "prompt": "Which renowned Ethiopian taxonomist served as director of the Flora of Ethiopia and Gullele Botanical Garden?",
              "options": [
                "Professor Sebsebe Demissew",
                "Charles Darwin",
                "Carolus Linnaeus",
                "Robert Hooke"
              ],
              "correctIndex": 0,
              "explanation": "Textbook Section 2.7 highlights Professor Sebsebe Demissew's leadership of Flora of Ethiopia and Gullele Botanical Garden."
            }
          ]
        },
        {
          "id": "g9-bio-u2-boss",
          "title": "Unit 2 Review Checkpoint",
          "shortLabel": "Unit 2 Review",
          "xp": 40,
          "durationMin": 6,
          "kind": "boss",
          "steps": [
            {
              "id": "g9-bio-u2-b1",
              "type": "mcq",
              "prompt": "Who is widely called the 'Father of Taxonomy' for introducing hierarchical classification and binomial naming?",
              "options": [
                "Carolus Linnaeus",
                "Robert Whittaker",
                "Matthias Schleiden",
                "Louis Pasteur"
              ],
              "correctIndex": 0,
              "explanation": "Carolus Linnaeus (1707–1778) established modern taxonomic hierarchy and binomial nomenclature."
            },
            {
              "id": "g9-bio-u2-b2",
              "type": "mcq",
              "prompt": "Which organism is properly paired with the three-domain system?",
              "options": [
                "Bacteria, Archaea, and Eukarya",
                "Plantae, Animalia, and Fungi",
                "Vertebrates, Invertebrates, and Algae",
                "Monera, Virus, and Protista"
              ],
              "correctIndex": 0,
              "explanation": "The three domains are Archaea, Bacteria, and Eukarya."
            },
            {
              "id": "g9-bio-u2-b3",
              "type": "true-false",
              "statement": "A dichotomous key presents two contrasting choices at each step to identify an unfamiliar organism.",
              "correctAnswer": true,
              "explanation": "'Dichotomous' literally means divided into two branches."
            }
          ]
        }
      ]
    },
    {
      "id": "g9-bio-u3",
      "unitNumber": 3,
      "title": "Cells",
      "subtitle": "Sections 3.1–3.8: Cell theory, organelles, types, microscope lab, transport, levels (pp. 44–73)",
      "color": "blue",
      "guideSummary": "Unit 3 defines the cell as the basic unit of life, introduces cell theory, details organelles and their functions, compares prokaryotic vs eukaryotic and animal vs plant cells, covers observing cells under a microscope, teaches passive (diffusion, osmosis, tonicity) and active transport, and orders biological organization from cell to organism.",
      "guideNotes": [
        {
          "term": "Cell Theory (3.2)",
          "detail": "All living things are made of cells; the cell is the basic structural & functional unit of life; all cells come from pre-existing cells."
        },
        {
          "term": "Plant vs Animal Cells (3.5)",
          "detail": "Plant cells have a cellulose cell wall, chloroplasts, and a large central vacuole; animal cells lack these and typically have centrioles/lysosomes."
        },
        {
          "term": "Osmosis & Tonicity (3.7.1)",
          "detail": "Isotonic = equal concentration (no net water shift). Hypotonic = lower solute outside (water enters; animal cell bursts). Hypertonic = higher solute outside (water leaves; cell shrivels/plasmolyzes)."
        },
        {
          "term": "Levels of Organization (3.8)",
          "detail": "Cell → Tissue → Organ → Organ System → Organism."
        }
      ],
      "lessons": [
        {
          "id": "g9-bio-u3-l1",
          "title": "3.1 What Is a Cell?",
          "shortLabel": "3.1 Cells",
          "xp": 20,
          "durationMin": 4,
          "kind": "lesson",
          "steps": [
            {
              "id": "g9-bio-u3-l1-s1",
              "type": "concept",
              "kicker": "Section 3.1 · Basic Unit of Life",
              "title": "Unicellular vs Multicellular Organisms",
              "body": "A cell is the smallest structural and functional unit of life capable of carrying out all life processes. Unicellular organisms (like Amoeba and bacteria) consist of a single cell. Multicellular organisms (like humans, trees, and cattle) consist of many specialized cells working together.",
              "variant": "definition",
              "tipFromPip": "One cell does everything in unicellular life; cells specialize in multicellular life!",
              "textbookPage": "p. 44",
              "animationId": "cell-biology"
            },
            {
              "id": "g9-bio-u3-l1-s2",
              "type": "mcq",
              "prompt": "Which of the following is a unicellular organism?",
              "options": [
                "Amoeba",
                "Human",
                "Enset plant",
                "Walia ibex"
              ],
              "correctIndex": 0,
              "explanation": "Amoeba consists of a single self-sufficient cell."
            }
          ]
        },
        {
          "id": "g9-bio-u3-l2",
          "title": "3.2 Cell Theory",
          "shortLabel": "3.2 Cell Theory",
          "xp": 20,
          "durationMin": 4,
          "kind": "lesson",
          "steps": [
            {
              "id": "g9-bio-u3-l2-s1",
              "type": "concept",
              "kicker": "Section 3.2 · Cell Theory",
              "title": "Three Tenets & Key Scientists",
              "body": "Robert Hooke first coined the term 'cell' observing cork in 1665. Matthias Schleiden concluded all plants are made of cells, Theodor Schwann concluded all animals are made of cells, and Rudolf Virchow added that all cells arise from pre-existing cells.",
              "variant": "definition",
              "tipFromPip": "Remember: Schleiden = plants, Schwann = animals, Virchow = pre-existing cells!",
              "textbookPage": "pp. 45–46",
              "workedSteps": [
                "1. All living organisms are composed of one or more cells.",
                "2. The cell is the basic structural and functional unit of life.",
                "3. All cells come from pre-existing cells."
              ]
            },
            {
              "id": "g9-bio-u3-l2-s2",
              "type": "mcq",
              "prompt": "Which two scientists established that all plants and all animals are made of cells?",
              "options": [
                "Matthias Schleiden and Theodor Schwann",
                "Linnaeus and Darwin",
                "Hooke and Mendel",
                "Newton and Galileo"
              ],
              "correctIndex": 0,
              "explanation": "Schleiden (plants) and Schwann (animals) formulated the foundation of cell theory."
            }
          ]
        },
        {
          "id": "g9-bio-u3-l3",
          "title": "3.3 Cell Structure & Organelles",
          "shortLabel": "3.3 Organelles",
          "xp": 25,
          "durationMin": 6,
          "kind": "lesson",
          "steps": [
            {
              "id": "g9-bio-u3-l3-s1",
              "type": "concept",
              "kicker": "Section 3.3 · Control & Energy",
              "title": "Nucleus, Mitochondria, Chloroplasts & Ribosomes",
              "body": "Inside eukaryotic cells, specialized organelles divide labor: the nucleus holds DNA and controls activities; mitochondria carry out cellular respiration to make ATP energy; chloroplasts perform photosynthesis in plants; ribosomes synthesize proteins.",
              "variant": "definition",
              "tipFromPip": "Think of organelles like rooms in a factory—each does one job!",
              "textbookPage": "pp. 46–52",
              "animationId": "cell-biology",
              "workedSteps": [
                "Cell membrane: selectively permeable outer boundary.",
                "Cytoplasm: jelly-like fluid holding organelles.",
                "Endoplasmic reticulum (rough & smooth): makes and transports proteins/lipids.",
                "Golgi apparatus: packages and secretes proteins.",
                "Lysosome: digests captured bacteria and worn-out organelles."
              ]
            },
            {
              "id": "g9-bio-u3-l3-s2",
              "type": "match-pairs",
              "prompt": "Match each organelle with its main function:",
              "pairs": [
                {
                  "id": "g9-bio-u3-l3-s2-p1",
                  "left": "Mitochondrion",
                  "right": "Produces ATP energy via respiration"
                },
                {
                  "id": "g9-bio-u3-l3-s2-p2",
                  "left": "Ribosome",
                  "right": "Synthesizes proteins"
                },
                {
                  "id": "g9-bio-u3-l3-s2-p3",
                  "left": "Lysosome",
                  "right": "Breaks down bacteria & damaged organelles"
                },
                {
                  "id": "g9-bio-u3-l3-s2-p4",
                  "left": "Golgi apparatus",
                  "right": "Packages and ships proteins"
                }
              ],
              "explanation": "Unit 3 Review directly tests lysosome and protein-transporting sacs."
            }
          ]
        },
        {
          "id": "g9-bio-u3-l4",
          "title": "3.4 Types of Cells: Prokaryotic vs Eukaryotic",
          "shortLabel": "3.4 Cell Types",
          "xp": 20,
          "durationMin": 4,
          "kind": "lesson",
          "steps": [
            {
              "id": "g9-bio-u3-l4-s1",
              "type": "concept",
              "kicker": "Section 3.4 · Two Cell Designs",
              "title": "Prokaryotic vs Eukaryotic Cells",
              "body": "Prokaryotic cells (bacteria, archaea) are smaller and simpler: they have NO membrane-bound nucleus or organelles—their circular DNA lies in the nucleoid. Eukaryotic cells (plants, animals, fungi, protists) have a true membrane-bound nucleus and specialized organelles. Both share a plasma membrane, cytoplasm, DNA, and ribosomes.",
              "variant": "definition",
              "tipFromPip": "PRO = NO nucleus; EU = TRUE nucleus!",
              "textbookPage": "p. 53",
              "callout": "Shared by ALL cells: plasma membrane, cytoplasm, DNA, and ribosomes."
            },
            {
              "id": "g9-bio-u3-l4-s2",
              "type": "mcq",
              "prompt": "Which structure is found in BOTH prokaryotic and eukaryotic cells?",
              "options": [
                "Ribosomes",
                "Membrane-bound nucleus",
                "Mitochondria",
                "Chloroplasts"
              ],
              "correctIndex": 0,
              "explanation": "Both cell types need ribosomes to build proteins from genetic instructions."
            }
          ]
        },
        {
          "id": "g9-bio-u3-l5",
          "title": "3.5 Animal and Plant Cells",
          "shortLabel": "3.5 Plant vs Animal",
          "xp": 20,
          "durationMin": 4,
          "kind": "lesson",
          "steps": [
            {
              "id": "g9-bio-u3-l5-s1",
              "type": "concept",
              "kicker": "Section 3.5 · Side-by-Side",
              "title": "Comparing Plant & Animal Cells",
              "body": "Plant and animal cells are both eukaryotic, but plant cells have three extra signature structures: (1) a rigid cellulose cell wall, (2) chloroplasts for photosynthesis, and (3) a large central vacuole storing water and cell sap. Animal cells lack these and have centrioles and small temporary vacuoles (plus lysosomes).",
              "variant": "definition",
              "tipFromPip": "Three P-extras in Plants: cell wall, chloroplasts, large central vacuole!",
              "textbookPage": "pp. 54–56"
            },
            {
              "id": "g9-bio-u3-l5-s2",
              "type": "mcq",
              "prompt": "Which three structures are present in plant cells but absent in typical animal cells?",
              "options": [
                "Cell wall, chloroplasts, and large central vacuole",
                "Nucleus, ribosomes, and mitochondria",
                "Cell membrane, cytoplasm, and DNA",
                "Golgi body, ER, and lysosomes"
              ],
              "correctIndex": 0,
              "explanation": "Textbook Unit 3 Review Q2 explicitly highlights these three plant cell structures."
            }
          ]
        },
        {
          "id": "g9-bio-u3-l6",
          "title": "3.6 Observing Cells Under a Microscope",
          "shortLabel": "3.6 Wet Mounts",
          "xp": 20,
          "durationMin": 4,
          "kind": "lesson",
          "steps": [
            {
              "id": "g9-bio-u3-l6-s1",
              "type": "concept",
              "kicker": "Section 3.6 · Lab Procedure",
              "title": "Preparing Onion & Cheek Cell Wet Mounts",
              "body": "To observe transparent cells clearly, biologists make wet-mount slides stained with iodine (for onion epidermal cells) or methylene blue (for human cheek cells). Lower the coverslip gently at a 45° angle to prevent trapping air bubbles.",
              "variant": "definition",
              "tipFromPip": "Stains make colorless nuclei and cell walls pop into view!",
              "textbookPage": "pp. 56–58",
              "animationId": "microscope-optics",
              "workedSteps": [
                "Onion cells: rectangular shape with clear cell walls (stained with iodine).",
                "Cheek cells: irregular flat shape without cell walls (stained with methylene blue)."
              ]
            },
            {
              "id": "g9-bio-u3-l6-s2",
              "type": "true-false",
              "statement": "Lowering a coverslip at an angle helps prevent air bubbles from distorting your slide view.",
              "correctAnswer": true,
              "explanation": "Air bubbles look like thick dark circles and hide cell details."
            }
          ]
        },
        {
          "id": "g9-bio-u3-l7",
          "title": "3.7.1 Passive Transport: Diffusion & Osmosis",
          "shortLabel": "3.7.1 Osmosis",
          "xp": 25,
          "durationMin": 6,
          "kind": "lesson",
          "steps": [
            {
              "id": "g9-bio-u3-l7-s1",
              "type": "concept",
              "kicker": "Section 3.7.1 · No ATP Needed",
              "title": "Diffusion, Osmosis & Tonicity",
              "body": "Passive transport moves substances DOWN their concentration gradient (high → low) with NO cellular energy (ATP). Diffusion is net movement of particles; osmosis is the diffusion of WATER across a selectively permeable membrane. In a hypotonic solution (more water outside), water enters cells (animal cells burst; plant cells become turgid). In a hypertonic solution (less water outside), water leaves (cells shrivel/plasmolyze). In an isotonic solution, water moves equally both ways.",
              "variant": "definition",
              "tipFromPip": "Watch the interactive tonicity animation to lock in hypotonic vs hypertonic!",
              "textbookPage": "pp. 59–67",
              "animationId": "osmosis-tonicity",
              "callout": "Injecting pure water (0% saline) creates a hypotonic environment—red blood cells absorb water and burst (hemolysis)!"
            },
            {
              "id": "g9-bio-u3-l7-s2",
              "type": "mcq",
              "prompt": "If an animal cell observed under a microscope looks shriveled, it is placed in what type of solution?",
              "options": [
                "Hypertonic solution",
                "Hypotonic solution",
                "Isotonic solution",
                "Pure distilled water"
              ],
              "correctIndex": 0,
              "explanation": "Unit 3 Review Q5: water exits the cell into the hypertonic (higher solute) solution, causing it to shrivel."
            },
            {
              "id": "g9-bio-u3-l7-s3",
              "type": "fill-blank",
              "promptBefore": "When osmotic pressure is equal on both sides of a semipermeable membrane, the solution is called ",
              "promptAfter": ".",
              "wordBank": [
                "isotonic",
                "hypertonic",
                "hypotonic",
                "saturated"
              ],
              "correctAnswer": "isotonic",
              "explanation": "Isotonic means equal solute concentration with no net water shift."
            }
          ]
        },
        {
          "id": "g9-bio-u3-l8",
          "title": "3.7.2 Active Transport",
          "shortLabel": "3.7.2 Active",
          "xp": 20,
          "durationMin": 4,
          "kind": "lesson",
          "steps": [
            {
              "id": "g9-bio-u3-l8-s1",
              "type": "concept",
              "kicker": "Section 3.7.2 · Energy Required",
              "title": "Moving Against the Gradient with ATP",
              "body": "Active transport moves molecules or ions AGAINST their concentration gradient (low → high) using carrier proteins and cellular energy (ATP). Examples include plant root hair cells absorbing mineral ions from soil and cells pumping sodium/potassium ions.",
              "variant": "definition",
              "tipFromPip": "Passive = downhill, free; Active = uphill, costs ATP!",
              "textbookPage": "p. 68"
            },
            {
              "id": "g9-bio-u3-l8-s2",
              "type": "mcq",
              "prompt": "How does active transport differ from passive transport?",
              "options": [
                "It uses ATP energy to move particles from low to high concentration",
                "It only moves water molecules",
                "It stops when cells make energy",
                "It moves particles only downhill"
              ],
              "correctIndex": 0,
              "explanation": "Active transport climbs the concentration gradient by spending ATP."
            }
          ]
        },
        {
          "id": "g9-bio-u3-l9",
          "title": "3.8 Levels of Biological Organization",
          "shortLabel": "3.8 Levels",
          "xp": 20,
          "durationMin": 4,
          "kind": "lesson",
          "steps": [
            {
              "id": "g9-bio-u3-l9-s1",
              "type": "concept",
              "kicker": "Section 3.8 · From Cell to Organism",
              "title": "Hierarchy Within Living Bodies",
              "body": "In multicellular organisms, similar cells group into tissues (e.g., muscle tissue); different tissues cooperate in an organ (e.g., heart, leaf); organs cooperate in an organ system (e.g., circulatory system); and all systems form a complete organism.",
              "variant": "formula",
              "tipFromPip": "Cell → Tissue → Organ → Organ System → Organism!",
              "textbookPage": "pp. 68–70",
              "formula": "Cell → Tissue → Organ → Organ System → Organism",
              "formulaLabel": "Biological Organization Sequence"
            },
            {
              "id": "g9-bio-u3-l9-s2",
              "type": "fill-blank",
              "promptBefore": "A structure made of different tissues working together to perform a specific function is an ",
              "promptAfter": ".",
              "wordBank": [
                "organ",
                "organelle",
                "atom",
                "tissue"
              ],
              "correctAnswer": "organ",
              "explanation": "Unit 3 Review fill-in-the-blank Q4 defines an organ this way."
            }
          ]
        },
        {
          "id": "g9-bio-u3-boss",
          "title": "Unit 3 Review Checkpoint",
          "shortLabel": "Unit 3 Review",
          "xp": 40,
          "durationMin": 6,
          "kind": "boss",
          "steps": [
            {
              "id": "g9-bio-u3-b1",
              "type": "mcq",
              "prompt": "What happens to a person's red blood cells if injected with pure water (0% saline)?",
              "options": [
                "Water rushes in and the cells swell and burst",
                "Water leaves and the cells shrivel",
                "Nothing changes at all",
                "They grow cell walls"
              ],
              "correctIndex": 0,
              "explanation": "Unit 3 Review Q1: pure water is hypotonic compared to cytoplasm."
            },
            {
              "id": "g9-bio-u3-b2",
              "type": "fill-blank",
              "promptBefore": "The organelle that breaks down captured bacteria and damaged organelles inside the cell is the ",
              "promptAfter": ".",
              "wordBank": [
                "lysosome",
                "ribosome",
                "cell wall",
                "chloroplast"
              ],
              "correctAnswer": "lysosome",
              "explanation": "Unit 3 Review fill-in-the-blank Q2."
            },
            {
              "id": "g9-bio-u3-b3",
              "type": "true-false",
              "statement": "Mitochondria are absent in plant cells because plants already have chloroplasts.",
              "correctAnswer": false,
              "explanation": "Plants DO have mitochondria to break down sugars into ATP energy!"
            }
          ]
        }
      ]
    },
    {
      "id": "g9-bio-u4",
      "unitNumber": 4,
      "title": "Reproduction",
      "subtitle": "Sections 4.1–4.11: Asexual & human sexual reproduction, menstrual cycle, birth control, STIs (pp. 74–104)",
      "color": "orange",
      "guideSummary": "Unit 4 covers asexual reproduction (fission, fragmentation, budding, vegetative propagation), human sexual reproduction, puberty, male and female reproductive structures, the menstrual cycle, fertilization and pregnancy, family planning/contraception methods, and common STIs in Ethiopia.",
      "guideNotes": [
        {
          "term": "Asexual Reproduction (4.2–4.3)",
          "detail": "Single parent, no gametes, rapid, genetically identical offspring: fission, fragmentation, budding, vegetative propagation."
        },
        {
          "term": "Male & Female Anatomy (4.6–4.7)",
          "detail": "Sperm form in testis → mature/stored in epididymis → vas deferens → urethra. Egg released by ovary → fertilized in oviduct → implants in uterus endometrium."
        },
        {
          "term": "Menstrual Cycle & Fertilization (4.8–4.9)",
          "detail": "Controlled by FSH, LH, estrogen, and progesterone over ~28 days; ovulation occurs around day 14."
        },
        {
          "term": "Birth Control & STIs (4.10–4.11)",
          "detail": "Natural and artificial contraception; condoms also reduce HIV/STI transmission. Common STIs: trichomoniasis, chlamydia, gonorrhea, syphilis, chancroid, HIV/AIDS."
        }
      ],
      "lessons": [
        {
          "id": "g9-bio-u4-l1",
          "title": "4.1–4.2 Intro & Asexual Reproduction",
          "shortLabel": "4.1–4.2 Asexual",
          "xp": 20,
          "durationMin": 4,
          "kind": "lesson",
          "steps": [
            {
              "id": "g9-bio-u4-l1-s1",
              "type": "concept",
              "kicker": "Sections 4.1–4.2 · Passing on Life",
              "title": "Why Organisms Reproduce & Asexual Basics",
              "body": "Reproduction produces new offspring so species continue across generations. Asexual reproduction requires only ONE parent, no gametes, and produces genetically identical offspring (clones) rapidly—preserving all good parent traits, though creating little genetic variation.",
              "variant": "definition",
              "tipFromPip": "One parent, fast, identical—great when the environment stays stable!",
              "textbookPage": "pp. 74–75"
            },
            {
              "id": "g9-bio-u4-l1-s2",
              "type": "mcq",
              "prompt": "Which of the following is NOT an advantage of asexual reproduction?",
              "options": [
                "Creates large genetic variation",
                "No mate is needed",
                "No gametes are needed",
                "Good characteristics of the parent are passed on"
              ],
              "correctIndex": 0,
              "explanation": "Unit 4 Review Q7: asexual reproduction produces very little variation."
            }
          ]
        },
        {
          "id": "g9-bio-u4-l2",
          "title": "4.3.1–4.3.4 Types of Asexual Reproduction",
          "shortLabel": "4.3 Asexual Types",
          "xp": 25,
          "durationMin": 5,
          "kind": "lesson",
          "steps": [
            {
              "id": "g9-bio-u4-l2-s1",
              "type": "concept",
              "kicker": "Sections 4.3.1–4.3.4 · Four Modes",
              "title": "Fission, Fragmentation, Budding & Vegetative Propagation",
              "body": "Organisms reproduce asexually in four main ways: (1) Fission—splitting into two equal halves (bacteria, Amoeba); (2) Fragmentation—body breaks into pieces that regrow (Spirogyra, planaria); (3) Budding—new outgrowth pinches off parent (yeast, Hydra); (4) Vegetative propagation—new plants grow from roots, stems, or leaves (potato tubers, onion bulbs, sugarcane cuttings, runners).",
              "variant": "definition",
              "tipFromPip": "Remember one real example for each of the four types!",
              "textbookPage": "pp. 76–80",
              "workedSteps": [
                "Binary fission → bacteria, Amoeba",
                "Fragmentation → Spirogyra, flatworms",
                "Budding → yeast, Hydra",
                "Vegetative propagation → potato, banana, strawberry, enset"
              ]
            },
            {
              "id": "g9-bio-u4-l2-s2",
              "type": "match-pairs",
              "prompt": "Match each type of asexual reproduction with its example:",
              "pairs": [
                {
                  "id": "g9-bio-u4-l2-s2-p1",
                  "left": "Binary fission",
                  "right": "Bacteria splitting into two"
                },
                {
                  "id": "g9-bio-u4-l2-s2-p2",
                  "left": "Budding",
                  "right": "Yeast forming a small outgrowth"
                },
                {
                  "id": "g9-bio-u4-l2-s2-p3",
                  "left": "Fragmentation",
                  "right": "Spirogyra breaking into regrowing pieces"
                },
                {
                  "id": "g9-bio-u4-l2-s2-p4",
                  "left": "Vegetative propagation",
                  "right": "Potato growing from stem tubers"
                }
              ],
              "explanation": "All four methods come straight from Sections 4.3.1–4.3.4."
            }
          ]
        },
        {
          "id": "g9-bio-u4-l3",
          "title": "4.4–4.5 Human Sexual Reproduction & Puberty",
          "shortLabel": "4.4–4.5 Puberty",
          "xp": 20,
          "durationMin": 4,
          "kind": "lesson",
          "steps": [
            {
              "id": "g9-bio-u4-l3-s1",
              "type": "concept",
              "kicker": "Sections 4.4–4.5 · Sexual Traits",
              "title": "Meiosis & Primary vs Secondary Sex Characteristics",
              "body": "Sexual reproduction involves two parents producing haploid gametes (sperm and egg) by meiosis that fuse during fertilization, creating genetically varied offspring. Primary sex characteristics are present at birth (reproductive organs). Secondary sex characteristics appear at puberty driven by testosterone (males: deeper voice, facial hair, broader shoulders) and estrogen/progesterone (females: breast development, wider hips, onset of menstruation).",
              "variant": "definition",
              "tipFromPip": "Primary = born with; Secondary = develop at puberty!",
              "textbookPage": "pp. 81–83"
            },
            {
              "id": "g9-bio-u4-l3-s2",
              "type": "mcq",
              "prompt": "Sexual reproduction specifically requires:",
              "options": [
                "Formation of gametes by meiosis",
                "Only one parent cell",
                "Production of identical clones",
                "Vegetative stem cuttings"
              ],
              "correctIndex": 0,
              "explanation": "Unit 4 Review Q1: gametes are formed by meiosis."
            }
          ]
        },
        {
          "id": "g9-bio-u4-l4",
          "title": "4.6 Male Reproductive Structures",
          "shortLabel": "4.6 Male System",
          "xp": 25,
          "durationMin": 5,
          "kind": "lesson",
          "steps": [
            {
              "id": "g9-bio-u4-l4-s1",
              "type": "concept",
              "kicker": "Section 4.6 · Anatomy & Pathway",
              "title": "Parts & Functions of the Male System",
              "body": "Testes (inside the scrotum) produce sperm and testosterone. Sperm mature and are stored in the epididymis, travel through the vas deferens (sperm duct), mix with fructose-rich fluid from seminal vesicles and alkaline secretions from the prostate gland to form semen, and leave the body via the urethra.",
              "variant": "definition",
              "tipFromPip": "Trace the sperm route: Testis → Epididymis → Vas deferens → Urethra!",
              "textbookPage": "pp. 84–85",
              "workedSteps": [
                "Testis: makes sperm & testosterone.",
                "Epididymis: stores & matures sperm.",
                "Seminal vesicles: secrete fructose-rich fluid for energy.",
                "Prostate gland: secretes protective semen fluid.",
                "Urethra: conveys sperm and urine out of body."
              ]
            },
            {
              "id": "g9-bio-u4-l4-s2",
              "type": "mcq",
              "prompt": "After leaving the epididymis, sperm pass directly into the:",
              "options": [
                "Vas deferens",
                "Urethra",
                "Seminiferous tubules",
                "Prostate gland"
              ],
              "correctIndex": 0,
              "explanation": "Unit 4 Review Q4: epididymis connects straight to the vas deferens."
            }
          ]
        },
        {
          "id": "g9-bio-u4-l5",
          "title": "4.7 Female Reproductive Structures",
          "shortLabel": "4.7 Female System",
          "xp": 25,
          "durationMin": 5,
          "kind": "lesson",
          "steps": [
            {
              "id": "g9-bio-u4-l5-s1",
              "type": "concept",
              "kicker": "Section 4.7 · Anatomy & Pathway",
              "title": "Parts & Functions of the Female System",
              "body": "Ovaries produce eggs (ova) and the hormones estrogen and progesterone. The oviduct (fallopian tube) is the usual site of fertilization. The uterus houses the developing embryo/fetus inside its lining (endometrium), and its lower neck is the cervix. The vagina serves as the birth canal, protected externally by labia majora (outer fat-padded folds) and labia minora (inner thin folds).",
              "variant": "definition",
              "tipFromPip": "Fertilization = oviduct; Implantation = uterus endometrium!",
              "textbookPage": "pp. 86–87"
            },
            {
              "id": "g9-bio-u4-l5-s2",
              "type": "match-pairs",
              "prompt": "Match each female structure with its key role:",
              "pairs": [
                {
                  "id": "g9-bio-u4-l5-s2-p1",
                  "left": "Ovary",
                  "right": "Produces eggs, estrogen, and progesterone"
                },
                {
                  "id": "g9-bio-u4-l5-s2-p2",
                  "left": "Oviduct",
                  "right": "Usual site of fertilization"
                },
                {
                  "id": "g9-bio-u4-l5-s2-p3",
                  "left": "Endometrium",
                  "right": "Lining of the uterus"
                },
                {
                  "id": "g9-bio-u4-l5-s2-p4",
                  "left": "Vagina",
                  "right": "Birth canal"
                }
              ],
              "explanation": "Taken directly from Unit 4 Review Part One matching items."
            }
          ]
        },
        {
          "id": "g9-bio-u4-l6",
          "title": "4.8 The Menstrual Cycle",
          "shortLabel": "4.8 Menstruation",
          "xp": 20,
          "durationMin": 4,
          "kind": "lesson",
          "steps": [
            {
              "id": "g9-bio-u4-l6-s1",
              "type": "concept",
              "kicker": "Section 4.8 · Hormones & Phases",
              "title": "How the ~28-Day Cycle Works",
              "body": "The pituitary gland releases FSH (stimulates egg follicle growth) and LH (triggers ovulation around day 14). The ovaries release estrogen (thickens uterine lining) and progesterone (maintains the endometrium for possible pregnancy). If no fertilization happens, hormone levels drop and the lining sheds as menstruation.",
              "variant": "definition",
              "tipFromPip": "Pituitary = FSH & LH; Ovary = Estrogen & Progesterone!",
              "textbookPage": "pp. 88–89"
            },
            {
              "id": "g9-bio-u4-l6-s2",
              "type": "mcq",
              "prompt": "Which hormones are secreted by the pituitary gland to regulate the menstrual cycle?",
              "options": [
                "FSH and LH",
                "Estrogen and progesterone",
                "Testosterone only",
                "Insulin and glucagon"
              ],
              "correctIndex": 0,
              "explanation": "Unit 4 Review matching item: pituitary gland produces FSH and LH."
            }
          ]
        },
        {
          "id": "g9-bio-u4-l7",
          "title": "4.9 Fertilization and Pregnancy",
          "shortLabel": "4.9 Pregnancy",
          "xp": 20,
          "durationMin": 4,
          "kind": "lesson",
          "steps": [
            {
              "id": "g9-bio-u4-l7-s1",
              "type": "concept",
              "kicker": "Section 4.9 · From Zygote to Birth",
              "title": "Fertilization, Implantation & Placenta",
              "body": "Fertilization occurs when a haploid sperm nucleus fuses with a haploid egg nucleus in the oviduct, forming a diploid zygote. The zygote divides into an embryo that implants in the uterine endometrium. The placenta exchanges oxygen, nutrients, and wastes between mother and fetus via the umbilical cord (without mixing their blood directly).",
              "variant": "definition",
              "tipFromPip": "Sperm (n) + Egg (n) = Zygote (2n) in the oviduct!",
              "textbookPage": "pp. 90–91"
            },
            {
              "id": "g9-bio-u4-l7-s2",
              "type": "mcq",
              "prompt": "The cervix is the lower entrance to the:",
              "options": [
                "Uterus",
                "Oviduct",
                "Ovary",
                "Scrotum"
              ],
              "correctIndex": 0,
              "explanation": "Unit 4 Review Q2: the cervix opens between the vagina and the uterus."
            }
          ]
        },
        {
          "id": "g9-bio-u4-l8",
          "title": "4.10 Methods of Birth Control",
          "shortLabel": "4.10 Contraception",
          "xp": 25,
          "durationMin": 5,
          "kind": "lesson",
          "steps": [
            {
              "id": "g9-bio-u4-l8-s1",
              "type": "concept",
              "kicker": "Section 4.10 · Family Planning",
              "title": "Natural & Artificial Contraception",
              "body": "Family planning spaces births and protects maternal and child health. Methods work by (1) blocking sperm/egg contact (barrier methods like condoms—which ALSO protect against HIV/STIs—and diaphragms), (2) stopping ovulation/thickening mucus (hormonal pills/injections delivering synthetic estrogen and progesterone), (3) preventing implantation (IUD), or (4) permanent sterilization (vasectomy, tubal ligation). Natural methods include abstinence and calendar tracking.",
              "variant": "definition",
              "tipFromPip": "Only condoms provide DUAL protection against both pregnancy AND STIs!",
              "textbookPage": "pp. 92–96"
            },
            {
              "id": "g9-bio-u4-l8-s2",
              "type": "mcq",
              "prompt": "Birth control pills typically deliver synthetic:",
              "options": [
                "Estrogens and progesterone",
                "Oxytocin and adrenaline",
                "Testosterone",
                "Insulin"
              ],
              "correctIndex": 0,
              "explanation": "Unit 4 Review Q6: synthetic estrogen and progesterone suppress ovulation."
            }
          ]
        },
        {
          "id": "g9-bio-u4-l9",
          "title": "4.11 Sexually Transmitted Infections (STIs)",
          "shortLabel": "4.11 STIs",
          "xp": 25,
          "durationMin": 5,
          "kind": "lesson",
          "steps": [
            {
              "id": "g9-bio-u4-l9-s1",
              "type": "concept",
              "kicker": "Section 4.11 · Causes & Prevention",
              "title": "Common STIs in Ethiopia",
              "body": "STIs spread mainly through unprotected sexual contact. Key textbook examples include trichomoniasis (protozoan Trichomonas vaginalis), chlamydia (bacterium Chlamydia trachomatis), gonorrhea (bacterium), syphilis (bacterium), chancroid (bacterium), and HIV/AIDS (virus). Early diagnosis, treating both partners, abstinence, faithfulness, and correct condom use prevent transmission.",
              "variant": "definition",
              "tipFromPip": "Match pathogen type: Trichomoniasis = protozoan; HIV = virus; Chlamydia/Syphilis/Gonorrhea = bacteria!",
              "textbookPage": "pp. 97–102"
            },
            {
              "id": "g9-bio-u4-l9-s2",
              "type": "mcq",
              "prompt": "Which STI is caused by the flagellated protozoan Trichomonas vaginalis?",
              "options": [
                "Trichomoniasis",
                "Chlamydia",
                "Syphilis",
                "HIV/AIDS"
              ],
              "correctIndex": 0,
              "explanation": "Textbook Section 4.11 identifies Trichomonas vaginalis as the cause of trichomoniasis."
            }
          ]
        },
        {
          "id": "g9-bio-u4-boss",
          "title": "Unit 4 Review Checkpoint",
          "shortLabel": "Unit 4 Review",
          "xp": 40,
          "durationMin": 6,
          "kind": "boss",
          "steps": [
            {
              "id": "g9-bio-u4-b1",
              "type": "mcq",
              "prompt": "Which gland produces fructose-rich fluid that nourishes sperm in semen?",
              "options": [
                "Seminal vesicles",
                "Pituitary gland",
                "Ovary",
                "Thyroid gland"
              ],
              "correctIndex": 0,
              "explanation": "Unit 4 Review matching item: seminal vesicles supply fructose-rich fluid."
            },
            {
              "id": "g9-bio-u4-b2",
              "type": "true-false",
              "statement": "Biologically and morally, reaching puberty automatically makes teenagers full adults ready to have children.",
              "correctAnswer": false,
              "explanation": "Unit 4 Review Q8 explicitly marks this statement False."
            },
            {
              "id": "g9-bio-u4-b3",
              "type": "mcq",
              "prompt": "Semen contains secretions from which gland?",
              "options": [
                "Prostate gland",
                "Adrenal gland",
                "Pituitary gland",
                "Corpus luteum"
              ],
              "correctIndex": 0,
              "explanation": "Unit 4 Review Q3: prostate gland secretes protective semen fluid."
            }
          ]
        }
      ]
    },
    {
      "id": "g9-bio-u5",
      "unitNumber": 5,
      "title": "Human Health, Nutrition, and Disease",
      "subtitle": "Sections 5.1–5.9: Nutrients, balanced diet, deficiency, substance abuse, diseases, nutritionists (pp. 105–138)",
      "color": "purple",
      "guideSummary": "Unit 5 explores food and nutrition, the 7 nutrient groups and their energy values, balanced diets, deficiency diseases (kwashiorkor, marasmus, anemia, rickets, scurvy), malnutrition and obesity, substance abuse (tobacco, alcohol, drugs), infectious (HIV/AIDS, TB, malaria) and non-infectious diseases, and renowned Ethiopian nutritionists.",
      "guideNotes": [
        {
          "term": "Energy Values of Nutrients (5.3)",
          "detail": "Carbohydrate = 16 kJ/g; Protein = 17 kJ/g; Lipid (fat/oil) = 37 kJ/g."
        },
        {
          "term": "Deficiency Diseases (5.5)",
          "detail": "Kwashiorkor (protein), Marasmus (carbohydrates/overall energy), Anemia (iron), Rickets (vitamin D/calcium), Scurvy (vitamin C)."
        },
        {
          "term": "Cigarette Toxins (5.7)",
          "detail": "Tar (chronic bronchitis & lung cancer), Carbon monoxide (heart disease & stroke), Nicotine (addiction)."
        },
        {
          "term": "Key Infectious Diseases (5.8.1)",
          "detail": "HIV/AIDS (virus attacking T-lymphocytes), Tuberculosis (bacterium), Malaria (Plasmodium protozoan spread by Anopheles mosquito)."
        }
      ],
      "lessons": [
        {
          "id": "g9-bio-u5-l1",
          "title": "5.1–5.2 Food and Nutrition",
          "shortLabel": "5.1–5.2 Nutrition",
          "xp": 20,
          "durationMin": 4,
          "kind": "lesson",
          "steps": [
            {
              "id": "g9-bio-u5-l1-s1",
              "type": "concept",
              "kicker": "Sections 5.1–5.2 · Fuel for Life",
              "title": "What Are Food and Nutrition?",
              "body": "Nutrition is the process of taking in food and converting it into energy and vital materials needed for life. Food serves four core functions: providing energy, supporting growth, repairing/replacing damaged tissues, and protecting the body against disease.",
              "variant": "definition",
              "tipFromPip": "Energy, growth, repair, protection—the four jobs of food!",
              "textbookPage": "pp. 105–106"
            },
            {
              "id": "g9-bio-u5-l1-s2",
              "type": "true-false",
              "statement": "Protecting the body from disease is one of the essential functions of food.",
              "correctAnswer": true,
              "explanation": "Vitamins, minerals, and proteins build immunity and keep tissues healthy."
            }
          ]
        },
        {
          "id": "g9-bio-u5-l2",
          "title": "5.3 Nutrients & Energy Values",
          "shortLabel": "5.3 Nutrients",
          "xp": 25,
          "durationMin": 5,
          "kind": "lesson",
          "steps": [
            {
              "id": "g9-bio-u5-l2-s1",
              "type": "concept",
              "kicker": "Section 5.3 · Seven Essential Classes",
              "title": "Macro- & Micronutrients + kJ/g",
              "body": "The seven nutrient classes are carbohydrates (16 kJ/g, main energy), proteins (17 kJ/g, amino acids containing C, H, O, N for growth/repair), lipids/fats & oils (37 kJ/g, highest energy & insulation), vitamins (organic micronutrients), minerals (inorganic micronutrients), water (major body fluid), and fiber (prevents constipation and keeps the colon healthy).",
              "variant": "formula",
              "tipFromPip": "Memorize: Carbs 16 · Protein 17 · Lipids 37 kJ/g!",
              "textbookPage": "pp. 106–110",
              "formula": "Carbs = 16 kJ/g   |   Protein = 17 kJ/g   |   Lipids = 37 kJ/g",
              "formulaLabel": "Energy Content per Gram"
            },
            {
              "id": "g9-bio-u5-l2-s2",
              "type": "mcq",
              "prompt": "Which nutrient provides the highest energy per gram?",
              "options": [
                "Lipids (37 kJ/g)",
                "Carbohydrates (16 kJ/g)",
                "Proteins (17 kJ/g)",
                "Water (0 kJ/g)"
              ],
              "correctIndex": 0,
              "explanation": "Lipids deliver more than twice the energy per gram of carbs or proteins."
            }
          ]
        },
        {
          "id": "g9-bio-u5-l3",
          "title": "5.4 Balanced Diets",
          "shortLabel": "5.4 Balanced Diet",
          "xp": 20,
          "durationMin": 4,
          "kind": "lesson",
          "steps": [
            {
              "id": "g9-bio-u5-l3-s1",
              "type": "concept",
              "kicker": "Section 5.4 · Right Proportions",
              "title": "What Makes a Diet Balanced?",
              "body": "A balanced diet contains all essential nutrients in the correct amounts and proportions for a person's age, sex, activity level, and health condition. From Table 5.2, a manual worker or teenager needs far more daily energy (kcal) than a young child or office worker; pregnant and breastfeeding mothers also have increased needs.",
              "variant": "definition",
              "tipFromPip": "More physical work or growth = higher daily energy requirement!",
              "textbookPage": "pp. 110–112"
            },
            {
              "id": "g9-bio-u5-l3-s2",
              "type": "mcq",
              "prompt": "From textbook Table 5.2, who requires the MOST daily energy (kilocalories)?",
              "options": [
                "Adult manual worker",
                "8-year-old child",
                "Adult office worker",
                "Sedentary teenager"
              ],
              "correctIndex": 0,
              "explanation": "Adult male manual workers need ~3585 kcal/day due to heavy physical labor."
            }
          ]
        },
        {
          "id": "g9-bio-u5-l4",
          "title": "5.5–5.6 Deficiency Diseases & Malnutrition",
          "shortLabel": "5.5–5.6 Deficiency",
          "xp": 25,
          "durationMin": 5,
          "kind": "lesson",
          "steps": [
            {
              "id": "g9-bio-u5-l4-s1",
              "type": "concept",
              "kicker": "Sections 5.5–5.6 · Too Little or Too Much",
              "title": "Deficiency Diseases, Undernutrition & Obesity",
              "body": "A deficiency disease happens when a diet lacks enough of one specific nutrient: Marasmus (insufficient carbohydrates/overall energy—thin limbs, old-looking face), Kwashiorkor (protein deficiency), Anemia (iron deficiency), Rickets (vitamin D/calcium—soft bones), and Scurvy (vitamin C—bleeding gums). Malnutrition also includes overnutrition/obesity caused by taking in more energy than the body uses.",
              "variant": "definition",
              "tipFromPip": "Marasmus = energy/carbs low; Kwashiorkor = protein low!",
              "textbookPage": "pp. 112–116"
            },
            {
              "id": "g9-bio-u5-l4-s2",
              "type": "match-pairs",
              "prompt": "Match each deficiency disease with the missing nutrient:",
              "pairs": [
                {
                  "id": "g9-bio-u5-l4-s2-p1",
                  "left": "Marasmus",
                  "right": "Carbohydrates / overall energy"
                },
                {
                  "id": "g9-bio-u5-l4-s2-p2",
                  "left": "Kwashiorkor",
                  "right": "Protein"
                },
                {
                  "id": "g9-bio-u5-l4-s2-p3",
                  "left": "Rickets",
                  "right": "Vitamin D / Calcium"
                },
                {
                  "id": "g9-bio-u5-l4-s2-p4",
                  "left": "Scurvy",
                  "right": "Vitamin C"
                }
              ],
              "explanation": "Core matching set from Unit 5 Section 5.5."
            }
          ]
        },
        {
          "id": "g9-bio-u5-l5",
          "title": "5.7 Substance Abuse",
          "shortLabel": "5.7 Drugs & Risk",
          "xp": 25,
          "durationMin": 5,
          "kind": "lesson",
          "steps": [
            {
              "id": "g9-bio-u5-l5-s1",
              "type": "concept",
              "kicker": "Section 5.7 · Tobacco, Alcohol & Drugs",
              "title": "Medicinal vs Recreational Drugs & Abuse",
              "body": "A drug is any substance that changes chemical reactions in the body. Medicinal drugs treat illness legally; substance abuse is misusing legal or illegal drugs in excess. Even everyday tea, coffee, and energy drinks contain caffeine (a stimulant). Cigarette smoke has three major toxins: tar (causes chronic bronchitis and lung cancer), carbon monoxide (causes heart disease and stroke), and nicotine (causes addiction). Alcohol travels through the blood to impair brain function and damage the liver.",
              "variant": "definition",
              "tipFromPip": "Know the big three in cigarettes: Tar, Carbon Monoxide, Nicotine!",
              "textbookPage": "pp. 117–126"
            },
            {
              "id": "g9-bio-u5-l5-s2",
              "type": "mcq",
              "prompt": "Which poisonous gas in cigarette smoke binds red blood cells and contributes to heart disease and stroke?",
              "options": [
                "Carbon monoxide",
                "Oxygen",
                "Nitrogen",
                "Water vapor"
              ],
              "correctIndex": 0,
              "explanation": "Unit 5 review: tar causes lung cancer, nicotine causes addiction, and carbon monoxide triggers heart disease and stroke."
            }
          ]
        },
        {
          "id": "g9-bio-u5-l6",
          "title": "5.8.1 Infectious Diseases",
          "shortLabel": "5.8.1 Infectious",
          "xp": 25,
          "durationMin": 5,
          "kind": "lesson",
          "steps": [
            {
              "id": "g9-bio-u5-l6-s1",
              "type": "concept",
              "kicker": "Section 5.8.1 · Pathogens",
              "title": "HIV/AIDS, Tuberculosis (TB) & Malaria",
              "body": "Infectious diseases are caused by pathogens and spread between people. (1) HIV/AIDS: HIV destroys human T-lymphocyte immune cells; there is no cure or vaccine, only antiretroviral therapy (ART) to slow replication. (2) Tuberculosis (TB): bacterial lung infection spread by airborne droplets. (3) Malaria: caused by the protozoan Plasmodium, transmitted by female Anopheles mosquitoes; prevented using bed nets, spraying, and draining stagnant water.",
              "variant": "definition",
              "tipFromPip": "HIV = virus in T-cells; TB = bacterium; Malaria = Plasmodium protozoan!",
              "textbookPage": "pp. 127–135"
            },
            {
              "id": "g9-bio-u5-l6-s2",
              "type": "mcq",
              "prompt": "Which human immune cells are specifically destroyed by HIV as it replicates?",
              "options": [
                "T-lymphocyte cells",
                "Red blood cells",
                "Muscle fibers",
                "Bone osteocytes"
              ],
              "correctIndex": 0,
              "explanation": "Textbook Section 5.8.1 explains HIV replicates in and destroys T-lymphocytes."
            }
          ]
        },
        {
          "id": "g9-bio-u5-l7",
          "title": "5.8.2–5.9 Non-Infectious Diseases & Ethiopian Nutritionists",
          "shortLabel": "5.8.2–5.9 Health",
          "xp": 20,
          "durationMin": 4,
          "kind": "lesson",
          "steps": [
            {
              "id": "g9-bio-u5-l7-s1",
              "type": "concept",
              "kicker": "Sections 5.8.2 & 5.9 · Lifestyle & Research",
              "title": "Non-Infectious Diseases & Nutrition Research",
              "body": "Non-infectious diseases cannot pass directly from person to person. They include deficiency diseases (kwashiorkor, scurvy, night blindness), genetic disorders, and chronic conditions like diabetes, hypertension, heart disease, and tumors. Nutritionists are scientists who study food, nutrient needs, and public health interventions—Ethiopia actively trains nutritionists to reduce child malnutrition and improve food security.",
              "variant": "definition",
              "tipFromPip": "Non-infectious = NOT caused by contagious pathogens!",
              "textbookPage": "p. 136"
            },
            {
              "id": "g9-bio-u5-l7-s2",
              "type": "true-false",
              "statement": "Deficiency diseases like scurvy and kwashiorkor are examples of non-infectious diseases.",
              "correctAnswer": true,
              "explanation": "They are caused by missing nutrients, not contagious germs."
            }
          ]
        },
        {
          "id": "g9-bio-u5-boss",
          "title": "Unit 5 Review Checkpoint",
          "shortLabel": "Unit 5 Review",
          "xp": 40,
          "durationMin": 6,
          "kind": "boss",
          "steps": [
            {
              "id": "g9-bio-u5-b1",
              "type": "mcq",
              "prompt": "Which nutrient prevents constipation and keeps the colon healthy?",
              "options": [
                "Fiber",
                "Lipids",
                "Nicotine",
                "Carbon monoxide"
              ],
              "correctIndex": 0,
              "explanation": "Dietary fiber adds bulk and aids healthy bowel movement."
            },
            {
              "id": "g9-bio-u5-b2",
              "type": "mcq",
              "prompt": "What organism causes malaria and what vector transmits it?",
              "options": [
                "Plasmodium protozoan transmitted by Anopheles mosquito",
                "Virus transmitted by housefly",
                "Bacterium transmitted by tick",
                "Fungus transmitted by air"
              ],
              "correctIndex": 0,
              "explanation": "Plasmodium causes malaria; Anopheles mosquito acts as the vector."
            },
            {
              "id": "g9-bio-u5-b3",
              "type": "fill-blank",
              "promptBefore": "The black sticky substance in cigarette smoke that causes chronic bronchitis and lung cancer is ",
              "promptAfter": ".",
              "wordBank": [
                "tar",
                "nicotine",
                "fiber",
                "starch"
              ],
              "correctAnswer": "tar",
              "explanation": "Unit 5 Review explicitly identifies tar as causing bronchitis and lung cancer."
            }
          ]
        }
      ]
    },
    {
      "id": "g9-bio-u6",
      "unitNumber": 6,
      "title": "Ecology",
      "subtitle": "Sections 6.1–6.2: Terms, biotic/abiotic, levels, ecosystems, biomes, succession, relationships (pp. 139–164)",
      "color": "green",
      "guideSummary": "Unit 6 defines key ecological terms, separates biotic and abiotic factors, orders ecological levels, describes ecosystems and major terrestrial/aquatic biomes, explains primary and secondary succession, and analyzes species relationships (competition, predation, parasitism, mutualism, commensalism).",
      "guideNotes": [
        {
          "term": "Biotic vs Abiotic (6.1.2)",
          "detail": "Biotic = living components (plants, animals, microbes). Abiotic = non-living physical/chemical factors (light, water, soil, temperature, air)."
        },
        {
          "term": "Ecological Levels (6.1.3)",
          "detail": "Individual → Population → Community → Ecosystem → Biome → Biosphere."
        },
        {
          "term": "Major Biomes (6.1.5)",
          "detail": "Tropical rainforest (highest biodiversity), Savanna, Desert (driest), Temperate forest/grassland, Taiga, Tundra (coldest), Aquatic (photic zone + plankton base)."
        },
        {
          "term": "Succession (6.1.6)",
          "detail": "Primary succession starts on bare rock/lava with pioneer species; secondary succession recolonizes disturbed land that still has soil."
        }
      ],
      "lessons": [
        {
          "id": "g9-bio-u6-l1",
          "title": "6.1.1 Definitions of Ecological Terms",
          "shortLabel": "6.1.1 Terms",
          "xp": 20,
          "durationMin": 4,
          "kind": "lesson",
          "steps": [
            {
              "id": "g9-bio-u6-l1-s1",
              "type": "concept",
              "kicker": "Section 6.1.1 · Key Vocabulary",
              "title": "Habitat, Niche, Population & Community",
              "body": "Ecology studies interactions between organisms and their environment. A habitat is where an organism lives; a niche is its ecological role. A population is members of ONE species in an area; a biological community is all interacting populations of different species in an area. Tolerance is an organism's ability to withstand changing environmental conditions.",
              "variant": "definition",
              "tipFromPip": "Habitat = address; Niche = job!",
              "textbookPage": "pp. 139–140"
            },
            {
              "id": "g9-bio-u6-l1-s2",
              "type": "mcq",
              "prompt": "All the different species living and interacting together in the same area form a:",
              "options": [
                "Biological community",
                "Single population",
                "Single habitat",
                "Pioneer species"
              ],
              "correctIndex": 0,
              "explanation": "A community contains multiple interacting species populations."
            }
          ]
        },
        {
          "id": "g9-bio-u6-l2",
          "title": "6.1.2 Biotic and Abiotic Components",
          "shortLabel": "6.1.2 Factors",
          "xp": 20,
          "durationMin": 4,
          "kind": "lesson",
          "steps": [
            {
              "id": "g9-bio-u6-l2-s1",
              "type": "concept",
              "kicker": "Section 6.1.2 · Living vs Non-Living",
              "title": "Biotic, Abiotic & Limiting Factors",
              "body": "Biotic components are all living organisms (producers, consumers, decomposers). Abiotic components are non-living physical factors (rain, temperature, sunlight, soil, wind). Any factor—biotic or abiotic—that restricts where an organism can live or how large its population grows is a limiting factor (such as cold temperatures and high winds on mountain peaks).",
              "variant": "definition",
              "tipFromPip": "Rain = abiotic; earthworms & trees = biotic!",
              "textbookPage": "pp. 140–142"
            },
            {
              "id": "g9-bio-u6-l2-s2",
              "type": "match-pairs",
              "prompt": "Match each example with the correct ecological term:",
              "pairs": [
                {
                  "id": "g9-bio-u6-l2-s2-p1",
                  "left": "Rain",
                  "right": "Abiotic factor"
                },
                {
                  "id": "g9-bio-u6-l2-s2-p2",
                  "left": "Cold mountain winds stopping tree growth",
                  "right": "Limiting factor"
                },
                {
                  "id": "g9-bio-u6-l2-s2-p3",
                  "left": "Ability of mosquitoes to survive varied climates",
                  "right": "Tolerance"
                },
                {
                  "id": "g9-bio-u6-l2-s2-p4",
                  "left": "Old forest undisturbed for 200+ years",
                  "right": "Climax community"
                }
              ],
              "explanation": "Directly drawn from Unit 6 Review Part One matching items."
            }
          ]
        },
        {
          "id": "g9-bio-u6-l3",
          "title": "6.1.3–6.1.4 Ecological Levels & Ecosystems",
          "shortLabel": "6.1.3–6.1.4 Levels",
          "xp": 20,
          "durationMin": 4,
          "kind": "lesson",
          "steps": [
            {
              "id": "g9-bio-u6-l3-s1",
              "type": "concept",
              "kicker": "Sections 6.1.3–6.1.4 · Bigger Picture",
              "title": "Individual to Biosphere & Ecosystems",
              "body": "Ecological organization rises from smallest to largest: Individual → Population → Community → Ecosystem (biotic community + abiotic environment) → Biome → Biosphere (all zones of Earth supporting life).",
              "variant": "formula",
              "tipFromPip": "Community + Abiotic environment = Ecosystem!",
              "textbookPage": "pp. 143–144",
              "formula": "Individual → Population → Community → Ecosystem → Biome → Biosphere",
              "formulaLabel": "Ecological Hierarchy"
            },
            {
              "id": "g9-bio-u6-l3-s2",
              "type": "true-false",
              "statement": "An ecosystem includes BOTH the living community and its non-living abiotic environment.",
              "correctAnswer": true,
              "explanation": "That's what distinguishes an ecosystem from a community."
            }
          ]
        },
        {
          "id": "g9-bio-u6-l4",
          "title": "6.1.5 Biomes: Terrestrial & Aquatic",
          "shortLabel": "6.1.5 Biomes",
          "xp": 25,
          "durationMin": 5,
          "kind": "lesson",
          "steps": [
            {
              "id": "g9-bio-u6-l4-s1",
              "type": "concept",
              "kicker": "Section 6.1.5 · Earth's Biomes",
              "title": "Rainforest, Savanna, Desert, Tundra & Marine",
              "body": "A biome is a large regional ecosystem shaped by climate. Tropical rainforests hold the greatest biodiversity on Earth (found in southwestern Ethiopia too). Savannas have grasses and scattered trees with grazing animals. Deserts are the driest biome, so animals adapt (nocturnal habits, water storage). Tundra is so cold that very little life survives. In the marine biome, the shallow photic zone receives sunlight and plankton forms the base of the entire food chain.",
              "variant": "definition",
              "tipFromPip": "Rainforest = richest; Desert = driest; Tundra = coldest!",
              "textbookPage": "pp. 145–154"
            },
            {
              "id": "g9-bio-u6-l4-s2",
              "type": "fill-blank",
              "promptBefore": "The part of the marine biome shallow enough for sunlight to penetrate is called the ",
              "promptAfter": ".",
              "wordBank": [
                "photic zone",
                "tundra",
                "desert",
                "savanna"
              ],
              "correctAnswer": "photic zone",
              "explanation": "Unit 6 Review Part Two Q4."
            }
          ]
        },
        {
          "id": "g9-bio-u6-l5",
          "title": "6.1.6 Ecological Succession",
          "shortLabel": "6.1.6 Succession",
          "xp": 20,
          "durationMin": 4,
          "kind": "lesson",
          "steps": [
            {
              "id": "g9-bio-u6-l5-s1",
              "type": "concept",
              "kicker": "Section 6.1.6 · Changing Communities",
              "title": "Primary vs Secondary Succession",
              "body": "Succession is the orderly, natural replacement of one community by another over time. Primary succession starts on lifeless bare rock or cooled lava—pioneer species (like lichens/mosses) arrive first and gradually build soil. Secondary succession recolonizes an area where disturbance (fire, farming, flood) removed vegetation but left soil behind—weeds and wildflowers grow first, eventually leading back toward a stable climax community.",
              "variant": "definition",
              "tipFromPip": "No soil = Primary; Soil already there = Secondary!",
              "textbookPage": "pp. 155–156"
            },
            {
              "id": "g9-bio-u6-l5-s2",
              "type": "mcq",
              "prompt": "Weeds and wildflowers growing in a harvested cornfield represent:",
              "options": [
                "Secondary succession",
                "Primary succession",
                "A desert biome",
                "Parasitism"
              ],
              "correctIndex": 0,
              "explanation": "Unit 6 Review matching item: soil already remains after farming, so this is secondary succession."
            }
          ]
        },
        {
          "id": "g9-bio-u6-l6",
          "title": "6.2 Ecological Relationships",
          "shortLabel": "6.2 Relationships",
          "xp": 25,
          "durationMin": 5,
          "kind": "lesson",
          "steps": [
            {
              "id": "g9-bio-u6-l6-s1",
              "type": "concept",
              "kicker": "Section 6.2 · Interactions",
              "title": "Competition, Predation, Parasitism, Mutualism & Commensalism",
              "body": "Species interact in five key ways: Competition (intraspecific = same species; interspecific = different species), Predation (owl eating a mouse), Parasitism (tick harming a cat while benefiting), Mutualism (both species benefit, e.g., bee and flower), and Commensalism (one benefits, the other is unaffected).",
              "variant": "definition",
              "tipFromPip": "Intra = INSIDE same species; Inter = BETWEEN different species!",
              "textbookPage": "pp. 157–161"
            },
            {
              "id": "g9-bio-u6-l6-s2",
              "type": "mcq",
              "prompt": "A tick feeding on a cat's blood is an example of:",
              "options": [
                "Parasitism",
                "Mutualism",
                "Commensalism",
                "Primary succession"
              ],
              "correctIndex": 0,
              "explanation": "Unit 6 Review matching item: parasite benefits while harming the host."
            }
          ]
        },
        {
          "id": "g9-bio-u6-boss",
          "title": "Unit 6 Review Checkpoint",
          "shortLabel": "Unit 6 Review",
          "xp": 40,
          "durationMin": 6,
          "kind": "boss",
          "steps": [
            {
              "id": "g9-bio-u6-b1",
              "type": "fill-blank",
              "promptBefore": "The base of the entire marine biome food chain is formed by ",
              "promptAfter": ".",
              "wordBank": [
                "plankton",
                "tundra",
                "desert",
                "rain forest"
              ],
              "correctAnswer": "plankton",
              "explanation": "Unit 6 Review Part Two Q5."
            },
            {
              "id": "g9-bio-u6-b2",
              "type": "mcq",
              "prompt": "Which biome is home to more types of living organisms than any other?",
              "options": [
                "Tropical rain forest",
                "Tundra",
                "Desert",
                "Taiga"
              ],
              "correctIndex": 0,
              "explanation": "Unit 6 Review Part Two Q1."
            },
            {
              "id": "g9-bio-u6-b3",
              "type": "true-false",
              "statement": "Intra-specific competition happens between individuals of two DIFFERENT species.",
              "correctAnswer": false,
              "explanation": "Intra-specific is within the SAME species; inter-specific is between different species."
            }
          ]
        }
      ]
    }
  ]
};

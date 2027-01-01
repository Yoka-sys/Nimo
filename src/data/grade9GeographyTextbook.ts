import { Course } from '../types';

export const GRADE_9_GEOGRAPHY_TEXTBOOK: Course = {
  "id": "g9-geo",
  "grade": 9,
  "subject": "Geography",
  "shortTitle": "Geography · G9",
  "code": "GEO-09",
  "accent": "teal",
  "textbookRef": "MoE New Curriculum (Aug 2023) · Grade 9 Geography Student Textbook (pp. 1–229)",
  "description": "Complete 8-unit Grade 9 Ethiopian New Curriculum Geography covering every sub-section from location, geology, climate, resources, and population to economy, environment, and map skills.",
  "textbookVerified": true,
  "units": [
    {
      "id": "g9-geo-u1",
      "unitNumber": 1,
      "title": "Geological History and Topography of Ethiopia",
      "subtitle": "1.1–1.3 Scope of geography, location, size, shape, geological eras & landforms",
      "color": "green",
      "guideSummary": "Unit 1 introduces geography as a spatial science, Ethiopia’s relative and absolute location, border lengths, areal size, compactness (B/C ratio 1.411), the four geological eras, and Ethiopia’s major physiographic divisions.",
      "guideNotes": [
        {
          "term": "Key Point 1",
          "detail": "Ethiopia extends from 3°N–15°N latitude and 33°E–48°E longitude, covering 1,106,000 km² (10th largest in Africa)."
        },
        {
          "term": "Key Point 2",
          "detail": "Total boundary length is 5,260 km across 6 neighbors; Somalia is longest (1,600 km) and Djibouti is shortest (310 km)."
        },
        {
          "term": "Key Point 3",
          "detail": "Shape compactness B/C ratio = 1.411 (about 41% deviation from a circle)."
        },
        {
          "term": "Geological eras",
          "detail": "Precambrian (basement rocks), Paleozoic (denudation), Mesozoic (transgression/regression), Cenozoic (Rift Valley, Trappean lava, Quaternary deposits)."
        }
      ],
      "lessons": [
        {
          "id": "g9-geo-u1-l1",
          "title": "1.1.1–1.1.2 Meaning & Scope of Geography",
          "shortLabel": "1.1.1–1.1.2",
          "xp": 30,
          "durationMin": 5,
          "kind": "lesson",
          "steps": [
            {
              "id": "g9-geo-u1-l1-s1",
              "type": "concept",
              "kicker": "Section 1.1.1",
              "title": "What Is Geography?",
              "body": "Geography is the scientific study of the Earth that describes and analyzes spatial and temporal variations of physical, biological, and human phenomena, and their interrelationships over the Earth’s surface. Its scope spans five connected spheres: atmosphere (air), hydrosphere (water), lithosphere (land/rocks), biosphere (living things), and anthroposphere (human cultural sphere).",
              "variant": "definition",
              "tipFromPip": "Geography always asks two questions: Where is it? and Why is it there?",
              "callout": "Five spheres: Atmosphere, Hydrosphere, Lithosphere, Biosphere, Anthroposphere."
            },
            {
              "id": "g9-geo-u1-l1-s2",
              "type": "mcq",
              "prompt": "Which sphere of Earth represents the layer of living organisms?",
              "options": [
                "Lithosphere",
                "Biosphere",
                "Hydrosphere",
                "Atmosphere"
              ],
              "correctIndex": 1,
              "explanation": "The biosphere includes all living plants, animals, and microorganisms on Earth."
            }
          ]
        },
        {
          "id": "g9-geo-u1-l2",
          "title": "1.1.3 Branches of Geography",
          "shortLabel": "1.1.3",
          "xp": 30,
          "durationMin": 5,
          "kind": "lesson",
          "steps": [
            {
              "id": "g9-geo-u1-l2-s1",
              "type": "concept",
              "kicker": "Section 1.1.3",
              "title": "Physical & Human Geography",
              "body": "Geography divides into two main branches. Physical geography studies natural features and processes—geomorphology (landforms), climatology (climate), biogeography (plants/animals), hydrology (water), and soil geography. Human geography examines cultural, population, economic, political, settlement, and urban patterns.",
              "variant": "definition",
              "tipFromPip": "Think: Physical = nature’s stage; Human = people’s activity on that stage."
            },
            {
              "id": "g9-geo-u1-l2-s2",
              "type": "match-pairs",
              "prompt": "Match each sub-branch with what it studies:",
              "pairs": [
                {
                  "id": "g9-geo-u1-l2-s2-p1",
                  "left": "Geomorphology",
                  "right": "Landforms and relief"
                },
                {
                  "id": "g9-geo-u1-l2-s2-p2",
                  "left": "Climatology",
                  "right": "Long-term weather patterns"
                },
                {
                  "id": "g9-geo-u1-l2-s2-p3",
                  "left": "Hydrology",
                  "right": "Distribution of water"
                },
                {
                  "id": "g9-geo-u1-l2-s2-p4",
                  "left": "Population geography",
                  "right": "Human distribution and growth"
                }
              ],
              "explanation": "Physical sub-branches examine natural Earth systems; human sub-branches study people and societies."
            }
          ]
        },
        {
          "id": "g9-geo-u1-l3",
          "title": "1.2.1 Location & Neighboring Borders",
          "shortLabel": "1.2.1",
          "xp": 35,
          "durationMin": 6,
          "kind": "lesson",
          "steps": [
            {
              "id": "g9-geo-u1-l3-s1",
              "type": "concept",
              "kicker": "Section 1.2.1 · Table 1.1",
              "title": "Relative & Absolute Location of Ethiopia",
              "body": "Astronomical (absolute) location places Ethiopia between 3°N–15°N latitude and 33°E–48°E longitude (entirely in the tropical northern and eastern hemispheres). Relative location places Ethiopia in the Horn of Africa, in the Nile Basin, south of Europe and the Mediterranean, southwest of the Red Sea, and northwest of the Indian Ocean.\n\nBorder lengths (Table 1.1, total 5,260 km):\n• Somalia: 1,600 km (longest)\n• South Sudan: 1,006 km\n• Eritrea: 840 km\n• Kenya: 760 km\n• Sudan: 744 km\n• Djibouti: 310 km (shortest)",
              "variant": "definition",
              "tipFromPip": "Remember the extremes: Somalia longest (1,600 km), Djibouti shortest (310 km).",
              "callout": "Absolute location: 3°N–15°N, 33°E–48°E (12° north–south, 15° east–west = 1 hour sun-time span)."
            },
            {
              "id": "g9-geo-u1-l3-s2",
              "type": "mcq",
              "prompt": "According to Table 1.1, with which neighboring country does Ethiopia share its longest boundary?",
              "options": [
                "Sudan (744 km)",
                "South Sudan (1,006 km)",
                "Somalia (1,600 km)",
                "Eritrea (840 km)"
              ],
              "correctIndex": 2,
              "explanation": "Somalia shares 1,600 km of border with Ethiopia, the longest of all six neighbors."
            }
          ]
        },
        {
          "id": "g9-geo-u1-l4",
          "title": "1.2.2–1.2.3 Size & Shape of Ethiopia",
          "shortLabel": "1.2.2–1.2.3",
          "xp": 35,
          "durationMin": 6,
          "kind": "lesson",
          "steps": [
            {
              "id": "g9-geo-u1-l4-s1",
              "type": "concept",
              "kicker": "Sections 1.2.2–1.2.3 · Table 1.2",
              "title": "Areal Size & Compactness (B/C Ratio)",
              "body": "Ethiopia covers 1,106,000 km², making it the 10th largest country in Africa (about 3.6% of Africa’s landmass and 0.7% of the world’s land area). Among its neighbors (Table 1.2), only Sudan (1,849,233 km²) is larger; Ethiopia is almost 50 times larger than Djibouti (23,200 km²) and about 9.4 times larger than Eritrea (118,000 km²).\n\nEthiopia has a relatively compact (circular-like) shape. Shape indices compare a country’s boundary length (B) to the circumference (C) of a circle with the same area.",
              "variant": "definition",
              "tipFromPip": "Compact shapes are easier to govern, defend, and connect with transport networks.",
              "formula": "B/C Ratio = 1.411",
              "formulaLabel": "41% deviation from an ideal circle",
              "workedSteps": [
                "Compactness index compares actual border length to a circle of equal area.",
                "B/C = 1.00 means a perfect circle.",
                "Ethiopia’s B/C = 1.411 indicates a 41% deviation—compact overall."
              ]
            },
            {
              "id": "g9-geo-u1-l4-s2",
              "type": "fill-blank",
              "promptBefore": "Ethiopia has a total area of about ",
              "promptAfter": " square kilometers, making it the 10th largest country in Africa.",
              "wordBank": [
                "1,106,000",
                "5,260",
                "637,661",
                "118,000"
              ],
              "correctAnswer": "1,106,000",
              "explanation": "1,106,000 km² is Ethiopia’s total area (5,260 km is its total boundary length)."
            }
          ]
        },
        {
          "id": "g9-geo-u1-l5",
          "title": "1.3 Geological Eras of Ethiopia",
          "shortLabel": "1.3 Eras",
          "xp": 40,
          "durationMin": 7,
          "kind": "lesson",
          "steps": [
            {
              "id": "g9-geo-u1-l5-s1",
              "type": "concept",
              "kicker": "Section 1.3",
              "title": "Precambrian, Paleozoic & Mesozoic Eras",
              "body": "Geological history records how Ethiopia’s rocks and relief evolved over billions of years:\n• Precambrian Era (oldest, 4.5 billion–600 Ma): intense mountain-building (orogenesis), metamorphism, and igneous intrusions formed Ethiopia’s crystalline basement complex rocks (gold, copper, metallic minerals).\n• Paleozoic Era (600–225 Ma): prolonged denudation (erosion) flattened the old highlands into a nearly level peneplain with few fossil-bearing sediments.\n• Mesozoic Era (225–70 Ma): alternating sea sinking and uplifting caused transgression (Triassic Adigrat Sandstone, Jurassic Hintalo Limestone) and regression (Cretaceous Upper Sandstone).",
              "variant": "definition",
              "tipFromPip": "Order of Mesozoic rocks from bottom to top: Adigrat Sandstone → Hintalo Limestone → Upper Sandstone.",
              "animationId": "plate-tectonics"
            },
            {
              "id": "g9-geo-u1-l5-s2",
              "type": "mcq",
              "prompt": "Which rock formation was deposited when the Mesozoic sea retreated (regression) from the Horn?",
              "options": [
                "Adigrat Sandstone",
                "Hintalo Limestone",
                "Upper Sandstone",
                "Crystalline basement rock"
              ],
              "correctIndex": 2,
              "explanation": "Upper Sandstone was deposited during the Cretaceous regression of the Mesozoic sea."
            }
          ]
        },
        {
          "id": "g9-geo-u1-l6",
          "title": "1.3 Cenozoic Era, Rift Valley & Topography",
          "shortLabel": "1.3 Relief",
          "xp": 35,
          "durationMin": 6,
          "kind": "lesson",
          "steps": [
            {
              "id": "g9-geo-u1-l6-s1",
              "type": "concept",
              "kicker": "Section 1.3",
              "title": "Cenozoic Era & Three Physiographic Divisions",
              "body": "During the Cenozoic Era (70 Ma–present), tectonic uplift created the Ethiopian dome, huge fissure eruptions poured out Trappean basalt lava forming the highlands, and rifting split the plateau to create the Great East African Rift Valley. Quaternary volcanism and alluvial/lacustrine deposits shaped modern river valleys and lake floors.\n\nThis produced three major physiographic divisions:\n1. Western Highlands and Lowlands (largest, contains Ras Dashen 4,533 m)\n2. Southeastern Highlands and Lowlands (Arsi–Bale–Hararghe plateaus)\n3. The Rift Valley (runs NE–SW, containing the Afar Triangle and rift lakes).",
              "variant": "definition",
              "tipFromPip": "Highlands (>1,500 m) hold the majority of Ethiopia’s population, rainfall, and agriculture."
            },
            {
              "id": "g9-geo-u1-l6-s2",
              "type": "true-false",
              "statement": "The Great East African Rift Valley was formed by tectonic rifting during the Cenozoic Era.",
              "correctAnswer": true,
              "explanation": "Correct—Tertiary tectonic forces uplifted the Ethiopian dome and split it along the Rift Valley."
            }
          ]
        },
        {
          "id": "g9-geo-u1-b1",
          "title": "Unit 1 Review Checkpoint",
          "shortLabel": "Unit 1 Check",
          "xp": 55,
          "durationMin": 8,
          "kind": "boss",
          "steps": [
            {
              "id": "g9-geo-u1-b1-s1",
              "type": "mcq",
              "prompt": "What is Ethiopia’s absolute (astronomical) location?",
              "options": [
                "3°N–15°N, 33°E–48°E",
                "3°S–15°N, 23°E–38°E",
                "10°N–25°N, 30°E–45°E",
                "0°–12°N, 35°E–50°E"
              ],
              "correctIndex": 0,
              "explanation": "Ethiopia lies between 3°N and 15°N latitude and 33°E and 48°E longitude."
            },
            {
              "id": "g9-geo-u1-b1-s2",
              "type": "mcq",
              "prompt": "Ethiopia’s B/C shape ratio of 1.411 implies approximately what deviation from a circle?",
              "options": [
                "14%",
                "41%",
                "59%",
                "100%"
              ],
              "correctIndex": 1,
              "explanation": "Subtracting 1.00 from 1.411 gives 0.411, or about 41% deviation from an ideal circle."
            },
            {
              "id": "g9-geo-u1-b1-s3",
              "type": "match-pairs",
              "prompt": "Match each geological era to its signature event in Ethiopia:",
              "pairs": [
                {
                  "id": "g9-geo-u1-b1-s3-p1",
                  "left": "Precambrian",
                  "right": "Crystalline basement rocks"
                },
                {
                  "id": "g9-geo-u1-b1-s3-p2",
                  "left": "Paleozoic",
                  "right": "Heavy denudation to peneplain"
                },
                {
                  "id": "g9-geo-u1-b1-s3-p3",
                  "left": "Mesozoic",
                  "right": "Sea transgression & sandstone/limestone"
                },
                {
                  "id": "g9-geo-u1-b1-s3-p4",
                  "left": "Cenozoic",
                  "right": "Rift Valley & basalt lava plateaus"
                }
              ],
              "explanation": "These four eras explain the rock layers and highlands seen across Ethiopia today."
            },
            {
              "id": "g9-geo-u1-b1-s4",
              "type": "true-false",
              "statement": "Djibouti shares a longer border with Ethiopia than Eritrea does.",
              "correctAnswer": false,
              "explanation": "False—Djibouti’s border is only 310 km (shortest), while Eritrea’s is 840 km."
            }
          ]
        }
      ]
    },
    {
      "id": "g9-geo-u2",
      "unitNumber": 2,
      "title": "Climate of Ethiopia",
      "subtitle": "2.1–2.5 Weather vs. climate, controls, agro-climatic zones, seasons & measurements",
      "color": "blue",
      "guideSummary": "Unit 2 distinguishes weather from climate, explains why altitude is Ethiopia’s leading temperature control, details the five traditional agro-climatic zones (Table 2.2), maps ITCZ seasonal rainfall, and introduces weather instruments.",
      "guideNotes": [
        {
          "term": "Key Point 1",
          "detail": "Ethiopia sits in the tropics, yet highlands are cool because temperature drops about 6.5°C per 1,000 m rise in altitude."
        },
        {
          "term": "Five traditional agro-climatic zones",
          "detail": "Wurch/Kur (≥3,300 m, <10°C), Dega (2,300–3,300 m, 10–15°C), Woina Dega (1,500–2,300 m, 15–20°C), Kolla (500–1,500 m, 20–30°C), Bereha (<500 m, >30°C)."
        },
        {
          "term": "Key Point 3",
          "detail": "Seasonal rainfall shifts with the overhead Sun and the Inter-Tropical Convergence Zone (ITCZ) between Kiremt, Bega, Belg, and Tseday."
        }
      ],
      "lessons": [
        {
          "id": "g9-geo-u2-l1",
          "title": "2.1 Weather, Climate & Elements",
          "shortLabel": "2.1 Basics",
          "xp": 30,
          "durationMin": 5,
          "kind": "lesson",
          "steps": [
            {
              "id": "g9-geo-u2-l1-s1",
              "type": "concept",
              "kicker": "Section 2.1",
              "title": "Weather vs. Climate",
              "body": "Weather is the day-to-day state of the atmosphere at a specific place and time (temperature, rain, wind, humidity, pressure). Climate is the long-term average pattern of weather conditions over 30–35 years or more. Key elements of both include temperature, precipitation, atmospheric pressure, wind, humidity, sunshine, and cloud cover.",
              "variant": "definition",
              "tipFromPip": "Easy memory trick: Weather is your mood today; climate is your personality over years."
            },
            {
              "id": "g9-geo-u2-l1-s2",
              "type": "true-false",
              "statement": "Climate is measured from atmospheric conditions recorded over a single afternoon.",
              "correctAnswer": false,
              "explanation": "False—a single afternoon describes weather; climate averages weather over 30+ years."
            }
          ]
        },
        {
          "id": "g9-geo-u2-l2",
          "title": "2.2 Controls of Weather & Climate",
          "shortLabel": "2.2 Controls",
          "xp": 35,
          "durationMin": 6,
          "kind": "lesson",
          "steps": [
            {
              "id": "g9-geo-u2-l2-s1",
              "type": "concept",
              "kicker": "Section 2.2",
              "title": "Why Altitude Rules Ethiopia’s Temperature",
              "body": "Global climate controls include latitude, altitude, distance from the sea, ocean currents, prevailing winds, cloud cover, and mountain barriers. Although Ethiopia lies entirely in the tropical zone (3°N–15°N), altitude is its #1 temperature control because air grows thinner and cooler with elevation (normal lapse rate ≈ 6.5°C per 1,000 m). Moist winds rising up highland slopes cool, condense, and drop orographic (relief) rainfall on the windward side.",
              "variant": "definition",
              "tipFromPip": "Watch how rising moist air condenses on the highland slope while the leeward side stays dry.",
              "animationId": "orographic-rainfall"
            },
            {
              "id": "g9-geo-u2-l2-s2",
              "type": "mcq",
              "prompt": "Which factor is the primary control of Ethiopia’s regional temperature differences?",
              "options": [
                "Ocean currents",
                "Altitude (elevation)",
                "Longitude",
                "Distance from the Arctic"
              ],
              "correctIndex": 1,
              "explanation": "Because Ethiopia lies within tropical latitudes, sharp elevation differences from below sea level to 4,533 m drive its temperature zones."
            }
          ]
        },
        {
          "id": "g9-geo-u2-l3",
          "title": "2.3–2.4.1 Five Agro-Climatic Zones",
          "shortLabel": "2.4.1 Zones",
          "xp": 40,
          "durationMin": 7,
          "kind": "lesson",
          "steps": [
            {
              "id": "g9-geo-u2-l3-s1",
              "type": "concept",
              "kicker": "Section 2.4.1 · Table 2.2",
              "title": "Traditional Agro-Climatic Zones of Ethiopia",
              "body": "Altitude creates five distinct traditional agro-ecological zones (Table 2.2):\n• Wurch / Kur (Alpine, ≥3,300 m, <10°C): Mt. Ras Dashen, Mt. Guna, Mt. Megezez, Mt. Batu.\n• Dega (Temperate, 2,300–3,300 m, 10–15°C): reliable rain, free of malaria (e.g., Dinsho, Chillallo, Hulla, Debresina).\n• Woina Dega (Subtropical, 1,500–2,300 m, 15–20°C): most populated and productive farming belt.\n• Kolla (Tropical, 500–1,500 m, 20–30°C): warm lowlands.\n• Bereha (Desert, <500 m, >30°C): hot arid lowlands (e.g., Danakil/Afar).",
              "variant": "example",
              "tipFromPip": "Read altitude from bottom (hot Bereha) to top (icy Wurch)."
            },
            {
              "id": "g9-geo-u2-l3-s2",
              "type": "match-pairs",
              "prompt": "Match each traditional zone with its elevation range (Table 2.2):",
              "pairs": [
                {
                  "id": "g9-geo-u2-l3-s2-p1",
                  "left": "Wurch / Kur",
                  "right": "3,300 m and above"
                },
                {
                  "id": "g9-geo-u2-l3-s2-p2",
                  "left": "Dega",
                  "right": "2,300–3,300 m"
                },
                {
                  "id": "g9-geo-u2-l3-s2-p3",
                  "left": "Woina Dega",
                  "right": "1,500–2,300 m"
                },
                {
                  "id": "g9-geo-u2-l3-s2-p4",
                  "left": "Kolla",
                  "right": "500–1,500 m"
                },
                {
                  "id": "g9-geo-u2-l3-s2-p5",
                  "left": "Bereha",
                  "right": "Below 500 m"
                }
              ],
              "explanation": "Mean annual temperature falls steadily from >30°C in Bereha to <10°C in Wurch."
            }
          ]
        },
        {
          "id": "g9-geo-u2-l4",
          "title": "2.4.2 ITCZ & Seasonal Rainfall Variations",
          "shortLabel": "2.4.2 Seasons",
          "xp": 40,
          "durationMin": 7,
          "kind": "lesson",
          "steps": [
            {
              "id": "g9-geo-u2-l4-s1",
              "type": "concept",
              "kicker": "Section 2.4.2",
              "title": "23½° Axial Tilt, ITCZ & Ethiopia’s Seasons",
              "body": "Because Earth’s axis tilts 23½°, the overhead Sun migrates between the Tropic of Cancer (June) and Tropic of Capricorn (December), shifting the low-pressure Inter-Tropical Convergence Zone (ITCZ).\n• Kiremt (June–Aug): ITCZ over northern Ethiopia pulls moist equatorial Atlantic/Guinea winds bringing heavy summer rain to most highlands.\n• Bega (Dec–Feb): ITCZ moves south; dry NE trade winds dominate most highlands while coastal areas can receive light rain.\n• Belg (Mar–May): small rains from moist SE Indian Ocean winds support early planting.\n• Tseday (Sept–Nov): retreating rains transition from Kiremt to Bega.",
              "variant": "definition",
              "tipFromPip": "Use the seasonal animation to see how wind arrows reverse between Kiremt and Bega.",
              "animationId": "itcz-seasons"
            },
            {
              "id": "g9-geo-u2-l4-s2",
              "type": "mcq",
              "prompt": "Which seasonal winds bring Ethiopia’s main Kiremt rainfall (June–August) to most highlands?",
              "options": [
                "Dry northeast trade winds",
                "Moist equatorial westerly/SW winds",
                "Polar easterlies",
                "Cold sea breezes from the Arctic"
              ],
              "correctIndex": 1,
              "explanation": "When the ITCZ shifts north in June–August, moist equatorial winds deliver Kiremt rains."
            }
          ]
        },
        {
          "id": "g9-geo-u2-l5",
          "title": "2.5 Weather Measurements & Instruments",
          "shortLabel": "2.5 Tools",
          "xp": 30,
          "durationMin": 5,
          "kind": "lesson",
          "steps": [
            {
              "id": "g9-geo-u2-l5-s1",
              "type": "concept",
              "kicker": "Section 2.5",
              "title": "Measuring Weather Elements",
              "body": "Meteorological stations record weather using standard instruments:\n• Thermometer — air temperature (°C)\n• Rain gauge — rainfall depth (mm)\n• Barometer — atmospheric pressure (mb / hPa)\n• Wind vane — wind direction\n• Anemometer — wind speed (km/h or m/s)\n• Hygrometer — relative humidity (%)\n\nMean daily temperature averages max and min readings; temperature range equals max minus min.",
              "variant": "definition",
              "tipFromPip": "Remember: Wind VANE shows direction (looks like an arrow); Anemometer measures speed (spinning cups).",
              "formula": "Daily Range = T_max − T_min",
              "formulaLabel": "Also applies to annual range"
            },
            {
              "id": "g9-geo-u2-l5-s2",
              "type": "match-pairs",
              "prompt": "Match each weather instrument to what it measures:",
              "pairs": [
                {
                  "id": "g9-geo-u2-l5-s2-p1",
                  "left": "Thermometer",
                  "right": "Air temperature"
                },
                {
                  "id": "g9-geo-u2-l5-s2-p2",
                  "left": "Rain gauge",
                  "right": "Amount of rainfall"
                },
                {
                  "id": "g9-geo-u2-l5-s2-p3",
                  "left": "Barometer",
                  "right": "Air pressure"
                },
                {
                  "id": "g9-geo-u2-l5-s2-p4",
                  "left": "Anemometer",
                  "right": "Wind speed"
                }
              ],
              "explanation": "Standardized instruments allow stations across Ethiopia to compare weather records accurately."
            }
          ]
        },
        {
          "id": "g9-geo-u2-b1",
          "title": "Unit 2 Review Checkpoint",
          "shortLabel": "Unit 2 Check",
          "xp": 55,
          "durationMin": 8,
          "kind": "boss",
          "steps": [
            {
              "id": "g9-geo-u2-b1-s1",
              "type": "mcq",
              "prompt": "Which traditional agro-climatic zone lies between 1,500 m and 2,300 m with mean temperatures of 15–20°C?",
              "options": [
                "Dega",
                "Woina Dega",
                "Kolla",
                "Wurch"
              ],
              "correctIndex": 1,
              "explanation": "Woina Dega (subtropical, 1,500–2,300 m) has mild 15–20°C temperatures."
            },
            {
              "id": "g9-geo-u2-b1-s2",
              "type": "mcq",
              "prompt": "If a station records a maximum temperature of 28°C and a minimum of 12°C, what is its daily range?",
              "options": [
                "40°C",
                "20°C",
                "16°C",
                "14°C"
              ],
              "correctIndex": 2,
              "explanation": "Daily range = T_max − T_min = 28 − 12 = 16°C."
            },
            {
              "id": "g9-geo-u2-b1-s3",
              "type": "true-false",
              "statement": "Mt. Ras Dashen and Mt. Batu contain Wurch/Kur (Alpine) conditions above 3,300 m.",
              "correctAnswer": true,
              "explanation": "True—both mountains rise well above 3,300 m with mean annual temperatures below 10°C."
            }
          ]
        }
      ]
    },
    {
      "id": "g9-geo-u3",
      "unitNumber": 3,
      "title": "Natural Resource Base of Ethiopia",
      "subtitle": "3.1–3.6 Drainage systems, rivers, soils, minerals, vegetation & wildlife",
      "color": "teal",
      "guideSummary": "Unit 3 surveys Ethiopia’s water towers and three drainage systems, characteristics of Ethiopian rivers, soil formation factors, major mineral deposits, and biotic resources (natural vegetation and endemic wildlife).",
      "guideNotes": [
        {
          "term": "Key Point 1",
          "detail": "Western (Mediterranean) drainage system carries 60% of Ethiopia’s total annual water discharge (Abbay, Tekezze, Baro–Akobo)."
        },
        {
          "term": "Other two drainage systems",
          "detail": "Southeastern (Indian Ocean — Wabe Shebelle, Genale) and Inland/Rift Valley (Awash, Omo–Gibe, lakes)."
        },
        {
          "term": "Key Point 3",
          "detail": "Soils form from parent rock, climate, organisms, topography, and time."
        },
        {
          "term": "Key Point 4",
          "detail": "Ethiopia hosts diverse forests, woodlands, savannas, Afro-alpine belts, and endemic wildlife like the Walia ibex, Ethiopian wolf, and gelada baboon."
        }
      ],
      "lessons": [
        {
          "id": "g9-geo-u3-l1",
          "title": "3.1–3.2 Drainage & Three Systems",
          "shortLabel": "3.1–3.2",
          "xp": 35,
          "durationMin": 6,
          "kind": "lesson",
          "steps": [
            {
              "id": "g9-geo-u3-l1-s1",
              "type": "concept",
              "kicker": "Sections 3.1–3.2",
              "title": "Ethiopia’s Three Drainage Systems",
              "body": "Ethiopia is called the 'Water Tower of Northeast Africa' because high central plateaus feed rivers flowing outward in three directions:\n1. Western (Mediterranean) System: largest catchment, delivers ~60% of total annual discharge via the Abbay (Blue Nile), Tekezze, and Baro–Akobo into the Nile.\n2. Southeastern (Indian Ocean) System: Wabe Shebelle and Genale–Dawa draining toward Somalia and the Indian Ocean.\n3. Inland (Rift Valley) System: rivers such as the Awash and Omo–Gibe end in lakes or salt flats rather than reaching the sea.",
              "variant": "definition",
              "tipFromPip": "Only one system flows to the Mediterranean, one toward the Indian Ocean, and one stays inland."
            },
            {
              "id": "g9-geo-u3-l1-s2",
              "type": "mcq",
              "prompt": "Approximately what share of Ethiopia’s total annual water discharge comes from the Western drainage system?",
              "options": [
                "20%",
                "40%",
                "60%",
                "90%"
              ],
              "correctIndex": 2,
              "explanation": "The Western (Mediterranean) drainage system contributes about 60% of Ethiopia’s annual discharge."
            }
          ]
        },
        {
          "id": "g9-geo-u3-l2",
          "title": "3.3.1–3.3.2 Major Rivers & Characteristics",
          "shortLabel": "3.3 Rivers",
          "xp": 35,
          "durationMin": 6,
          "kind": "lesson",
          "steps": [
            {
              "id": "g9-geo-u3-l2-s1",
              "type": "concept",
              "kicker": "Sections 3.3.1–3.3.2",
              "title": "Major Rivers & Why They Suit Hydropower",
              "body": "Key rivers include River Abbay (originates in the Gojjam plateau, semicircular loop from Lake Tana), River Tekezze (drains western Lasta, Semien, and Tigray), Baro–Akobo (most navigable), Awash (vital for Rift Valley irrigation & energy), Wabe Shebelle, Genale, and Omo–Gibe.\n\nGeneral characteristics of Ethiopian rivers:\n• Steep profiles with rapids and waterfalls → high hydroelectric potential but poor navigation.\n• Marked seasonal volume fluctuation (high in Kiremt, low in Bega).\n• Heavy sediment loads from highland erosion.\n• Transboundary flow shared with neighboring countries.",
              "variant": "definition",
              "tipFromPip": "Steep gradient + waterfalls = great for dams/hydropower, tough for boats."
            },
            {
              "id": "g9-geo-u3-l2-s2",
              "type": "match-pairs",
              "prompt": "Match each river to its drainage system:",
              "pairs": [
                {
                  "id": "g9-geo-u3-l2-s2-p1",
                  "left": "Abbay & Tekezze",
                  "right": "Western (Mediterranean)"
                },
                {
                  "id": "g9-geo-u3-l2-s2-p2",
                  "left": "Wabe Shebelle & Genale",
                  "right": "Southeastern (Indian Ocean)"
                },
                {
                  "id": "g9-geo-u3-l2-s2-p3",
                  "left": "Awash & Omo–Gibe",
                  "right": "Inland (Rift Valley)"
                }
              ],
              "explanation": "Highland divides direct Ethiopia’s rivers into three separate drainage basins."
            }
          ]
        },
        {
          "id": "g9-geo-u3-l3",
          "title": "3.4.1 Formation & Types of Soils",
          "shortLabel": "3.4 Soils",
          "xp": 35,
          "durationMin": 6,
          "kind": "lesson",
          "steps": [
            {
              "id": "g9-geo-u3-l3-s1",
              "type": "concept",
              "kicker": "Section 3.4.1",
              "title": "Soil Composition & Formation Factors",
              "body": "Soil is the loose surface layer supporting plant life, made of mineral particles, organic matter (humus), water, and air. Ethiopian soils result from five soil-forming factors: parent rock material (weathered basalt, granite, sandstone, limestone), climate (rainfall and temperature controlling weathering and humus), living organisms (decomposers and roots), topography/slope (steep slopes erode faster), and time.\n\nVolcanic highland soils (e.g., Nitosols, Vertisols) support dense farming, while arid lowlands have thinner sandy/saline soils.",
              "variant": "definition",
              "tipFromPip": "Remember CLORPT: Climate, Organisms, Relief, Parent rock, Time."
            },
            {
              "id": "g9-geo-u3-l3-s2",
              "type": "true-false",
              "statement": "Soil is made strictly of crushed rock and contains no air, water, or organic matter.",
              "correctAnswer": false,
              "explanation": "False—soil combines minerals, organic matter (humus), air, and water."
            }
          ]
        },
        {
          "id": "g9-geo-u3-l4",
          "title": "3.5 Major Mineral Resources",
          "shortLabel": "3.5 Minerals",
          "xp": 30,
          "durationMin": 5,
          "kind": "lesson",
          "steps": [
            {
              "id": "g9-geo-u3-l4-s1",
              "type": "concept",
              "kicker": "Section 3.5",
              "title": "Minerals & Where They Occur",
              "body": "Mining extracts valuable minerals from the Earth’s crust. Ethiopia’s Precambrian basement rocks hold metallic minerals such as gold (e.g., Adola/Lega Dembi, western greenstone belts), platinum (Yubdo), copper, and iron ore. Sedimentary and volcanic zones host non-metallic and industrial minerals including potash and rock salt (Danakil/Afar), limestone and gypsum (for cement), marble, gemstones (opals, sapphires), and natural gas/geothermal energy potential.",
              "variant": "definition",
              "tipFromPip": "Connect minerals back to Unit 1: basement rocks = metals; Rift/Danakil = salt & potash."
            },
            {
              "id": "g9-geo-u3-l4-s2",
              "type": "mcq",
              "prompt": "Which geological zone hosts most of Ethiopia’s rock salt and potash deposits?",
              "options": [
                "Danakil / Afar Depression",
                "Semien Alpine peak",
                "Lake Tana island",
                "Bale bamboo belt"
              ],
              "correctIndex": 0,
              "explanation": "Evaporite deposits of salt and potash formed in the low, arid Afar/Danakil Depression."
            }
          ]
        },
        {
          "id": "g9-geo-u3-l5",
          "title": "3.6 Biotic Resources: Vegetation & Wildlife",
          "shortLabel": "3.6 Biotic",
          "xp": 35,
          "durationMin": 6,
          "kind": "lesson",
          "steps": [
            {
              "id": "g9-geo-u3-l5-s1",
              "type": "concept",
              "kicker": "Sections 3.6–3.6.2",
              "title": "Vegetation Belts & Endemic Wildlife",
              "body": "Natural vegetation follows rainfall and altitude: Afro-alpine moorland above 3,200 m, montane forests (broadleaf rainforests in SW Ethiopia and coniferous Podocarpus/Juniperus), woodland/savanna grasslands in intermediate lowlands, and desert/semi-desert scrub in arid zones.\n\nEthiopia’s diverse habitats shelter rare endemic mammals and birds—such as the Walia ibex, Ethiopian wolf (Simien fox), gelada baboon, mountain nyala, and Menelik’s bushbuck—protected in national parks like Semien Mountains, Bale Mountains, Nechisar, and Awash.",
              "variant": "definition",
              "tipFromPip": "Habitat diversity explains why Ethiopia has so many endemic species found nowhere else."
            },
            {
              "id": "g9-geo-u3-l5-s2",
              "type": "fill-blank",
              "promptBefore": "Broadleaf rainforests thrive most abundantly in the wetter ",
              "promptAfter": " highlands of Ethiopia.",
              "wordBank": [
                "southwestern",
                "Danakil",
                "Ogaden",
                "extreme northern"
              ],
              "correctAnswer": "southwestern",
              "explanation": "Southwestern highlands receive the longest rainy season, supporting dense broadleaf rainforests."
            }
          ]
        },
        {
          "id": "g9-geo-u3-b1",
          "title": "Unit 3 Review Checkpoint",
          "shortLabel": "Unit 3 Check",
          "xp": 55,
          "durationMin": 8,
          "kind": "boss",
          "steps": [
            {
              "id": "g9-geo-u3-b1-s1",
              "type": "mcq",
              "prompt": "Which characteristic is MOST typical of Ethiopian rivers?",
              "options": [
                "Navigable flat deltas year-round",
                "Steep profiles, waterfalls, and seasonal fluctuation",
                "Frozen channels in winter",
                "Uniform flow every month"
              ],
              "correctIndex": 1,
              "explanation": "Steep relief and seasonal rains create strong hydropower potential but limit inland navigation."
            },
            {
              "id": "g9-geo-u3-b1-s2",
              "type": "match-pairs",
              "prompt": "Match each natural resource with its key fact:",
              "pairs": [
                {
                  "id": "g9-geo-u3-b1-s2-p1",
                  "left": "River Abbay",
                  "right": "Originates in Gojjam / Lake Tana"
                },
                {
                  "id": "g9-geo-u3-b1-s2-p2",
                  "left": "Gold & platinum",
                  "right": "Precambrian basement rocks"
                },
                {
                  "id": "g9-geo-u3-b1-s2-p3",
                  "left": "Potash & rock salt",
                  "right": "Danakil/Afar Depression"
                },
                {
                  "id": "g9-geo-u3-b1-s2-p4",
                  "left": "Walia ibex",
                  "right": "Endemic highland mammal"
                }
              ],
              "explanation": "Unit 3 links landforms and climate directly to water, soil, minerals, and wildlife."
            },
            {
              "id": "g9-geo-u3-b1-s3",
              "type": "true-false",
              "statement": "Topography (slope) has no effect on soil formation or erosion rates.",
              "correctAnswer": false,
              "explanation": "False—steep slopes accelerate runoff and erosion, leaving thinner soils than gentle valley floors."
            }
          ]
        }
      ]
    },
    {
      "id": "g9-geo-u4",
      "unitNumber": 4,
      "title": "Population and Demographic Characteristics",
      "subtitle": "4.1–4.8 Concepts, growth trends, doubling time, pyramids, distribution, impacts & culture",
      "color": "purple",
      "guideSummary": "Unit 4 covers demographic concepts, Ethiopia’s rapid growth since 1900 (11.8M to 114.9M in 2020), population doubling time, age–sex pyramids, spatial distribution and settlements, growth impacts, and Ethiopia’s linguistic/cultural diversity.",
      "guideNotes": [
        {
          "term": "Key Point 1",
          "detail": "Ethiopia is Africa’s second most populous country (estimated 114.9 million in 2020, growth rate ~2.6%, doubling time ~27 years)."
        },
        {
          "term": "Rule of 70",
          "detail": "Doubling time (years) ≈ 70 ÷ annual growth rate (%)."
        },
        {
          "term": "Key Point 3",
          "detail": "Expanding (broad-base) pyramid = youthful population, high fertility, high youth dependency (Ethiopia)."
        },
        {
          "term": "Key Point 4",
          "detail": "About 80% of Ethiopians live in the highlands (>1,500 m) for moderate climate, rain, fertile soil, and lower malaria."
        }
      ],
      "lessons": [
        {
          "id": "g9-geo-u4-l1",
          "title": "4.1.1 Concept of Human Population",
          "shortLabel": "4.1.1",
          "xp": 30,
          "durationMin": 5,
          "kind": "lesson",
          "steps": [
            {
              "id": "g9-geo-u4-l1-s1",
              "type": "concept",
              "kicker": "Section 4.1.1",
              "title": "Population Studies & Demographic Variables",
              "body": "Human population refers to the total number of people living in a defined area at a given time. Demography analyzes population change using three core processes: fertility (births — Crude Birth Rate, CBR), mortality (deaths — Crude Death Rate, CDR), and migration (movement in/out). Natural increase equals CBR minus CDR.\n\nData sources include national censuses (every 10 years ideally), sample surveys, and vital registration systems.",
              "variant": "definition",
              "tipFromPip": "Natural increase ignores migration; total population change includes births, deaths, and migration.",
              "formula": "RNI = CBR − CDR",
              "formulaLabel": "Rate of Natural Increase"
            },
            {
              "id": "g9-geo-u4-l1-s2",
              "type": "mcq",
              "prompt": "Which three demographic processes determine population change in a country?",
              "options": [
                "Weather, altitude, and soil",
                "Fertility, mortality, and migration",
                "Exports, imports, and taxes",
                "Lakes, rivers, and minerals"
              ],
              "correctIndex": 1,
              "explanation": "Population size changes through births (fertility), deaths (mortality), and migration."
            }
          ]
        },
        {
          "id": "g9-geo-u4-l2",
          "title": "4.2.1 Growth Trends & Doubling Time",
          "shortLabel": "4.2.1",
          "xp": 35,
          "durationMin": 6,
          "kind": "lesson",
          "steps": [
            {
              "id": "g9-geo-u4-l2-s1",
              "type": "concept",
              "kicker": "Section 4.2.1 · Growth Table",
              "title": "Ethiopia’s Population Growth 1900–2020",
              "body": "Ethiopia is the second most populous country in Africa. Historical estimates (CSA, 2009 & UN, 2021):\n• 1900: 11.8 M (0.2% growth, doubling time 346 yrs)\n• 1950: 19.2 M (2.0%, 38 yrs)\n• 1984: 42.6 M (3.1%, 22 yrs — peak rate)\n• 2007: 73.8 M (2.6%, 35/27 yrs)\n• 2020*: 114.9 M (2.6% growth, doubling time ≈ 27 yrs).\n\nHigh birth rates paired with declining death rates (better healthcare & vaccines) drove rapid growth.",
              "variant": "definition",
              "tipFromPip": "Use the Rule of 70 for quick exam math: 70 ÷ 2.6% ≈ 27 years.",
              "formula": "Doubling Time ≈ 70 ÷ r",
              "formulaLabel": "r = annual growth rate (%)"
            },
            {
              "id": "g9-geo-u4-l2-s2",
              "type": "mcq",
              "prompt": "Using the Rule of 70, if a country grows at 2.0% per year, roughly how many years will it take to double?",
              "options": [
                "14 years",
                "35 years",
                "70 years",
                "140 years"
              ],
              "correctIndex": 1,
              "explanation": "70 ÷ 2.0 = 35 years."
            }
          ]
        },
        {
          "id": "g9-geo-u4-l3",
          "title": "4.3 Population Composition & Pyramids",
          "shortLabel": "4.3 Pyramids",
          "xp": 40,
          "durationMin": 7,
          "kind": "lesson",
          "steps": [
            {
              "id": "g9-geo-u4-l3-s1",
              "type": "concept",
              "kicker": "Section 4.3",
              "title": "Ethiopia vs. Sweden Population Pyramid",
              "body": "A population pyramid graphs a country’s age and sex structure (males left, females right, 5-year age bars). Ethiopia has an expansive (triangular) pyramid with a very broad base, reflecting high birth rates and a large youthful population (ages 0–14) needing schools, healthcare, and future jobs. By contrast, Sweden’s pyramid is stationary/narrow-based, with low birth rates and a larger elderly share (65+).\n\nAge dependency ratio compares dependent groups (0–14 + 65+) to the working-age group (15–64).",
              "variant": "definition",
              "tipFromPip": "Switch between Ethiopia and Sweden in the animation to compare base width immediately.",
              "animationId": "population-pyramid"
            },
            {
              "id": "g9-geo-u4-l3-s2",
              "type": "true-false",
              "statement": "A population pyramid with a very broad bottom indicates a young, rapidly growing population.",
              "correctAnswer": true,
              "explanation": "True—a wide base reflects large cohorts of children born each year."
            }
          ]
        },
        {
          "id": "g9-geo-u4-l4",
          "title": "4.4–4.6 Distribution, Density & Settlements",
          "shortLabel": "4.4–4.6",
          "xp": 30,
          "durationMin": 5,
          "kind": "lesson",
          "steps": [
            {
              "id": "g9-geo-u4-l4-s1",
              "type": "concept",
              "kicker": "Sections 4.4–4.6",
              "title": "Why Distribution Is Uneven",
              "body": "Crude population density divides total population by total area (people/km²). Ethiopia’s population is distributed very unevenly: highland zones (especially Woina Dega and Dega) are densely populated thanks to moderate temperatures, reliable rain, fertile volcanic soil, and fewer tropical diseases. Arid lowlands (Somali, Afar, parts of Gambella) are sparsely settled. Rural settlements dominate, though urbanization is accelerating around Addis Ababa and regional capitals.",
              "variant": "definition",
              "tipFromPip": "Physical factors (climate, soil, water) + human factors (farming, transport, jobs) drive density."
            },
            {
              "id": "g9-geo-u4-l4-s2",
              "type": "fill-blank",
              "promptBefore": "Crude population density is calculated by dividing total population by total ",
              "promptAfter": ".",
              "wordBank": [
                "land area",
                "rainfall",
                "GDP",
                "elevation"
              ],
              "correctAnswer": "land area",
              "explanation": "Population density measures average people per square kilometer of land area."
            }
          ]
        },
        {
          "id": "g9-geo-u4-l5",
          "title": "4.7 Impacts of Rapid Population Growth",
          "shortLabel": "4.7 Impacts",
          "xp": 30,
          "durationMin": 5,
          "kind": "lesson",
          "steps": [
            {
              "id": "g9-geo-u4-l5-s1",
              "type": "concept",
              "kicker": "Section 4.7",
              "title": "Socio-Economic & Environmental Effects",
              "body": "Rapid population growth puts pressure on land, food supply, forests, water, housing, education, healthcare, and employment. Farmland plots get subdivided smaller and smaller, fueling soil erosion and deforestation. On the other hand, a well-educated, healthy youthful workforce can become a demographic dividend when paired with investment in jobs, schooling, and family-planning services.",
              "variant": "definition",
              "tipFromPip": "Population growth is a challenge when resources lag—and an opportunity when youth are skilled."
            },
            {
              "id": "g9-geo-u4-l5-s2",
              "type": "mcq",
              "prompt": "Which is a common environmental impact of rapid rural population growth?",
              "options": [
                "Expansion of old-growth forest",
                "Deforestation and land fragmentation",
                "Permanent sea-level drop",
                "Elimination of soil erosion"
              ],
              "correctIndex": 1,
              "explanation": "More families sharing limited farmland often shrinks plot sizes and clears trees for fuel and crops."
            }
          ]
        },
        {
          "id": "g9-geo-u4-l6",
          "title": "4.8.1 Language & Cultural Diversity",
          "shortLabel": "4.8.1",
          "xp": 30,
          "durationMin": 5,
          "kind": "lesson",
          "steps": [
            {
              "id": "g9-geo-u4-l6-s1",
              "type": "concept",
              "kicker": "Section 4.8.1",
              "title": "Ethiopia’s Linguistic Super-Families",
              "body": "Ethiopia is home to over 80 languages belonging mainly to two super-families:\n• Afro-Asiatic: Cushitic (e.g., Afaan Oromo, Somali, Sidama, Afar), Semitic (e.g., Amharic, Tigrigna, Gurage, Harari), and Omotic (e.g., Wolaita, Gamo, Kafa).\n• Nilo-Saharan: spoken largely along the western lowlands (e.g., Anuak, Nuer, Gumuz, Berta).\nThis rich linguistic and cultural mosaic shapes music, cuisine, architecture, festivals, and heritage tourism.",
              "variant": "definition",
              "tipFromPip": "Remember the 3 Afro-Asiatic branches: Cushitic, Semitic, Omotic—plus Nilo-Saharan."
            },
            {
              "id": "g9-geo-u4-l6-s2",
              "type": "match-pairs",
              "prompt": "Match each branch to its super-family:",
              "pairs": [
                {
                  "id": "g9-geo-u4-l6-s2-p1",
                  "left": "Cushitic",
                  "right": "Afro-Asiatic"
                },
                {
                  "id": "g9-geo-u4-l6-s2-p2",
                  "left": "Semitic",
                  "right": "Afro-Asiatic"
                },
                {
                  "id": "g9-geo-u4-l6-s2-p3",
                  "left": "Omotic",
                  "right": "Afro-Asiatic"
                },
                {
                  "id": "g9-geo-u4-l6-s2-p4",
                  "left": "Nuer / Anuak",
                  "right": "Nilo-Saharan"
                }
              ],
              "explanation": "Afro-Asiatic includes Cushitic, Semitic, and Omotic; Nilo-Saharan is the second major super-family."
            }
          ]
        },
        {
          "id": "g9-geo-u4-b1",
          "title": "Unit 4 Review Checkpoint",
          "shortLabel": "Unit 4 Check",
          "xp": 55,
          "durationMin": 8,
          "kind": "boss",
          "steps": [
            {
              "id": "g9-geo-u4-b1-s1",
              "type": "mcq",
              "prompt": "According to the textbook’s UN/CSA table, what was Ethiopia’s estimated population in 2020?",
              "options": [
                "42.6 million",
                "73.8 million",
                "114.9 million",
                "190.2 million"
              ],
              "correctIndex": 2,
              "explanation": "The 2020 estimate in the textbook table is 114.9 million."
            },
            {
              "id": "g9-geo-u4-b1-s2",
              "type": "mcq",
              "prompt": "At an annual growth rate of 2.6%, what is the approximate doubling time?",
              "options": [
                "12 years",
                "27 years",
                "50 years",
                "100 years"
              ],
              "correctIndex": 1,
              "explanation": "Using the Rule of 70: 70 ÷ 2.6 ≈ 26.9 ≈ 27 years."
            },
            {
              "id": "g9-geo-u4-b1-s3",
              "type": "true-false",
              "statement": "Most Ethiopians settle in the arid lowlands below 500 m to avoid cool highland air.",
              "correctAnswer": false,
              "explanation": "False—highlands above 1,500 m hold the densest settlement due to better climate, rain, and soils."
            }
          ]
        }
      ]
    },
    {
      "id": "g9-geo-u5",
      "unitNumber": 5,
      "title": "Major Economic and Cultural Activities",
      "subtitle": "5.1–5.7 Economic sectors, agriculture, trade, transport, road safety & tourism",
      "color": "orange",
      "guideSummary": "Unit 5 classifies economic activities into five sectors, evaluates agriculture’s role and challenges (Table 5.1 & Table 5.2), reviews trade and transport, emphasizes road safety, and highlights cultural landscapes and tourism.",
      "guideNotes": [
        {
          "term": "Five sectors",
          "detail": "Primary (extraction), Secondary (manufacturing), Tertiary (services), Quaternary (information/research), Quinary (top leadership)."
        },
        {
          "term": "Agriculture employs ~80% of Ethiopia’s population; GDP shares in 2019/20",
          "detail": "Agriculture 32.7%, Industry 29.0%, Service 39.5%."
        },
        {
          "term": "Over half of Ethiopian farmers hold less than 1 hectare of land (Table 5.2",
          "detail": "61.65% total ≤1.0 ha)."
        },
        {
          "term": "Key Point 4",
          "detail": "Ethiopia’s cultural landscapes (e.g., Lalibela, Aksum, Harar Jugol, Konso terraces) anchor heritage tourism."
        }
      ],
      "lessons": [
        {
          "id": "g9-geo-u5-l1",
          "title": "5.1 Five Sectors of the Economy",
          "shortLabel": "5.1 Sectors",
          "xp": 30,
          "durationMin": 5,
          "kind": "lesson",
          "steps": [
            {
              "id": "g9-geo-u5-l1-s1",
              "type": "concept",
              "kicker": "Section 5.1",
              "title": "From Primary to Quinary Activities",
              "body": "Geographers group economic activities into five sectors:\n1. Primary: harvesting directly from nature (farming, fishing, forestry, mining).\n2. Secondary: manufacturing and processing raw materials into finished goods.\n3. Tertiary: providing services (trade, transport, banking, teaching, healthcare).\n4. Quaternary: information processing, IT, and scientific research.\n5. Quinary: highest-level decision making (government executives, top CEOs, policy leaders).",
              "variant": "definition",
              "tipFromPip": "Follow a coffee bean: grown (Primary) → roasted/packed (Secondary) → sold in a café (Tertiary)."
            },
            {
              "id": "g9-geo-u5-l1-s2",
              "type": "match-pairs",
              "prompt": "Match each job to its economic sector:",
              "pairs": [
                {
                  "id": "g9-geo-u5-l1-s2-p1",
                  "left": "Teff farming & mining",
                  "right": "Primary"
                },
                {
                  "id": "g9-geo-u5-l1-s2-p2",
                  "left": "Textile factory",
                  "right": "Secondary"
                },
                {
                  "id": "g9-geo-u5-l1-s2-p3",
                  "left": "Transport & banking",
                  "right": "Tertiary"
                },
                {
                  "id": "g9-geo-u5-l1-s2-p4",
                  "left": "Scientific R&D",
                  "right": "Quaternary"
                }
              ],
              "explanation": "As countries develop, workers gradually shift from primary extraction into secondary and tertiary sectors."
            }
          ]
        },
        {
          "id": "g9-geo-u5-l2",
          "title": "5.2 Agriculture & GDP Sector Shares",
          "shortLabel": "5.2 Agric.",
          "xp": 35,
          "durationMin": 6,
          "kind": "lesson",
          "steps": [
            {
              "id": "g9-geo-u5-l2-s1",
              "type": "concept",
              "kicker": "Section 5.2 · Table 5.1",
              "title": "Subsistence vs. Cash Crops & Sector Shares",
              "body": "Agriculture employs roughly 80% of Ethiopia’s population. Most smallholders practice subsistence farming (teff, wheat, barley, maize, enset) to feed their families, while cash crops (coffee, oilseeds, pulses, chat, flowers) generate income and export earnings.\n\nShare of GDP (Table 5.1):\n• 2014/15: Agriculture 39.6% · Industry 21.0% · Service 39.5%\n• 2019/20: Agriculture 32.7% · Industry 29.0% · Service 39.5%\nIndustry is steadily rising as agriculture’s relative GDP share declines.",
              "variant": "definition",
              "tipFromPip": "Notice the shift: Industry climbed from 21% to 29% in five years."
            },
            {
              "id": "g9-geo-u5-l2-s2",
              "type": "mcq",
              "prompt": "According to Table 5.1, which sector increased its share of GDP from 21.0% (2014/15) to 29.0% (2019/20)?",
              "options": [
                "Agriculture",
                "Industry",
                "Service",
                "Fishing"
              ],
              "correctIndex": 1,
              "explanation": "Industry expanded from 21.0% to 29.0% over 2014/15–2019/20."
            }
          ]
        },
        {
          "id": "g9-geo-u5-l3",
          "title": "5.2.3 Problems of Agriculture in Ethiopia",
          "shortLabel": "5.2.3",
          "xp": 35,
          "durationMin": 6,
          "kind": "lesson",
          "steps": [
            {
              "id": "g9-geo-u5-l3-s1",
              "type": "concept",
              "kicker": "Section 5.2.3 · Table 5.2",
              "title": "Farmland Fragmentation & Other Constraints",
              "body": "Ethiopian agriculture faces key constraints: tiny fragmented plots, heavy reliance on variable rainfall, backward farm tools/technology, soil erosion and land degradation, post-harvest losses, and limited credit/markets.\n\nTable 5.2 (Farmland Size Holding, 2014/15):\n• <0.10 ha: 7.71%\n• 0.10–0.50 ha: 30.29%\n• 0.51–1.00 ha: 23.65%\n• 1.01–2.00 ha: 24.04%\n• >2.00 ha: 14.31%\nMore than 61% of farming households work 1 hectare or less.",
              "variant": "definition",
              "tipFromPip": "Tiny plots plus variable rain make mechanization and high surpluses difficult."
            },
            {
              "id": "g9-geo-u5-l3-s2",
              "type": "true-false",
              "statement": "According to Table 5.2, the majority of Ethiopian farming households own more than 10 hectares.",
              "correctAnswer": false,
              "explanation": "False—only 0.08% hold more than 10 ha, while over 61% hold 1.0 hectare or less."
            }
          ]
        },
        {
          "id": "g9-geo-u5-l4",
          "title": "5.3.1–5.3.2 Trade & Transportation",
          "shortLabel": "5.3 Trade",
          "xp": 30,
          "durationMin": 5,
          "kind": "lesson",
          "steps": [
            {
              "id": "g9-geo-u5-l4-s1",
              "type": "concept",
              "kicker": "Sections 5.3.1–5.3.2",
              "title": "Exports, Imports & Transport Modes",
              "body": "Trade connects producers and consumers internally and internationally. Ethiopia’s major exports are mostly agricultural and raw commodities (coffee, oilseeds, pulses, chat, flowers, gold, leather, textiles, electricity), while major imports include capital goods (machinery, vehicles), semi-finished goods, fertilizers, fuel, and consumer products.\n\nTransport modes include road (most common), rail (Addis–Djibouti electric line), air (Ethiopian Airlines hub connecting Africa globally), and limited inland water/pipeline links. Because Ethiopia is landlocked, reliable port corridors (e.g., Djibouti) are crucial.",
              "variant": "definition",
              "tipFromPip": "Raw/agricultural exports vs. manufactured/capital imports creates trade imbalance unless value is added."
            },
            {
              "id": "g9-geo-u5-l4-s2",
              "type": "mcq",
              "prompt": "Which of the following is mainly an IMPORT rather than an export for Ethiopia?",
              "options": [
                "Coffee",
                "Oilseeds",
                "Machinery and fertilizer",
                "Cut flowers"
              ],
              "correctIndex": 2,
              "explanation": "Capital machinery, vehicles, fuel, and fertilizers are major Ethiopian imports."
            }
          ]
        },
        {
          "id": "g9-geo-u5-l5",
          "title": "5.5 Road Safety & 5.7 Cultural Tourism",
          "shortLabel": "5.5–5.7",
          "xp": 30,
          "durationMin": 5,
          "kind": "lesson",
          "steps": [
            {
              "id": "g9-geo-u5-l5-s1",
              "type": "concept",
              "kicker": "Sections 5.5 & 5.7",
              "title": "Road Safety & Cultural Landscapes",
              "body": "Road traffic accidents are a serious public-health concern in Ethiopia caused by speeding, unsafe overtaking, drunk/distracted driving, poorly maintained vehicles, and pedestrians walking carelessly on roadways. Following traffic signs, zebra crossings, speed limits, and seatbelts saves lives.\n\nSection 5.7 explores cultural landscapes—places shaped by human culture over time, such as the rock-hewn churches of Lalibela, Aksum obelisks, Harar’s walled Jugol, Konso cultural terraces, and Gondar’s castles—which support sustainable heritage tourism.",
              "variant": "definition",
              "tipFromPip": "Cultural landscapes blend human history with geography to generate jobs and preserve identity."
            },
            {
              "id": "g9-geo-u5-l5-s2",
              "type": "fill-blank",
              "promptBefore": "The stone-walled hillside farms of ",
              "promptAfter": " are a famous Ethiopian cultural landscape supporting sustainable agriculture.",
              "wordBank": [
                "Konso",
                "Danakil",
                "Ogaden",
                "Gambella"
              ],
              "correctAnswer": "Konso",
              "explanation": "Konso’s terraced hillsides prevent erosion and conserve water in dry terrain."
            }
          ]
        },
        {
          "id": "g9-geo-u5-b1",
          "title": "Unit 5 Review Checkpoint",
          "shortLabel": "Unit 5 Check",
          "xp": 50,
          "durationMin": 7,
          "kind": "boss",
          "steps": [
            {
              "id": "g9-geo-u5-b1-s1",
              "type": "mcq",
              "prompt": "Approximately what share of Ethiopia’s population is employed in agriculture?",
              "options": [
                "20%",
                "40%",
                "60%",
                "80%"
              ],
              "correctIndex": 3,
              "explanation": "The textbook notes agriculture employs the majority (~80%) of Ethiopia’s population."
            },
            {
              "id": "g9-geo-u5-b1-s2",
              "type": "mcq",
              "prompt": "Which sector includes top government and corporate policy decision-makers?",
              "options": [
                "Primary",
                "Secondary",
                "Tertiary",
                "Quinary"
              ],
              "correctIndex": 3,
              "explanation": "The quinary sector covers executive-level policy and leadership decisions."
            },
            {
              "id": "g9-geo-u5-b1-s3",
              "type": "true-false",
              "statement": "Obeying speed limits, using seatbelts, and respecting zebra crossings help reduce road fatalities.",
              "correctAnswer": true,
              "explanation": "True—driver and pedestrian safety habits directly lower Ethiopia’s traffic-accident toll."
            }
          ]
        }
      ]
    },
    {
      "id": "g9-geo-u6",
      "unitNumber": 6,
      "title": "Human–Natural Environment Interactions",
      "subtitle": "6.1–6.5 Dependence, adaptation, modification, water & sustainable balance",
      "color": "green",
      "guideSummary": "Unit 6 examines how people depend on, adapt to, and modify the natural environment, why freshwater stewardship matters, and how balancing population with carrying capacity protects watersheds and forests.",
      "guideNotes": [
        {
          "term": "Three core interaction modes",
          "detail": "Dependence (using nature’s resources), Adaptation (adjusting lifestyle/housing/crops), and Modification (changing nature — dams, roads, terracing, deforestation)."
        },
        {
          "term": "Key Point 2",
          "detail": "Sustainable development meets present needs without compromising future generations’ ability to meet theirs."
        }
      ],
      "lessons": [
        {
          "id": "g9-geo-u6-l1",
          "title": "6.1–6.2 Dependence & Adaptation",
          "shortLabel": "6.1–6.2",
          "xp": 30,
          "durationMin": 5,
          "kind": "lesson",
          "steps": [
            {
              "id": "g9-geo-u6-l1-s1",
              "type": "concept",
              "kicker": "Sections 6.1–6.2",
              "title": "Three Ways Humans Interact with Nature",
              "body": "Humans cannot exist separately from nature. Geographers describe three linked relationships:\n1. Dependence: relying on nature for air, water, soil, food, timber, minerals, and energy.\n2. Adaptation: adjusting our clothing, houses, crops, and schedules to fit local conditions (e.g., pastoralism in arid lowlands, thick highland clothing in Dega).\n3. Modification: actively altering landscapes to meet human needs (positive like terracing, irrigation, reforestation; negative like pollution, overgrazing, deforestation).",
              "variant": "definition",
              "tipFromPip": "Ask yourself: Am I using it (depend), fitting into it (adapt), or reshaping it (modify)?"
            },
            {
              "id": "g9-geo-u6-l1-s2",
              "type": "match-pairs",
              "prompt": "Match each example to the correct human–environment interaction:",
              "pairs": [
                {
                  "id": "g9-geo-u6-l1-s2-p1",
                  "left": "Drinking river water & harvesting grain",
                  "right": "Dependence"
                },
                {
                  "id": "g9-geo-u6-l1-s2-p2",
                  "left": "Wearing warm clothing in cold Dega",
                  "right": "Adaptation"
                },
                {
                  "id": "g9-geo-u6-l1-s2-p3",
                  "left": "Building terraces, roads & dams",
                  "right": "Modification"
                }
              ],
              "explanation": "Every community combines dependence, adaptation, and modification daily."
            }
          ]
        },
        {
          "id": "g9-geo-u6-l2",
          "title": "6.3 Modification & Water Stewardship",
          "shortLabel": "6.3 Water",
          "xp": 30,
          "durationMin": 5,
          "kind": "lesson",
          "steps": [
            {
              "id": "g9-geo-u6-l2-s1",
              "type": "concept",
              "kicker": "Section 6.3",
              "title": "Positive vs. Harmful Modifications & Freshwater",
              "body": "Human modifications affect water quantity and quality. Deforestation, factory waste, untreated sewage, and heavy agrochemicals pollute rivers and lakes, reduce groundwater recharge, and accelerate flooding and siltation. Responsible stewardship—buffer trees along riverbanks, wastewater treatment, efficient irrigation, and rainwater harvesting—keeps freshwater clean and dependable.",
              "variant": "definition",
              "tipFromPip": "Trees act like sponges: roots slow rain, recharge aquifers, and filter dirty runoff."
            },
            {
              "id": "g9-geo-u6-l2-s2",
              "type": "true-false",
              "statement": "Clearing vegetation along a riverbank reduces soil erosion and keeps water cleaner.",
              "correctAnswer": false,
              "explanation": "False—removing riverbank trees increases erosion, runoff speed, and sediment pollution."
            }
          ]
        },
        {
          "id": "g9-geo-u6-l3",
          "title": "6.4–6.5 Population Balance & Watersheds",
          "shortLabel": "6.4–6.5",
          "xp": 35,
          "durationMin": 6,
          "kind": "lesson",
          "steps": [
            {
              "id": "g9-geo-u6-l3-s1",
              "type": "concept",
              "kicker": "Sections 6.4–6.5",
              "title": "Carrying Capacity & Sustainable Watersheds",
              "body": "Carrying capacity is the maximum population an environment can sustain indefinitely without degrading its soil, water, and biodiversity. When human demand exceeds carrying capacity, over-cultivation, overgrazing, and forest clearing trigger decline.\n\nCommunity watershed management restores balance by protecting uphill catchment forests, constructing check-dams and stone bunds, rotating crops, and adopting clean cooking energy so families reduce firewood pressure.",
              "variant": "definition",
              "tipFromPip": "Healthy uphill watersheds protect farms, dams, and towns downstream."
            },
            {
              "id": "g9-geo-u6-l3-s2",
              "type": "mcq",
              "prompt": "What is 'carrying capacity' in geography?",
              "options": [
                "Total length of a country’s highway network",
                "Maximum population an environment can sustainably support",
                "Average depth of a river channel",
                "Number of tourists entering a park"
              ],
              "correctIndex": 1,
              "explanation": "Carrying capacity measures the sustainable population limit supported by local natural resources."
            }
          ]
        },
        {
          "id": "g9-geo-u6-b1",
          "title": "Unit 6 Review Checkpoint",
          "shortLabel": "Unit 6 Check",
          "xp": 45,
          "durationMin": 7,
          "kind": "boss",
          "steps": [
            {
              "id": "g9-geo-u6-b1-s1",
              "type": "mcq",
              "prompt": "Building stone terraces on steep hillsides to stop runoff is an example of:",
              "options": [
                "Passive neglect",
                "Sustainable modification",
                "Air pollution",
                "Zero dependence"
              ],
              "correctIndex": 1,
              "explanation": "Terracing actively reshapes slopes in a positive, sustainable way."
            },
            {
              "id": "g9-geo-u6-b1-s2",
              "type": "true-false",
              "statement": "Using clean cooking fuels helps reduce deforestation pressure on highland forests.",
              "correctAnswer": true,
              "explanation": "True—clean fuels replace firewood demand, protecting watershed tree cover."
            }
          ]
        }
      ]
    },
    {
      "id": "g9-geo-u7",
      "unitNumber": 7,
      "title": "Contemporary Geographic Issues in Ethiopia",
      "subtitle": "7.1–7.2 Soil erosion, deforestation, construction demand & Green Legacy",
      "color": "teal",
      "guideSummary": "Unit 7 examines Ethiopia’s pressing environmental challenges—especially highland soil erosion, forest loss from fuelwood and construction demand, and climate change—and highlights practical responses including conservation farming and Ethiopia’s Green Legacy movement.",
      "guideNotes": [
        {
          "term": "Causes of highland soil loss",
          "detail": "heavy rain on steep bare slopes, over-cultivation, overgrazing, deforestation, and plowing downhill."
        },
        {
          "term": "Soil conservation methods",
          "detail": "contour plowing, terracing, strip cropping, crop rotation, check dams, and agroforestry."
        },
        {
          "term": "Key Point 3",
          "detail": "Green Legacy movement plants billions of trees to restore degraded watersheds, fight climate change, and boost livelihoods."
        }
      ],
      "lessons": [
        {
          "id": "g9-geo-u7-l1",
          "title": "7.1 Soil Erosion & Conservation",
          "shortLabel": "7.1 Erosion",
          "xp": 35,
          "durationMin": 6,
          "kind": "lesson",
          "steps": [
            {
              "id": "g9-geo-u7-l1-s1",
              "type": "concept",
              "kicker": "Section 7.1",
              "title": "Stopping Highland Soil Loss",
              "body": "Soil erosion strips away nutrient-rich topsoil faster than nature rebuilds it. In Ethiopia’s highlands, erosion is worsened by steep slopes, intense Kiremt downpours, plowing straight up-and-down hills, overgrazing, and clearing trees.\n\nProven conservation measures:\n• Physical: contour plowing (across the slope), stone bunds/terracing, check-dams in gullies.\n• Biological: strip cropping, cover crops, crop rotation, grass strips, and agroforestry (trees + crops).",
              "variant": "definition",
              "tipFromPip": "Never plow straight down a hill—contour plowing builds tiny dams across every furrow."
            },
            {
              "id": "g9-geo-u7-l1-s2",
              "type": "mcq",
              "prompt": "Which farming practice slows water runoff by plowing across a hillside rather than straight down it?",
              "options": [
                "Downslope plowing",
                "Contour plowing",
                "Deforestation",
                "Overgrazing"
              ],
              "correctIndex": 1,
              "explanation": "Contour plowing follows equal-elevation lines to trap rainwater and soil."
            }
          ]
        },
        {
          "id": "g9-geo-u7-l2",
          "title": "7.1.2–7.2 Forests, Climate & Green Legacy",
          "shortLabel": "7.2 Forests",
          "xp": 35,
          "durationMin": 6,
          "kind": "lesson",
          "steps": [
            {
              "id": "g9-geo-u7-l2-s1",
              "type": "concept",
              "kicker": "Sections 7.1.2 & 7.2",
              "title": "Construction Demand & Green Legacy Movement",
              "body": "Rising population and urban growth increase demand for timber and poles for construction, charcoal, and firewood (Section 7.1.2), driving forest loss alongside farmland expansion. Fewer forests mean hotter local microclimates, disrupted rainfall, faster dam siltation, and lost wildlife habitat.\n\nEthiopia’s Green Legacy movement mobilizes communities nationwide to plant billions of native, fruit, and timber seedlings—restoring watersheds, capturing atmospheric carbon to counter climate change, and creating sustainable income.",
              "variant": "definition",
              "tipFromPip": "Planting trees only works when communities protect and water seedlings after planting day."
            },
            {
              "id": "g9-geo-u7-l2-s2",
              "type": "true-false",
              "statement": "Ethiopia’s Green Legacy movement aims to expand forest cover and combat climate change.",
              "correctAnswer": true,
              "explanation": "True—mass reforestation protects soils, watersheds, biodiversity, and carbon storage."
            }
          ]
        },
        {
          "id": "g9-geo-u7-b1",
          "title": "Unit 7 Review Checkpoint",
          "shortLabel": "Unit 7 Check",
          "xp": 45,
          "durationMin": 7,
          "kind": "boss",
          "steps": [
            {
              "id": "g9-geo-u7-b1-s1",
              "type": "match-pairs",
              "prompt": "Match each problem with its matching conservation solution:",
              "pairs": [
                {
                  "id": "g9-geo-u7-b1-s1-p1",
                  "left": "Steep bare hillside",
                  "right": "Stone terracing & bunds"
                },
                {
                  "id": "g9-geo-u7-b1-s1-p2",
                  "left": "Gully deepening by flood",
                  "right": "Check-dams & grass"
                },
                {
                  "id": "g9-geo-u7-b1-s1-p3",
                  "left": "Fuelwood tree loss",
                  "right": "Green Legacy & clean stoves"
                },
                {
                  "id": "g9-geo-u7-b1-s1-p4",
                  "left": "Depleted soil nutrients",
                  "right": "Crop rotation & compost"
                }
              ],
              "explanation": "Matching physical and biological tools keeps highland soils productive."
            },
            {
              "id": "g9-geo-u7-b1-s2",
              "type": "mcq",
              "prompt": "Which combination MOST accelerates soil erosion on Ethiopian highlands?",
              "options": [
                "Agroforestry and strip cropping",
                "Intense rain on steep, cleared slopes",
                "Contour bunds and grass cover",
                "Zero-tillage and mulching"
              ],
              "correctIndex": 1,
              "explanation": "Heavy rain hitting bare steep soil dislodges and carries away topsoil rapidly."
            }
          ]
        }
      ]
    },
    {
      "id": "g9-geo-u8",
      "unitNumber": 8,
      "title": "Geographic Inquiry Skills and Techniques",
      "subtitle": "8.1–8.5 Maps, components, scale, distance/area, bearings, sketching & graphs",
      "color": "blue",
      "guideSummary": "Unit 8 builds practical map and data literacy: map components, scale conversions, ground distance and area calculations, compass bearings and grid references, map sketching, and interpreting graphs, tables, and diagrams.",
      "guideNotes": [
        {
          "term": "Essential map components",
          "detail": "Title, Legend/Key, Scale, North Arrow (compass rose), Border/Margin, Grid, and Date/Source."
        },
        {
          "term": "Key Point 2",
          "detail": "Representative Fraction (RF) = Map Distance ÷ Ground Distance (same units! Remember 1 km = 100,000 cm)."
        },
        {
          "term": "Compass bearings are measured clockwise from True North (000°/360°)",
          "detail": "E = 090°, S = 180°, W = 270°."
        },
        {
          "term": "Grid references",
          "detail": "read Eastings (bottom) first, then Northings (side) — 'along the corridor, up the stairs'."
        }
      ],
      "lessons": [
        {
          "id": "g9-geo-u8-l1",
          "title": "8.1.1–8.1.2 Meaning & Components of a Map",
          "shortLabel": "8.1 Maps",
          "xp": 30,
          "durationMin": 5,
          "kind": "lesson",
          "steps": [
            {
              "id": "g9-geo-u8-l1-s1",
              "type": "concept",
              "kicker": "Sections 8.1.1–8.1.2",
              "title": "What Makes a Map Complete?",
              "body": "A map is a simplified, scaled representation of all or part of the Earth’s surface drawn on a flat plane from an overhead view. Every good map includes basic marginal components:\n• Title (what/where it shows)\n• Key / Legend (explains symbols & colors)\n• Scale (links map distance to real distance)\n• North Arrow (orientation)\n• Grid (latitude/longitude or national lines)\n• Margin/Border, Date, and Source.",
              "variant": "definition",
              "tipFromPip": "Without a scale, you can’t measure distances; without a legend, symbols are guesswork."
            },
            {
              "id": "g9-geo-u8-l1-s2",
              "type": "match-pairs",
              "prompt": "Match each map component with its purpose:",
              "pairs": [
                {
                  "id": "g9-geo-u8-l1-s2-p1",
                  "left": "Title",
                  "right": "States subject and area"
                },
                {
                  "id": "g9-geo-u8-l1-s2-p2",
                  "left": "Legend / Key",
                  "right": "Explains symbols and colors"
                },
                {
                  "id": "g9-geo-u8-l1-s2-p3",
                  "left": "Scale",
                  "right": "Ratio of map to ground distance"
                },
                {
                  "id": "g9-geo-u8-l1-s2-p4",
                  "left": "North arrow",
                  "right": "Shows compass direction"
                }
              ],
              "explanation": "Standard marginal information lets anyone read and interpret a map accurately."
            }
          ]
        },
        {
          "id": "g9-geo-u8-l2",
          "title": "8.2 Scale, Conversion & Distance",
          "shortLabel": "8.2 Scale",
          "xp": 40,
          "durationMin": 7,
          "kind": "lesson",
          "steps": [
            {
              "id": "g9-geo-u8-l2-s1",
              "type": "concept",
              "kicker": "Sections 8.2 & 8.2.1",
              "title": "Map Scale & Ground Distance",
              "body": "Map scale can be shown as a statement ('1 cm represents 5 km'), a Representative Fraction (RF, e.g., 1:50,000 or 1:800,000), or a graphic/linear bar.\n\nTextbook worked example (8.2.1): If the straight-line distance from B to C on a 1:800,000 map is 4 cm, multiply 4 cm × 800,000 = 3,200,000 cm. Divide by 100,000 cm/km → 32 km on the ground!",
              "variant": "definition",
              "tipFromPip": "Slide the scale in the animation to compare large-scale (zoomed in) vs. small-scale (wide area).",
              "animationId": "map-scale",
              "formula": "Ground Distance = Map Distance × Scale Denominator",
              "formulaLabel": "Convert cm → km by dividing by 100,000",
              "workedSteps": [
                "Map distance (B to C) = 4 cm; Scale = 1:800,000",
                "4 × 800,000 = 3,200,000 cm",
                "3,200,000 ÷ 100,000 = 32 km"
              ]
            },
            {
              "id": "g9-geo-u8-l2-s2",
              "type": "mcq",
              "prompt": "On a 1:50,000 map, a road measures 6 cm long. What is its real ground length?",
              "options": [
                "0.3 km",
                "3 km",
                "30 km",
                "300 km"
              ],
              "correctIndex": 1,
              "explanation": "6 × 50,000 = 300,000 cm. Dividing by 100,000 cm/km gives 3 km."
            }
          ]
        },
        {
          "id": "g9-geo-u8-l3",
          "title": "8.2 Area Measurement on Maps",
          "shortLabel": "8.2 Area",
          "xp": 30,
          "durationMin": 5,
          "kind": "lesson",
          "steps": [
            {
              "id": "g9-geo-u8-l3-s1",
              "type": "concept",
              "kicker": "Section 8.2",
              "title": "Measuring Regular & Irregular Areas",
              "body": "To compute real area from a map, always convert length and width to ground units (km or m) FIRST before multiplying—never multiply cm² by the linear scale directly!\n\nFor regular shapes (rectangles/triangles), apply geometry formulas (A = l × w, A = ½bh). For irregular shapes like lakes or forests, count full grid squares plus half the number of partial squares, then multiply by the area of one grid square.",
              "variant": "definition",
              "tipFromPip": "Trap alert: If 1 cm = 2 km, then 1 cm² = 2 × 2 = 4 km² (square the scale!).",
              "formula": "Area Scale = (Linear Scale)²",
              "formulaLabel": "1 cm : 2 km ⇒ 1 cm² : 4 km²"
            },
            {
              "id": "g9-geo-u8-l3-s2",
              "type": "mcq",
              "prompt": "On a map where 1 cm represents 3 km, what ground area does a 2 cm × 4 cm rectangle cover?",
              "options": [
                "8 km²",
                "24 km²",
                "72 km²",
                "144 km²"
              ],
              "correctIndex": 2,
              "explanation": "Side 1 = 2 × 3 = 6 km; Side 2 = 4 × 3 = 12 km. Area = 6 × 12 = 72 km²."
            }
          ]
        },
        {
          "id": "g9-geo-u8-l4",
          "title": "8.3 Position, Grid Refs & Bearings",
          "shortLabel": "8.3 Position",
          "xp": 40,
          "durationMin": 7,
          "kind": "lesson",
          "steps": [
            {
              "id": "g9-geo-u8-l4-s1",
              "type": "concept",
              "kicker": "Section 8.3",
              "title": "Compass Bearings & Grid References",
              "body": "Position is given with geographic coordinates (latitude/longitude) or national grid references (eastings read first along the bottom, northings second up the side). Direction uses either 16-point compass directions or exact three-digit bearings measured CLOCKWISE from North (000°/360°): East = 090°, South = 180°, West = 270°, Southwest = 225°.",
              "variant": "definition",
              "tipFromPip": "Rotate the needle in the animation to practice reading clockwise bearings from 000° North.",
              "animationId": "compass-bearing"
            },
            {
              "id": "g9-geo-u8-l4-s2",
              "type": "fill-blank",
              "promptBefore": "On a compass, due West corresponds to a three-digit bearing of ",
              "promptAfter": "°.",
              "wordBank": [
                "090",
                "180",
                "270",
                "315"
              ],
              "correctAnswer": "270",
              "explanation": "Measuring clockwise from North: E = 090°, S = 180°, W = 270°."
            }
          ]
        },
        {
          "id": "g9-geo-u8-l5",
          "title": "8.4–8.5 Sketching & Interpreting Graphs",
          "shortLabel": "8.4–8.5",
          "xp": 30,
          "durationMin": 5,
          "kind": "lesson",
          "steps": [
            {
              "id": "g9-geo-u8-l5-s1",
              "type": "concept",
              "kicker": "Sections 8.4–8.5.2",
              "title": "Map Sketching & Reading Data Displays",
              "body": "A sketch map quickly communicates key features, routes, and landmarks using simple lines, clean labels, a north arrow, and a key—without needing exact survey precision.\n\nWhen interpreting tables, line graphs (trends over time), bar graphs (comparisons), pie charts (percentage shares), and climographs (temperature line + rainfall bars), always check the title, axis labels, units, and legends before drawing conclusions.",
              "variant": "definition",
              "tipFromPip": "Read the axes and units FIRST—that prevents 90% of graph-interpretation mistakes."
            },
            {
              "id": "g9-geo-u8-l5-s2",
              "type": "mcq",
              "prompt": "Which chart is best for showing Ethiopia’s population growth trend smoothly from 1900 to 2020?",
              "options": [
                "Pie chart",
                "Line graph",
                "Compass rose",
                "Grid reference"
              ],
              "correctIndex": 1,
              "explanation": "Line graphs clearly display continuous changes and trends over time."
            }
          ]
        },
        {
          "id": "g9-geo-u8-b1",
          "title": "Unit 8 Review Checkpoint",
          "shortLabel": "Unit 8 Check",
          "xp": 55,
          "durationMin": 8,
          "kind": "boss",
          "steps": [
            {
              "id": "g9-geo-u8-b1-s1",
              "type": "mcq",
              "prompt": "Two towns are 5 cm apart on a 1:200,000 map. What is the real distance between them?",
              "options": [
                "1 km",
                "10 km",
                "20 km",
                "100 km"
              ],
              "correctIndex": 1,
              "explanation": "5 × 200,000 = 1,000,000 cm ÷ 100,000 = 10 km."
            },
            {
              "id": "g9-geo-u8-b1-s2",
              "type": "mcq",
              "prompt": "When reading a national grid reference, which line is read FIRST?",
              "options": [
                "Northings (side)",
                "Eastings (bottom)",
                "Contour lines",
                "Compass needle"
              ],
              "correctIndex": 1,
              "explanation": "Always read Eastings first, then Northings."
            },
            {
              "id": "g9-geo-u8-b1-s3",
              "type": "true-false",
              "statement": "A large-scale map (like 1:10,000) shows more detail over a smaller area than a small-scale map (like 1:1,000,000).",
              "correctAnswer": true,
              "explanation": "True—1/10,000 is a larger fraction than 1/1,000,000, so objects appear larger with more detail."
            }
          ]
        }
      ]
    }
  ]
};

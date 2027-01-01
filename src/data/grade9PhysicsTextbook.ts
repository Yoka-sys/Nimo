import {Course} from '../types';

export const GRADE_9_PHYSICS_TEXTBOOK: Course = {
  "id": "g9-phys",
  "grade": 9,
  "subject": "Physics",
  "shortTitle": "Physics · G9",
  "code": "PHY-09",
  "accent": "green",
  "textbookRef": "MoE New Curriculum (2023) · Grade 9 Physics Student Textbook (pp. 1–176)",
  "description": "Complete section-by-section Grade 9 Ethiopian New Curriculum Physics covering all 7 units: human society, physical quantities, kinematics, forces & energy, simple machines, waves & sound, and temperature & thermometry.",
  "textbookVerified": true,
  "units": [
    {
      "id": "g9-phys-u1",
      "unitNumber": 1,
      "title": "Physics and Human Society",
      "subtitle": "Sections 1.1–1.4: Nature, branches, related fields & historical contributors (pp. 1–10)",
      "color": "green",
      "guideSummary": "Unit 1 introduces Physics as the study of matter, energy, and the fundamental laws of the universe, maps its branches (mechanics, thermodynamics, optics, acoustics, electromagnetism, nuclear), connects it to engineering and other sciences, and celebrates major physicists.",
      "guideNotes": [
        {
          "term": "Physics (1.1)",
          "detail": "From Greek 'phusis' (nature); the natural science that studies the laws and principles governing matter, energy, space, and time."
        },
        {
          "term": "Branches (1.2)",
          "detail": "Mechanics, Thermodynamics, Optics, Acoustics, Electromagnetism, Nuclear & Atomic Physics."
        },
        {
          "term": "Key Contributors (1.4)",
          "detail": "Galileo Galilei, Isaac Newton, Michael Faraday, James Clerk Maxwell, Marie Curie, Albert Einstein."
        }
      ],
      "lessons": [
        {
          "id": "g9-phys-u1-l1",
          "title": "1.1 Definition & Nature of Physics",
          "shortLabel": "1.1 Definition",
          "xp": 20,
          "durationMin": 4,
          "kind": "lesson",
          "steps": [
            {
              "id": "g9-phys-u1-l1-s1",
              "type": "concept",
              "kicker": "Section 1.1 · Nature of Physics",
              "title": "What Is Physics?",
              "body": "The word physics comes from the Greek 'phusis' meaning nature. Physics is a natural science that studies the fundamental laws and principles governing matter, energy, motion, forces, and the universe—using observation, experiments, and mathematical models.",
              "variant": "definition",
              "tipFromPip": "Physics explains how the universe works from tiny atoms to galaxies!",
              "textbookPage": "p. 2"
            },
            {
              "id": "g9-phys-u1-l1-s2",
              "type": "mcq",
              "prompt": "Which statement best defines Physics from the Greek word 'phusis'?",
              "options": [
                "A natural science that studies the laws and principles of our universe",
                "A study of living organisms only",
                "A study of ancient languages",
                "A branch of pure accounting"
              ],
              "correctIndex": 0,
              "explanation": "Unit 1 End-of-Unit Q1."
            }
          ]
        },
        {
          "id": "g9-phys-u1-l2",
          "title": "1.2 Branches of Physics",
          "shortLabel": "1.2 Branches",
          "xp": 20,
          "durationMin": 4,
          "kind": "lesson",
          "steps": [
            {
              "id": "g9-phys-u1-l2-s1",
              "type": "concept",
              "kicker": "Section 1.2 · Core Branches",
              "title": "Major Branches of Physics",
              "body": "Classical and modern physics split into key branches: Mechanics (motion and forces, e.g., braking a car), Thermodynamics (heat and temperature), Optics (light and lenses), Acoustics (sound), Electromagnetism (electricity and magnetism), and Atomic/Nuclear Physics (atoms, nuclei, radiation).",
              "variant": "definition",
              "tipFromPip": "Match each everyday event to the branch that explains it!",
              "textbookPage": "p. 3"
            },
            {
              "id": "g9-phys-u1-l2-s2",
              "type": "match-pairs",
              "prompt": "Match each branch of physics to its focus:",
              "pairs": [
                {
                  "id": "g9-phys-u1-l2-s2-p1",
                  "left": "Mechanics",
                  "right": "Motion, forces, and braking cars"
                },
                {
                  "id": "g9-phys-u1-l2-s2-p2",
                  "left": "Optics",
                  "right": "Light, mirrors, and lenses"
                },
                {
                  "id": "g9-phys-u1-l2-s2-p3",
                  "left": "Acoustics",
                  "right": "Sound waves and hearing"
                },
                {
                  "id": "g9-phys-u1-l2-s2-p4",
                  "left": "Thermodynamics",
                  "right": "Heat, temperature, and engines"
                }
              ],
              "explanation": "Directly supports Unit 1 End-of-Unit Q2."
            }
          ]
        },
        {
          "id": "g9-phys-u1-l3",
          "title": "1.3 Related Fields to Physics",
          "shortLabel": "1.3 Related Fields",
          "xp": 20,
          "durationMin": 4,
          "kind": "lesson",
          "steps": [
            {
              "id": "g9-phys-u1-l3-s1",
              "type": "concept",
              "kicker": "Section 1.3 · Interdisciplinary Links",
              "title": "Physics & Engineering, Medicine, Astronomy",
              "body": "Physics underpins almost every STEM field: Engineering (bridges, dams like GERD, turbines), Medicine (X-rays, MRI, ultrasound, laser surgery), Astronomy & Astrophysics (stars, planets, satellites), Geophysics (earthquakes), and Chemistry (atomic structure, bonding).",
              "variant": "definition",
              "tipFromPip": "Think how Ethiopian hydroelectric dams turn water energy into electricity!",
              "textbookPage": "pp. 3–4"
            },
            {
              "id": "g9-phys-u1-l3-s2",
              "type": "mcq",
              "prompt": "Which medical imaging tools are direct applications of physics?",
              "options": [
                "X-rays, ultrasound, and MRI",
                "Stethoscope grammar rules",
                "Soil pH paper only",
                "Paper maps"
              ],
              "correctIndex": 0,
              "explanation": "Physics powers radiation, sound, and magnetic imaging in hospitals."
            }
          ]
        },
        {
          "id": "g9-phys-u1-l4",
          "title": "1.4 Historical Issues & Contributors",
          "shortLabel": "1.4 Contributors",
          "xp": 20,
          "durationMin": 4,
          "kind": "lesson",
          "steps": [
            {
              "id": "g9-phys-u1-l4-s1",
              "type": "concept",
              "kicker": "Section 1.4 · Pioneers",
              "title": "Great Physicists & Discoveries",
              "body": "Physics grew through experiments and bold ideas: Galileo pioneered experimental motion; Isaac Newton formulated laws of motion and gravity; Michael Faraday discovered electromagnetic induction; James Clerk Maxwell unified electricity and magnetism; Marie Curie researched radioactivity; Albert Einstein developed relativity.",
              "variant": "definition",
              "tipFromPip": "Connect one signature discovery to each name!",
              "textbookPage": "pp. 5–7"
            },
            {
              "id": "g9-phys-u1-l4-s2",
              "type": "mcq",
              "prompt": "Which physicist discovered electromagnetic induction used in electric generators?",
              "options": [
                "Michael Faraday",
                "Isaac Newton",
                "Galileo Galilei",
                "Democritus"
              ],
              "correctIndex": 0,
              "explanation": "Faraday's law powers generators and transformers."
            }
          ]
        },
        {
          "id": "g9-phys-u1-boss",
          "title": "Unit 1 Review Checkpoint",
          "shortLabel": "Unit 1 Review",
          "xp": 40,
          "durationMin": 5,
          "kind": "boss",
          "steps": [
            {
              "id": "g9-phys-u1-b1",
              "type": "mcq",
              "prompt": "A moving car suddenly comes to rest after applying brakes. Which branch of physics best explains this?",
              "options": [
                "Mechanics",
                "Optics",
                "Acoustics",
                "Nuclear physics"
              ],
              "correctIndex": 0,
              "explanation": "Unit 1 End-of-Unit Q2."
            },
            {
              "id": "g9-phys-u1-b2",
              "type": "true-false",
              "statement": "Hydroelectric power plants transform gravitational potential energy of water into electrical energy using physics principles.",
              "correctAnswer": true,
              "explanation": "Mechanics and electromagnetism work together in power turbines."
            }
          ]
        }
      ]
    },
    {
      "id": "g9-phys-u2",
      "unitNumber": 2,
      "title": "Physical Quantities",
      "subtitle": "Sections 2.1–2.4: Scales, SI standards, prefixes, safety, scalars/vectors, conversions (pp. 11–38)",
      "color": "blue",
      "guideSummary": "Unit 2 covers measurement scales (nominal, ordinal, interval, ratio), SI base standards and prefixes, measurement tools and safety, fundamental vs derived and scalar vs vector quantities, and unit conversion.",
      "guideNotes": [
        {
          "term": "Measurement Scales (2.1)",
          "detail": "Nominal (labels), Ordinal (rank), Interval (equal steps, no true zero like °C), Ratio (true zero allows × and ÷, like length/mass)."
        },
        {
          "term": "SI Time Standard (2.1)",
          "detail": "1 second = 9,192,631,770 vibration periods of cesium-133 radiation."
        },
        {
          "term": "Scalars vs Vectors (2.3)",
          "detail": "Scalar = magnitude only (mass, time, speed, distance, energy). Vector = magnitude + direction (displacement, velocity, acceleration, force)."
        }
      ],
      "lessons": [
        {
          "id": "g9-phys-u2-l1",
          "title": "2.1 Scales, Standards & SI Prefixes",
          "shortLabel": "2.1 SI & Scales",
          "xp": 25,
          "durationMin": 5,
          "kind": "lesson",
          "steps": [
            {
              "id": "g9-phys-u2-l1-s1",
              "type": "concept",
              "kicker": "Section 2.1 · Measurement Scales",
              "title": "Nominal, Ordinal, Interval & Ratio Scales",
              "body": "Data uses four scales: Nominal (names/categories), Ordinal (ordered ranks), Interval (equal spacing, arbitrary zero like °C), and Ratio (true zero allowing addition, subtraction, multiplication, and division—like mass, length, and time). SI base standards include the second defined by 9,192,631,770 oscillations of cesium-133.",
              "variant": "definition",
              "tipFromPip": "Only RATIO scale has a true zero for multiplication and division!",
              "textbookPage": "pp. 12–19",
              "workedSteps": [
                "Prefixes: giga (10⁹), mega (10⁶), kilo (10³), centi (10⁻²), milli (10⁻³), micro (10⁻⁶), nano (10⁻⁹)."
              ]
            },
            {
              "id": "g9-phys-u2-l1-s2",
              "type": "mcq",
              "prompt": "Which measurement scale allows addition, subtraction, multiplication, AND division?",
              "options": [
                "Ratio scale",
                "Nominal scale",
                "Ordinal scale",
                "Interval scale"
              ],
              "correctIndex": 0,
              "explanation": "Unit 2 End-of-Unit Q1."
            },
            {
              "id": "g9-phys-u2-l1-s3",
              "type": "mcq",
              "prompt": "One nanosecond (1 ns) equals:",
              "options": [
                "10⁻⁹ s",
                "10⁹ s",
                "10⁻⁶ s",
                "10⁻¹² s"
              ],
              "correctIndex": 0,
              "explanation": "Unit 2 End-of-Unit Q5."
            }
          ]
        },
        {
          "id": "g9-phys-u2-l2",
          "title": "2.2 Measurement and Safety",
          "shortLabel": "2.2 Lab Safety",
          "xp": 20,
          "durationMin": 4,
          "kind": "lesson",
          "steps": [
            {
              "id": "g9-phys-u2-l2-s1",
              "type": "concept",
              "kicker": "Section 2.2 · Instruments & Errors",
              "title": "Measuring Safely & Accurately",
              "body": "Physical measurements use instruments matched to scale: meter stick/vernier caliper/micrometer for length, beam balance for mass, stopwatch for time, and thermometer for temperature. Avoid parallax error by reading scales straight-on at eye level, and observe electrical, mechanical, and thermal safety rules.",
              "variant": "definition",
              "tipFromPip": "Eye level straight-on kills parallax error!",
              "textbookPage": "pp. 20–25"
            },
            {
              "id": "g9-phys-u2-l2-s2",
              "type": "true-false",
              "statement": "Reading a measuring cylinder or ruler at an angle introduces parallax error.",
              "correctAnswer": true,
              "explanation": "Always align your eye perpendicular to the scale mark."
            }
          ]
        },
        {
          "id": "g9-phys-u2-l3",
          "title": "2.3 Classification of Physical Quantities",
          "shortLabel": "2.3 Quantities",
          "xp": 25,
          "durationMin": 5,
          "kind": "lesson",
          "steps": [
            {
              "id": "g9-phys-u2-l3-s1",
              "type": "concept",
              "kicker": "Section 2.3 · Fundamental vs Derived, Scalar vs Vector",
              "title": "Classifying Quantities",
              "body": "Fundamental quantities (length, mass, time, temperature, current, amount, luminous intensity) cannot be defined from simpler ones. Derived quantities combine them (speed, density, force, energy/joule). Scalars have magnitude only (mass, speed, time); vectors have magnitude AND direction (displacement, velocity, force, acceleration).",
              "variant": "definition",
              "tipFromPip": "Play with the vector-addition animation to see magnitude + direction!",
              "textbookPage": "pp. 26–28",
              "animationId": "vector-addition"
            },
            {
              "id": "g9-phys-u2-l3-s2",
              "type": "mcq",
              "prompt": "Which of the following is NOT a fundamental physical quantity?",
              "options": [
                "Density",
                "Temperature",
                "Time",
                "Mass"
              ],
              "correctIndex": 0,
              "explanation": "Unit 2 End-of-Unit Q2: density = mass / volume is derived."
            },
            {
              "id": "g9-phys-u2-l3-s3",
              "type": "mcq",
              "prompt": "Which of the following is a derived SI unit?",
              "options": [
                "Joule (J)",
                "Second (s)",
                "Kilogram (kg)",
                "Kelvin (K)"
              ],
              "correctIndex": 0,
              "explanation": "Unit 2 End-of-Unit Q4: 1 J = 1 kg·m²/s²."
            }
          ]
        },
        {
          "id": "g9-phys-u2-l4",
          "title": "2.4 Unit Conversion",
          "shortLabel": "2.4 Conversion",
          "xp": 20,
          "durationMin": 4,
          "kind": "lesson",
          "steps": [
            {
              "id": "g9-phys-u2-l4-s1",
              "type": "concept",
              "kicker": "Section 2.4 · Factor-Label Method",
              "title": "Converting Units Cleanly",
              "body": "Multiply by conversion factors equal to 1 so old units cancel diagonally. Common Grade 9 conversions: 1 km = 1,000 m; 1 h = 3,600 s; to convert km/h to m/s divide by 3.6; to convert m/s to km/h multiply by 3.6.",
              "variant": "formula",
              "tipFromPip": "72 km/h ÷ 3.6 = 20 m/s—memorize that 3.6 shortcut!",
              "textbookPage": "pp. 29–34",
              "formula": "v (m/s) = v (km/h) ÷ 3.6",
              "formulaLabel": "Speed Conversion Shortcut",
              "workedSteps": [
                "Convert 36 km/h to m/s: 36 ÷ 3.6 = 10 m/s.",
                "Convert 15 m/s to km/h: 15 × 3.6 = 54 km/h."
              ]
            },
            {
              "id": "g9-phys-u2-l4-s2",
              "type": "mcq",
              "prompt": "Convert a speed of 90 km/h into m/s:",
              "options": [
                "25 m/s",
                "324 m/s",
                "9 m/s",
                "45 m/s"
              ],
              "correctIndex": 0,
              "explanation": "90 ÷ 3.6 = 25 m/s."
            }
          ]
        },
        {
          "id": "g9-phys-u2-boss",
          "title": "Unit 2 Review Checkpoint",
          "shortLabel": "Unit 2 Review",
          "xp": 40,
          "durationMin": 6,
          "kind": "boss",
          "steps": [
            {
              "id": "g9-phys-u2-b1",
              "type": "mcq",
              "prompt": "The SI standard of time (1 second) is defined using:",
              "options": [
                "9,192,631,770 vibration periods of radiation from a cesium-133 atom",
                "One daily rotation of Earth",
                "A standard pendulum clock",
                "One revolution of the Moon"
              ],
              "correctIndex": 0,
              "explanation": "Unit 2 End-of-Unit Q3."
            },
            {
              "id": "g9-phys-u2-b2",
              "type": "match-pairs",
              "prompt": "Match each quantity as scalar or vector:",
              "pairs": [
                {
                  "id": "g9-phys-u2-b2-p1",
                  "left": "Mass",
                  "right": "Scalar"
                },
                {
                  "id": "g9-phys-u2-b2-p2",
                  "left": "Displacement",
                  "right": "Vector"
                },
                {
                  "id": "g9-phys-u2-b2-p3",
                  "left": "Speed",
                  "right": "Scalar"
                },
                {
                  "id": "g9-phys-u2-b2-p4",
                  "left": "Force",
                  "right": "Vector"
                }
              ],
              "explanation": "Vectors require both magnitude and direction."
            }
          ]
        }
      ]
    },
    {
      "id": "g9-phys-u3",
      "unitNumber": 3,
      "title": "Motion in a Straight Line",
      "subtitle": "Sections 3.1–3.6: Position, distance/displacement, speed, velocity, acceleration & graphs (pp. 39–62)",
      "color": "teal",
      "guideSummary": "Unit 3 develops 1D kinematics: position, distance vs displacement, average & instantaneous speed/velocity, acceleration, uniform motion, and interpreting position–time and velocity–time graphs.",
      "guideNotes": [
        {
          "term": "Distance vs Displacement (3.1)",
          "detail": "Distance = total path length (scalar). Displacement Δx = x_f − x_i (vector from start to finish)."
        },
        {
          "term": "Speed & Velocity (3.2–3.3)",
          "detail": "Average speed = total distance / total time; average velocity = Δx / Δt."
        },
        {
          "term": "Acceleration (3.4)",
          "detail": "a = (v_f − v_i) / Δt, SI unit m/s². Positive = speeding up in + direction; negative = slowing down (deceleration)."
        },
        {
          "term": "Motion Graphs (3.6)",
          "detail": "Slope of x–t graph = velocity; slope of v–t graph = acceleration; area under v–t graph = displacement."
        }
      ],
      "lessons": [
        {
          "id": "g9-phys-u3-l1",
          "title": "3.1 Position, Distance & Displacement",
          "shortLabel": "3.1 Displacement",
          "xp": 20,
          "durationMin": 4,
          "kind": "lesson",
          "steps": [
            {
              "id": "g9-phys-u3-l1-s1",
              "type": "concept",
              "kicker": "Section 3.1 · Describing Location",
              "title": "Distance vs Displacement",
              "body": "Position locates an object relative to a chosen origin. Distance is total path length traveled (scalar, always ≥ 0). Displacement is the straight-line change in position Δx = x_f − x_i (vector, can be positive, negative, or zero).",
              "variant": "formula",
              "tipFromPip": "Round trip back to start? Distance > 0, but Displacement = 0!",
              "textbookPage": "pp. 40–44",
              "animationId": "vector-addition",
              "formula": "Δx = x_final − x_initial",
              "formulaLabel": "Displacement in 1D",
              "workedSteps": [
                "From −3 m to −7 m: Δx = (−7) − (−3) = −4 m (negative!).",
                "From 7 m to −3 m: Δx = (−3) − 7 = −10 m (negative!)."
              ]
            },
            {
              "id": "g9-phys-u3-l1-s2",
              "type": "mcq",
              "prompt": "Which pair of (initial, final) positions gives a POSITIVE displacement?",
              "options": [
                "(−3 m, 5 m)",
                "(−3 m, −7 m)",
                "(7 m, −3 m)",
                "(4 m, 4 m)"
              ],
              "correctIndex": 0,
              "explanation": "Unit 3 End-of-Unit Q5: 5 − (−3) = +8 m."
            }
          ]
        },
        {
          "id": "g9-phys-u3-l2",
          "title": "3.2 Average & Instantaneous Speed",
          "shortLabel": "3.2 Speed",
          "xp": 20,
          "durationMin": 4,
          "kind": "lesson",
          "steps": [
            {
              "id": "g9-phys-u3-l2-s1",
              "type": "concept",
              "kicker": "Section 3.2 · How Fast?",
              "title": "Average vs Instantaneous Speed",
              "body": "Average speed equals total distance divided by total time (v_avg = s / t, SI unit m/s). Instantaneous speed is the speed at one exact moment—like the reading on a car's speedometer.",
              "variant": "formula",
              "tipFromPip": "Average = whole trip; Instantaneous = right this second!",
              "textbookPage": "pp. 45–46",
              "formula": "v_avg = Total Distance / Total Time = s / t",
              "formulaLabel": "Average Speed",
              "workedSteps": [
                "Athlete runs 100 m in 55 s: v_avg = 100 / 55 ≈ 1.82 m/s."
              ]
            },
            {
              "id": "g9-phys-u3-l2-s2",
              "type": "mcq",
              "prompt": "An athlete covers 100 m in 20 s. What is her average speed?",
              "options": [
                "5 m/s",
                "2,000 m/s",
                "0.2 m/s",
                "80 m/s"
              ],
              "correctIndex": 0,
              "explanation": "v = s / t = 100 / 20 = 5 m/s."
            }
          ]
        },
        {
          "id": "g9-phys-u3-l3",
          "title": "3.3 Average & Instantaneous Velocity",
          "shortLabel": "3.3 Velocity",
          "xp": 20,
          "durationMin": 4,
          "kind": "lesson",
          "steps": [
            {
              "id": "g9-phys-u3-l3-s1",
              "type": "concept",
              "kicker": "Section 3.3 · Speed + Direction",
              "title": "Average vs Instantaneous Velocity",
              "body": "Velocity is displacement per unit time (v = Δx / Δt)—a VECTOR with both magnitude and direction. Instantaneous velocity is the velocity at a specific instant.",
              "variant": "definition",
              "tipFromPip": "Change direction even at constant speed → velocity changes!",
              "textbookPage": "pp. 47–49"
            },
            {
              "id": "g9-phys-u3-l3-s2",
              "type": "true-false",
              "statement": "In uniform straight-line motion, average velocity equals instantaneous velocity at every instant.",
              "correctAnswer": true,
              "explanation": "Unit 3 End-of-Unit Q1: constant velocity means the average matches every moment."
            }
          ]
        },
        {
          "id": "g9-phys-u3-l4",
          "title": "3.4 Acceleration",
          "shortLabel": "3.4 Acceleration",
          "xp": 25,
          "durationMin": 5,
          "kind": "lesson",
          "steps": [
            {
              "id": "g9-phys-u3-l4-s1",
              "type": "concept",
              "kicker": "Section 3.4 · Changing Velocity",
              "title": "Calculating Acceleration (m/s²)",
              "body": "Acceleration is the rate of change of velocity: a = (v_f − v_i) / t, measured in m/s². Positive acceleration increases velocity in the positive direction; negative acceleration (deceleration) opposes positive motion and slows the object.",
              "variant": "formula",
              "tipFromPip": "Check units carefully: m/s divided by s gives m/s²!",
              "textbookPage": "pp. 50–51",
              "formula": "a = (v_f − v_i) / t",
              "formulaLabel": "Average Acceleration",
              "workedSteps": [
                "Car speeds from 10 m/s to 30 m/s in 4 s:",
                "a = (30 − 10) / 4 = 5 m/s²."
              ]
            },
            {
              "id": "g9-phys-u3-l4-s2",
              "type": "mcq",
              "prompt": "A car accelerates uniformly from rest to 20 m/s in 5 s. Its acceleration is:",
              "options": [
                "4 m/s²",
                "100 m/s²",
                "0.25 m/s²",
                "15 m/s²"
              ],
              "correctIndex": 0,
              "explanation": "a = (20 − 0) / 5 = 4 m/s²."
            }
          ]
        },
        {
          "id": "g9-phys-u3-l5",
          "title": "3.5 Uniform Motion",
          "shortLabel": "3.5 Uniform Motion",
          "xp": 20,
          "durationMin": 4,
          "kind": "lesson",
          "steps": [
            {
              "id": "g9-phys-u3-l5-s1",
              "type": "concept",
              "kicker": "Section 3.5 · Constant Velocity",
              "title": "Equations of Uniform Motion",
              "body": "In uniform straight-line motion, velocity stays constant so acceleration is ZERO (a = 0). The object covers equal displacements in equal time intervals: Δx = v · t.",
              "variant": "formula",
              "tipFromPip": "Zero acceleration = constant velocity (or standing still)!",
              "textbookPage": "p. 52",
              "formula": "Δx = v · t   (with a = 0)",
              "formulaLabel": "Uniform Motion"
            },
            {
              "id": "g9-phys-u3-l5-s2",
              "type": "mcq",
              "prompt": "A bus travels at a constant 15 m/s for 10 s. How far does it travel?",
              "options": [
                "150 m",
                "1.5 m",
                "25 m",
                "0 m"
              ],
              "correctIndex": 0,
              "explanation": "s = v · t = 15 × 10 = 150 m."
            }
          ]
        },
        {
          "id": "g9-phys-u3-l6",
          "title": "3.6 Graphical Representation of Motion",
          "shortLabel": "3.6 Graphs",
          "xp": 25,
          "durationMin": 5,
          "kind": "lesson",
          "steps": [
            {
              "id": "g9-phys-u3-l6-s1",
              "type": "concept",
              "kicker": "Section 3.6 · Reading Motion Graphs",
              "title": "Slope & Area Rules",
              "body": "Graphs make motion visual! On a position–time (x–t) graph, the SLOPE equals velocity—a horizontal line (slope = 0) means the object is AT REST. On a velocity–time (v–t) graph, the SLOPE equals acceleration, and the AREA under the curve equals displacement.",
              "variant": "definition",
              "tipFromPip": "SLOPE goes down the chain (x → v → a); AREA goes up!",
              "textbookPage": "pp. 53–58",
              "formula": "Slope(x–t) = v   |   Slope(v–t) = a   |   Area(v–t) = Δx",
              "formulaLabel": "Graph Interpretation Rules"
            },
            {
              "id": "g9-phys-u3-l6-s2",
              "type": "mcq",
              "prompt": "What does the area under a velocity–time (v–t) graph represent?",
              "options": [
                "Displacement (distance in uniform motion)",
                "Acceleration",
                "Mass",
                "Force"
              ],
              "correctIndex": 0,
              "explanation": "Unit 3 End-of-Unit Q2: v × t = displacement."
            }
          ]
        },
        {
          "id": "g9-phys-u3-boss",
          "title": "Unit 3 Review Checkpoint",
          "shortLabel": "Unit 3 Review",
          "xp": 40,
          "durationMin": 6,
          "kind": "boss",
          "steps": [
            {
              "id": "g9-phys-u3-b1",
              "type": "mcq",
              "prompt": "If the slope of a distance-against-time graph is zero, the object is:",
              "options": [
                "At rest (not moving)",
                "Accelerating rapidly",
                "Moving at constant high speed",
                "Falling freely"
              ],
              "correctIndex": 0,
              "explanation": "Unit 3 End-of-Unit Q3."
            },
            {
              "id": "g9-phys-u3-b2",
              "type": "mcq",
              "prompt": "Which pair gives a negative displacement along the x-axis?",
              "options": [
                "(7 m, −3 m)",
                "(−3 m, 5 m)",
                "(0 m, 6 m)",
                "(2 m, 2 m)"
              ],
              "correctIndex": 0,
              "explanation": "−3 − 7 = −10 m."
            }
          ]
        }
      ]
    },
    {
      "id": "g9-phys-u4",
      "unitNumber": 4,
      "title": "Force, Work, Energy and Power",
      "subtitle": "Sections 4.1–4.6: Force, Newton's laws, friction, work, KE/PE & power (pp. 63–84)",
      "color": "orange",
      "guideSummary": "Unit 4 covers forces (contact & non-contact), mass vs weight, Newton's three laws of motion, static/kinetic friction, work (W = F·s), kinetic and potential energy, conservation of mechanical energy, and power (P = W/t).",
      "guideNotes": [
        {
          "term": "Newton's Laws (4.2)",
          "detail": "1st: Inertia. 2nd: F_net = m·a. 3rd: Every action has an equal and opposite reaction."
        },
        {
          "term": "Mass vs Weight (4.2)",
          "detail": "Mass (kg) stays constant everywhere. Weight W = m·g (N) depends on gravity (Moon g ≈ 1/6 Earth g)."
        },
        {
          "term": "Work, Energy & Power (4.4–4.6)",
          "detail": "W = F·s (J); KE = ½mv²; PE = mgh; P = W/t (W)."
        }
      ],
      "lessons": [
        {
          "id": "g9-phys-u4-l1",
          "title": "4.1 The Concept of Force",
          "shortLabel": "4.1 Force",
          "xp": 20,
          "durationMin": 4,
          "kind": "lesson",
          "steps": [
            {
              "id": "g9-phys-u4-l1-s1",
              "type": "concept",
              "kicker": "Section 4.1 · Push or Pull",
              "title": "Types & Effects of Force",
              "body": "A force is a push or pull (vector, measured in Newtons, N) that can change an object's speed, direction, or shape. Contact forces act through touching (friction, tension, normal). Non-contact forces act at a distance (gravity, magnetic, electric).",
              "variant": "definition",
              "tipFromPip": "1 Newton accelerates 1 kg by 1 m/s²!",
              "textbookPage": "pp. 64–65",
              "animationId": "vector-addition"
            },
            {
              "id": "g9-phys-u4-l1-s2",
              "type": "mcq",
              "prompt": "Which of the following is a NON-contact force?",
              "options": [
                "Gravitational force",
                "Friction",
                "Tension in a rope",
                "Pushing a door"
              ],
              "correctIndex": 0,
              "explanation": "Gravity acts across empty space without touching."
            }
          ]
        },
        {
          "id": "g9-phys-u4-l2",
          "title": "4.2 Newton's Laws of Motion",
          "shortLabel": "4.2 Newton Laws",
          "xp": 25,
          "durationMin": 6,
          "kind": "lesson",
          "steps": [
            {
              "id": "g9-phys-u4-l2-s1",
              "type": "concept",
              "kicker": "Section 4.2 · Three Fundamental Laws",
              "title": "Inertia, F = ma & Action–Reaction",
              "body": "1st Law (Inertia): objects remain at rest or in uniform motion unless acted on by a net external force. 2nd Law: acceleration is proportional to net force and inversely proportional to mass (F_net = m·a). 3rd Law: for every action force there is an equal and opposite reaction force (when you walk, your foot pushes ground backward and ground pushes you forward). Weight is W = m·g (g ≈ 9.8 m/s² or 10 m/s²).",
              "variant": "formula",
              "tipFromPip": "Action & reaction act on TWO DIFFERENT objects!",
              "textbookPage": "pp. 66–72",
              "formula": "F_net = m · a   |   W = m · g",
              "formulaLabel": "Newton's Second Law & Weight",
              "workedSteps": [
                "10 kg block pushed by 50 N: a = F/m = 50/10 = 5 m/s².",
                "Weight of 50 kg on Earth (g = 10 m/s²): W = 500 N."
              ]
            },
            {
              "id": "g9-phys-u4-l2-s2",
              "type": "mcq",
              "prompt": "What force accelerates a 25 kg object by 4 m/s²?",
              "options": [
                "100 N",
                "6.25 N",
                "29 N",
                "21 N"
              ],
              "correctIndex": 0,
              "explanation": "Unit 4 End-of-Unit Q6: F = m·a = 25 × 4 = 100 N."
            }
          ]
        },
        {
          "id": "g9-phys-u4-l3",
          "title": "4.3 Forces of Friction",
          "shortLabel": "4.3 Friction",
          "xp": 20,
          "durationMin": 4,
          "kind": "lesson",
          "steps": [
            {
              "id": "g9-phys-u4-l3-s1",
              "type": "concept",
              "kicker": "Section 4.3 · Opposing Motion",
              "title": "Static vs Kinetic Friction",
              "body": "Friction opposes relative motion between surfaces in contact. Static friction holds stationary objects; kinetic (sliding) friction opposes moving objects. Friction helps us walk, write, and brake cars, but also wears out machine parts and wastes energy as heat.",
              "variant": "definition",
              "tipFromPip": "Reduce unwanted friction with oil/grease, ball bearings, or smooth surfaces!",
              "textbookPage": "p. 73"
            },
            {
              "id": "g9-phys-u4-l3-s2",
              "type": "true-false",
              "statement": "Without friction, walking forward or braking a car would be nearly impossible.",
              "correctAnswer": true,
              "explanation": "Static friction provides the forward reaction force needed to walk and grip roads."
            }
          ]
        },
        {
          "id": "g9-phys-u4-l4",
          "title": "4.4 The Concept of Work",
          "shortLabel": "4.4 Work",
          "xp": 20,
          "durationMin": 4,
          "kind": "lesson",
          "steps": [
            {
              "id": "g9-phys-u4-l4-s1",
              "type": "concept",
              "kicker": "Section 4.4 · Force × Displacement",
              "title": "Scientific Work (Joule)",
              "body": "In physics, work is done when a force moves an object through a displacement along the direction of the force: W = F · s (unit: Joule, 1 J = 1 N·m). Holding a heavy bag still does ZERO physics work because s = 0!",
              "variant": "formula",
              "tipFromPip": "No displacement along the force = zero work!",
              "textbookPage": "pp. 74–75",
              "formula": "W = F · s   (SI unit: Joule, J)",
              "formulaLabel": "Mechanical Work"
            },
            {
              "id": "g9-phys-u4-l4-s2",
              "type": "mcq",
              "prompt": "Which SI unit measures work and energy?",
              "options": [
                "Joule (J)",
                "Newton (N)",
                "Watt (W)",
                "Pascal (Pa)"
              ],
              "correctIndex": 0,
              "explanation": "Unit 4 Part II Q1."
            }
          ]
        },
        {
          "id": "g9-phys-u4-l5",
          "title": "4.5 Kinetic and Potential Energies",
          "shortLabel": "4.5 KE & PE",
          "xp": 25,
          "durationMin": 5,
          "kind": "lesson",
          "steps": [
            {
              "id": "g9-phys-u4-l5-s1",
              "type": "concept",
              "kicker": "Section 4.5 · Two Mechanical Energies",
              "title": "KE = ½mv² & PE = mgh",
              "body": "Kinetic energy is energy of motion: KE = ½mv². Gravitational potential energy is stored energy due to height: PE = mgh. In the absence of friction, total mechanical energy (KE + PE) is conserved—falling objects trade PE for KE!",
              "variant": "formula",
              "tipFromPip": "Double speed → KE jumps 4× because of v²!",
              "textbookPage": "pp. 76–79",
              "formula": "KE = ½ m v²   |   PE = m g h",
              "formulaLabel": "Kinetic & Potential Energy"
            },
            {
              "id": "g9-phys-u4-l5-s2",
              "type": "mcq",
              "prompt": "What is the kinetic energy of a 2 kg ball moving at 3 m/s?",
              "options": [
                "9 J",
                "6 J",
                "18 J",
                "3 J"
              ],
              "correctIndex": 0,
              "explanation": "KE = ½ × 2 × 3² = 9 J."
            }
          ]
        },
        {
          "id": "g9-phys-u4-l6",
          "title": "4.6 Power",
          "shortLabel": "4.6 Power",
          "xp": 20,
          "durationMin": 4,
          "kind": "lesson",
          "steps": [
            {
              "id": "g9-phys-u4-l6-s1",
              "type": "concept",
              "kicker": "Section 4.6 · Rate of Doing Work",
              "title": "Power (Watt)",
              "body": "Power measures how fast work is done or energy is transferred: P = W / t = E / t, measured in Watts (1 W = 1 J/s; 1 kW = 1,000 W). Two workers lifting the same load do equal work, but the faster one generates greater power.",
              "variant": "formula",
              "tipFromPip": "Same work in half the time = double the power!",
              "textbookPage": "pp. 80–82",
              "formula": "P = W / t   (SI unit: Watt, W = J/s)",
              "formulaLabel": "Power Formula"
            },
            {
              "id": "g9-phys-u4-l6-s2",
              "type": "mcq",
              "prompt": "A motor does 600 J of work in 12 s. What is its power?",
              "options": [
                "50 W",
                "7,200 W",
                "12 W",
                "612 W"
              ],
              "correctIndex": 0,
              "explanation": "P = 600 / 12 = 50 W."
            }
          ]
        },
        {
          "id": "g9-phys-u4-boss",
          "title": "Unit 4 Review Checkpoint",
          "shortLabel": "Unit 4 Review",
          "xp": 40,
          "durationMin": 6,
          "kind": "boss",
          "steps": [
            {
              "id": "g9-phys-u4-b1",
              "type": "mcq",
              "prompt": "What is the weight of a 240 kg object on the Moon (where g is 1/6 of Earth's 10 m/s²)?",
              "options": [
                "400 N",
                "2,400 N",
                "40 N",
                "1,440 N"
              ],
              "correctIndex": 0,
              "explanation": "W = 240 × (10/6) = 400 N (Unit 4 Q8 pattern)."
            },
            {
              "id": "g9-phys-u4-b2",
              "type": "mcq",
              "prompt": "What acceleration does a 50 N net force give to a 10 kg block?",
              "options": [
                "5 m/s²",
                "500 m/s²",
                "0.2 m/s²",
                "40 m/s²"
              ],
              "correctIndex": 0,
              "explanation": "Unit 4 End-of-Unit Q4: a = 50 / 10 = 5 m/s²."
            }
          ]
        }
      ]
    },
    {
      "id": "g9-phys-u5",
      "unitNumber": 5,
      "title": "Simple Machines",
      "subtitle": "Sections 5.1–5.6: Purpose, home/workplace, 6 classes, MA, VR, efficiency & design (pp. 85–118)",
      "color": "purple",
      "guideSummary": "Unit 5 explains how simple machines make work easier by multiplying force, multiplying speed/distance, or changing force direction—never creating energy! It classifies the 6 simple machines, computes MA, VR, and efficiency, and applies them to home and workplace tools.",
      "guideNotes": [
        {
          "term": "Six Simple Machines (5.4)",
          "detail": "Lever (3 classes), Pulley, Inclined Plane, Wheel & Axle, Wedge, Screw."
        },
        {
          "term": "Key Ratios (5.5)",
          "detail": "MA = Load / Effort (L/E). VR = Effort Distance / Load Distance (s_E / s_L). Efficiency η = (MA / VR) × 100%."
        }
      ],
      "lessons": [
        {
          "id": "g9-phys-u5-l1",
          "title": "5.1–5.3 Purpose & Examples at Home/Work",
          "shortLabel": "5.1–5.3 Purpose",
          "xp": 20,
          "durationMin": 4,
          "kind": "lesson",
          "steps": [
            {
              "id": "g9-phys-u5-l1-s1",
              "type": "concept",
              "kicker": "Sections 5.1–5.3 · Making Work Easier",
              "title": "What Simple Machines Can & Cannot Do",
              "body": "Simple machines help us perform work by (1) multiplying force, (2) multiplying speed/distance, or (3) changing the direction of applied force. CRUCIAL RULE: NO machine creates energy—ideal output work at best equals input work, and real machines always lose some energy to friction. Everyday examples include scissors, knives, brooms, bottle openers, wheelbarrows, ramps, and pulley hoists.",
              "variant": "definition",
              "tipFromPip": "Machines multiply force OR speed—NEVER energy!",
              "textbookPage": "pp. 86–92"
            },
            {
              "id": "g9-phys-u5-l1-s2",
              "type": "mcq",
              "prompt": "Which statement about simple machines is NOT correct?",
              "options": [
                "Machines create extra energy to help us",
                "Machines make work easier",
                "Machines can act as force multipliers",
                "Machines can act as speed multipliers"
              ],
              "correctIndex": 0,
              "explanation": "Unit 5 End-of-Unit Q1."
            }
          ]
        },
        {
          "id": "g9-phys-u5-l2",
          "title": "5.4 Classification of Simple Machines",
          "shortLabel": "5.4 Six Types",
          "xp": 20,
          "durationMin": 4,
          "kind": "lesson",
          "steps": [
            {
              "id": "g9-phys-u5-l2-s1",
              "type": "concept",
              "kicker": "Section 5.4 · Two Families, Six Types",
              "title": "Levers, Pulleys, Planes, Wedges, Screws & Wheel-Axle",
              "body": "The six simple machines group into lever family (lever—1st, 2nd, 3rd class; pulley; wheel & axle) and inclined-plane family (inclined plane; wedge; screw). Notice where fulcrum, load, and effort sit for levers: 1st class = F in middle (crowbar, scissors); 2nd class = L in middle (wheelbarrow, nutcracker); 3rd class = E in middle (tongs, human forearm).",
              "variant": "definition",
              "tipFromPip": "1-2-3 → F-L-E in the middle!",
              "textbookPage": "pp. 93–95"
            },
            {
              "id": "g9-phys-u5-l2-s2",
              "type": "match-pairs",
              "prompt": "Match each lever class with what sits in the middle:",
              "pairs": [
                {
                  "id": "g9-phys-u5-l2-s2-p1",
                  "left": "1st class (scissors)",
                  "right": "Fulcrum (F)"
                },
                {
                  "id": "g9-phys-u5-l2-s2-p2",
                  "left": "2nd class (wheelbarrow)",
                  "right": "Load (L)"
                },
                {
                  "id": "g9-phys-u5-l2-s2-p3",
                  "left": "3rd class (tongs)",
                  "right": "Effort (E)"
                },
                {
                  "id": "g9-phys-u5-l2-s2-p4",
                  "left": "Single fixed pulley",
                  "right": "Changes force direction"
                }
              ],
              "explanation": "F-L-E mnemonic solves lever questions instantly."
            }
          ]
        },
        {
          "id": "g9-phys-u5-l3",
          "title": "5.5 Mechanical Advantage, Velocity Ratio & Efficiency",
          "shortLabel": "5.5 MA, VR & η",
          "xp": 25,
          "durationMin": 6,
          "kind": "lesson",
          "steps": [
            {
              "id": "g9-phys-u5-l3-s1",
              "type": "concept",
              "kicker": "Section 5.5 · Core Formulas",
              "title": "MA, VR and Efficiency (%)",
              "body": "Mechanical Advantage (MA) = Load / Effort (L/E). Velocity Ratio (VR) = Effort distance / Load distance (s_E / s_L). Efficiency η = (W_out / W_in) × 100% = (MA / VR) × 100%. Because friction is always present, real machines have η < 100% (MA < VR).",
              "variant": "formula",
              "tipFromPip": "MA uses forces; VR uses distances; Efficiency compares MA to VR!",
              "textbookPage": "pp. 96–112",
              "formula": "MA = L / E   |   VR = s_E / s_L   |   η = (MA / VR) × 100%",
              "formulaLabel": "Simple Machine Formulas",
              "workedSteps": [
                "Effort 30 N lifts 150 N load → MA = 150 / 30 = 5.",
                "If VR = 6, η = (5 / 6) × 100% ≈ 83.3%."
              ]
            },
            {
              "id": "g9-phys-u5-l3-s2",
              "type": "mcq",
              "prompt": "An effort of 30 N raises a load of 150 N. What is the mechanical advantage?",
              "options": [
                "5",
                "4,500",
                "0.2",
                "120"
              ],
              "correctIndex": 0,
              "explanation": "Unit 5 End-of-Unit Q4: MA = 150 / 30 = 5."
            }
          ]
        },
        {
          "id": "g9-phys-u5-l4",
          "title": "5.6 Designing a Simple Machine",
          "shortLabel": "5.6 Design",
          "xp": 20,
          "durationMin": 4,
          "kind": "lesson",
          "steps": [
            {
              "id": "g9-phys-u5-l4-s1",
              "type": "concept",
              "kicker": "Section 5.6 · Engineering Practice",
              "title": "Combining Machines & Reducing Friction",
              "body": "Compound machines combine two or more simple machines (like a bicycle or pulley block). Good machine design maximizes mechanical advantage for the task while reducing friction with lubrication and strong lightweight materials so efficiency stays high.",
              "variant": "definition",
              "tipFromPip": "Simple parts combine to build cranes, bikes, and farm tools!",
              "textbookPage": "pp. 113–115"
            },
            {
              "id": "g9-phys-u5-l4-s2",
              "type": "mcq",
              "prompt": "If a machine raises a load 8 m while the effort moves only 2 m, it acts as a:",
              "options": [
                "Distance (speed) multiplier",
                "Force multiplier",
                "Energy creator",
                "Frictionless engine"
              ],
              "correctIndex": 0,
              "explanation": "Unit 5 End-of-Unit Q3: load moves farther than effort (VR < 1)."
            }
          ]
        },
        {
          "id": "g9-phys-u5-boss",
          "title": "Unit 5 Review Checkpoint",
          "shortLabel": "Unit 5 Review",
          "xp": 40,
          "durationMin": 5,
          "kind": "boss",
          "steps": [
            {
              "id": "g9-phys-u5-b1",
              "type": "mcq",
              "prompt": "A machine has VR = 4 and MA = 3. What is its efficiency?",
              "options": [
                "75%",
                "133%",
                "12%",
                "25%"
              ],
              "correctIndex": 0,
              "explanation": "η = (3 / 4) × 100% = 75%."
            },
            {
              "id": "g9-phys-u5-b2",
              "type": "true-false",
              "statement": "Friction is the main reason a real machine's efficiency is always less than 100%.",
              "correctAnswer": true,
              "explanation": "Part of the input work is always converted into heat against friction."
            }
          ]
        }
      ]
    },
    {
      "id": "g9-phys-u6",
      "unitNumber": 6,
      "title": "Mechanical Oscillation and Sound Wave",
      "subtitle": "Sections 6.1–6.6: Waves, pendulum/spring, energy, sound, superposition & traits (pp. 119–144)",
      "color": "blue",
      "guideSummary": "Unit 6 teaches wave anatomy (amplitude, wavelength, period, frequency, v = λf), simple harmonic motion of pendulums and springs, transverse vs longitudinal waves, sound propagation & speed, superposition/interference, and pitch/loudness/quality.",
      "guideNotes": [
        {
          "term": "Wave Equation (6.1)",
          "detail": "v = λ · f, and T = 1 / f (period in s, frequency in Hz)."
        },
        {
          "term": "Pendulum & Spring (6.2)",
          "detail": "T_pendulum = 2π√(L/g); T_spring = 2π√(m/k)."
        },
        {
          "term": "Sound Waves (6.4–6.6)",
          "detail": "Longitudinal mechanical wave (needs medium). Fastest in solids, slower in liquids, slowest in gases; faster in warm air than cold air."
        }
      ],
      "lessons": [
        {
          "id": "g9-phys-u6-l1",
          "title": "6.1 Common Characteristics of Waves",
          "shortLabel": "6.1 Wave Traits",
          "xp": 25,
          "durationMin": 5,
          "kind": "lesson",
          "steps": [
            {
              "id": "g9-phys-u6-l1-s1",
              "type": "concept",
              "kicker": "Section 6.1 · Wave Anatomy",
              "title": "Amplitude, Wavelength, Period & Speed",
              "body": "Waves transfer ENERGY without transferring net matter. Key properties: amplitude (max displacement), wavelength λ (crest-to-crest distance), period T (time for 1 cycle), and frequency f = 1/T (cycles per second, Hz). Wave speed connects them: v = λ · f.",
              "variant": "formula",
              "tipFromPip": "Explore the interactive wave-motion animation!",
              "textbookPage": "pp. 120–121",
              "animationId": "wave-motion",
              "formula": "v = λ · f   |   f = 1 / T",
              "formulaLabel": "Fundamental Wave Relation",
              "workedSteps": [
                "Wave of λ = 2 m and f = 5 Hz → v = 10 m/s."
              ]
            },
            {
              "id": "g9-phys-u6-l1-s2",
              "type": "mcq",
              "prompt": "An electromagnetic wave has wavelength λ = 10 nm (10⁻⁸ m) and speed c = 3 × 10⁸ m/s. Its frequency is:",
              "options": [
                "3 × 10¹⁶ Hz",
                "3 × 10⁰ Hz",
                "3 × 10⁸ Hz",
                "10¹⁶ Hz"
              ],
              "correctIndex": 0,
              "explanation": "Unit 6 End-of-Unit Q5: f = c / λ = (3×10⁸) / (10⁻⁸) = 3×10¹⁶ Hz."
            }
          ]
        },
        {
          "id": "g9-phys-u6-l2",
          "title": "6.2 String, Pendulum & Spring",
          "shortLabel": "6.2 Pendulum",
          "xp": 25,
          "durationMin": 5,
          "kind": "lesson",
          "steps": [
            {
              "id": "g9-phys-u6-l2-s1",
              "type": "concept",
              "kicker": "Section 6.2 · Simple Harmonic Motion",
              "title": "Period of a Pendulum & Spring",
              "body": "A simple pendulum swings back and forth with period T = 2π√(L/g) — notice it depends on length L and gravity g, NOT bob mass! A mass-spring oscillator has period T = 2π√(m/k), where k is the spring constant (N/m).",
              "variant": "formula",
              "tipFromPip": "Pendulum period ignores mass; spring period depends on mass m!",
              "textbookPage": "pp. 122–128",
              "formula": "Pendulum: T = 2π√(L/g)   |   Spring: T = 2π√(m/k)",
              "formulaLabel": "Oscillator Period Formulas",
              "workedSteps": [
                "Spring with m = 2 kg, k = 800 N/m: m/k = 1/400 → √ = 1/20 → T = 2π/20 ≈ 0.314 s."
              ]
            },
            {
              "id": "g9-phys-u6-l2-s2",
              "type": "mcq",
              "prompt": "Doubling the mass of a simple pendulum bob (keeping length fixed) will:",
              "options": [
                "Leave its period unchanged",
                "Double its period",
                "Halve its period",
                "Stop it swinging"
              ],
              "correctIndex": 0,
              "explanation": "Mass cancels out of T = 2π√(L/g)."
            }
          ]
        },
        {
          "id": "g9-phys-u6-l3",
          "title": "6.3 Propagation of Waves & Energy",
          "shortLabel": "6.3 Transverse",
          "xp": 20,
          "durationMin": 4,
          "kind": "lesson",
          "steps": [
            {
              "id": "g9-phys-u6-l3-s1",
              "type": "concept",
              "kicker": "Section 6.3 · Two Wave Types",
              "title": "Transverse vs Longitudinal Waves",
              "body": "In TRANSVERSE waves (light, ripples on water, vibrating string), particle vibrations are perpendicular to wave direction. In LONGITUDINAL waves (sound, compressed slinky), particle vibrations are parallel to wave direction, forming compressions and rarefactions.",
              "variant": "definition",
              "tipFromPip": "T = perpendicular (looks like +); Longitudinal = parallel!",
              "textbookPage": "pp. 129–130",
              "animationId": "wave-motion"
            },
            {
              "id": "g9-phys-u6-l3-s2",
              "type": "mcq",
              "prompt": "In which wave type do particles vibrate PARALLEL to the direction of wave travel?",
              "options": [
                "Longitudinal wave (e.g., sound)",
                "Transverse wave (e.g., light)",
                "Standing color wave",
                "Static wave"
              ],
              "correctIndex": 0,
              "explanation": "Unit 6 End-of-Unit Q4."
            }
          ]
        },
        {
          "id": "g9-phys-u6-l4",
          "title": "6.4 Sound Waves",
          "shortLabel": "6.4 Sound",
          "xp": 20,
          "durationMin": 4,
          "kind": "lesson",
          "steps": [
            {
              "id": "g9-phys-u6-l4-s1",
              "type": "concept",
              "kicker": "Section 6.4 · Mechanical Wave",
              "title": "Speed of Sound in Media & Echoes",
              "body": "Sound is a longitudinal mechanical wave requiring a material medium (it CANNOT travel through a vacuum). Sound travels FASTEST in solids (particles tightly packed), slower in liquids, and slowest in gases—and faster in warm air than cold air (~331–343 m/s in air). Reflected sound creates echoes.",
              "variant": "definition",
              "tipFromPip": "Solids > Liquids > Gases for speed of sound!",
              "textbookPage": "pp. 131–136"
            },
            {
              "id": "g9-phys-u6-l4-s2",
              "type": "mcq",
              "prompt": "In which medium does sound travel FASTEST?",
              "options": [
                "Steel (solid)",
                "Water (liquid)",
                "Warm air (gas)",
                "Vacuum"
              ],
              "correctIndex": 0,
              "explanation": "Tightly bound solid particles pass vibrations quickest."
            }
          ]
        },
        {
          "id": "g9-phys-u6-l5",
          "title": "6.5–6.6 Superposition & Characteristics of Sound",
          "shortLabel": "6.5–6.6 Pitch",
          "xp": 20,
          "durationMin": 4,
          "kind": "lesson",
          "steps": [
            {
              "id": "g9-phys-u6-l5-s1",
              "type": "concept",
              "kicker": "Sections 6.5–6.6 · Interference & Hearing",
              "title": "Superposition, Pitch, Loudness & Quality",
              "body": "When waves meet, their displacements add (superposition): crests meeting crests cause constructive interference (larger amplitude); crest meeting trough causes destructive interference (cancellation). Human hearing distinguishes sound by pitch (depends on frequency), loudness (depends on amplitude/intensity), and quality/timbre (waveform shape).",
              "variant": "definition",
              "tipFromPip": "Pitch = frequency; Loudness = amplitude!",
              "textbookPage": "pp. 137–140"
            },
            {
              "id": "g9-phys-u6-l5-s2",
              "type": "match-pairs",
              "prompt": "Match each sound property to its physical cause:",
              "pairs": [
                {
                  "id": "g9-phys-u6-l5-s2-p1",
                  "left": "Pitch",
                  "right": "Frequency (Hz)"
                },
                {
                  "id": "g9-phys-u6-l5-s2-p2",
                  "left": "Loudness",
                  "right": "Amplitude / intensity"
                },
                {
                  "id": "g9-phys-u6-l5-s2-p3",
                  "left": "Constructive interference",
                  "right": "Crest meets crest"
                },
                {
                  "id": "g9-phys-u6-l5-s2-p4",
                  "left": "Destructive interference",
                  "right": "Crest meets trough"
                }
              ],
              "explanation": "Key ideas from Sections 6.5–6.6."
            }
          ]
        },
        {
          "id": "g9-phys-u6-boss",
          "title": "Unit 6 Review Checkpoint",
          "shortLabel": "Unit 6 Review",
          "xp": 40,
          "durationMin": 6,
          "kind": "boss",
          "steps": [
            {
              "id": "g9-phys-u6-b1",
              "type": "mcq",
              "prompt": "What is the period of a 4 m pendulum on Earth (use g ≈ 10 m/s²)?",
              "options": [
                "≈ 4.0 s (2π√0.4)",
                "1.0 s",
                "40 s",
                "0.25 s"
              ],
              "correctIndex": 0,
              "explanation": "Unit 6 End-of-Unit Q1."
            },
            {
              "id": "g9-phys-u6-b2",
              "type": "true-false",
              "statement": "Sound travels faster in warm air than in cold air.",
              "correctAnswer": true,
              "explanation": "Unit 6 End-of-Unit Q3(b): warmer air molecules move faster and transmit vibrations quicker."
            }
          ]
        }
      ]
    },
    {
      "id": "g9-phys-u7",
      "unitNumber": 7,
      "title": "Temperature and Thermometry",
      "subtitle": "Sections 7.1–7.7: Heat vs temp, safety, scales, thermometers, conversions & expansion (pp. 145–176)",
      "color": "green",
      "guideSummary": "Unit 7 defines temperature and thermal equilibrium, covers extreme temperature safety, explains phase changes and expansion effects, compares thermometers and temperature scales (°C, °F, K), teaches exact scale conversions, and calculates linear thermal expansion.",
      "guideNotes": [
        {
          "term": "Temperature (7.1)",
          "detail": "Measure of hotness/coldness AND average kinetic energy of particles in a body."
        },
        {
          "term": "Scale Conversions (7.6)",
          "detail": "K = °C + 273.15   |   °F = (9/5)°C + 32   |   −40°C = −40°F."
        },
        {
          "term": "Thermal Expansion (7.7)",
          "detail": "ΔL = α · L₀ · ΔT (solids, liquids, and gases generally expand when heated and contract when cooled)."
        }
      ],
      "lessons": [
        {
          "id": "g9-phys-u7-l1",
          "title": "7.1–7.2 Temperature, Life & Extreme Safety",
          "shortLabel": "7.1–7.2 Temp",
          "xp": 20,
          "durationMin": 4,
          "kind": "lesson",
          "steps": [
            {
              "id": "g9-phys-u7-l1-s1",
              "type": "concept",
              "kicker": "Sections 7.1–7.2 · Particle Energy",
              "title": "Defining Temperature & Staying Safe",
              "body": "Temperature measures the degree of hotness or coldness of a body AND the average kinetic energy of its molecules. Extreme heat causes burns and heatstroke; extreme cold causes hypothermia and frostbite—so proper protective gear and hydration are essential.",
              "variant": "definition",
              "tipFromPip": "Temperature = AVERAGE kinetic energy of molecules!",
              "textbookPage": "pp. 146–148",
              "animationId": "states-of-matter"
            },
            {
              "id": "g9-phys-u7-l1-s2",
              "type": "mcq",
              "prompt": "Which best defines temperature?",
              "options": [
                "Degree of hotness/coldness AND average molecular kinetic energy",
                "Total mass of a body",
                "Total volume only",
                "Wind speed"
              ],
              "correctIndex": 0,
              "explanation": "Unit 7 End-of-Unit Q1 (D: A and B)."
            }
          ]
        },
        {
          "id": "g9-phys-u7-l2",
          "title": "7.3 Temperature Change & Its Effects",
          "shortLabel": "7.3 Effects",
          "xp": 20,
          "durationMin": 4,
          "kind": "lesson",
          "steps": [
            {
              "id": "g9-phys-u7-l2-s1",
              "type": "concept",
              "kicker": "Section 7.3 · States of Matter",
              "title": "Heating, Phase Change & Expansion",
              "body": "Adding heat raises particle speed and usually causes expansion or a change of state (solid ↔ liquid ↔ gas). During melting or boiling, temperature stays steady while heat breaks intermolecular bonds.",
              "variant": "definition",
              "tipFromPip": "Watch particles speed up in the states-of-matter animation!",
              "textbookPage": "pp. 149–151",
              "animationId": "states-of-matter"
            },
            {
              "id": "g9-phys-u7-l2-s2",
              "type": "true-false",
              "statement": "A good thermometric substance should expand or contract uniformly with temperature change.",
              "correctAnswer": true,
              "explanation": "Unit 7 End-of-Unit Q3."
            }
          ]
        },
        {
          "id": "g9-phys-u7-l3",
          "title": "7.4–7.5 Thermometric Scales & Thermometers",
          "shortLabel": "7.4–7.5 Scales",
          "xp": 20,
          "durationMin": 4,
          "kind": "lesson",
          "steps": [
            {
              "id": "g9-phys-u7-l3-s1",
              "type": "concept",
              "kicker": "Sections 7.4–7.5 · Measuring Devices",
              "title": "Celsius, Fahrenheit, Kelvin & Types",
              "body": "Three common scales: Celsius (water freezes 0°C, boils 100°C), Fahrenheit (32°F to 212°F), and Kelvin (absolute zero 0 K = −273.15°C; water freezes 273 K, boils 373 K). Common thermometers include liquid-in-glass (mercury/alcohol), clinical (constriction holds peak reading), digital, and thermocouple thermometers.",
              "variant": "definition",
              "tipFromPip": "0 K is absolute zero—particles stop thermal motion!",
              "textbookPage": "pp. 152–161"
            },
            {
              "id": "g9-phys-u7-l3-s2",
              "type": "mcq",
              "prompt": "Which instrument is specifically used to measure temperature?",
              "options": [
                "Thermometer",
                "Barometer",
                "Anemometer",
                "Hydrometer"
              ],
              "correctIndex": 0,
              "explanation": "Unit 7 End-of-Unit Q2."
            }
          ]
        },
        {
          "id": "g9-phys-u7-l4",
          "title": "7.6 Conversion Between Temperature Scales",
          "shortLabel": "7.6 Convert",
          "xp": 25,
          "durationMin": 5,
          "kind": "lesson",
          "steps": [
            {
              "id": "g9-phys-u7-l4-s1",
              "type": "concept",
              "kicker": "Section 7.6 · Exact Formulas",
              "title": "Converting °C, °F and K",
              "body": "Memorize these conversion equations: K = °C + 273 (or 273.15), °C = K − 273, °F = (9/5)°C + 32, and °C = (5/9)(°F − 32). Fun fact: at −40°, Celsius and Fahrenheit read the exact same number!",
              "variant": "formula",
              "tipFromPip": "−40°C = −40°F is a classic exam favorite!",
              "textbookPage": "pp. 162–165",
              "formula": "K = °C + 273   |   °F = (9/5)°C + 32",
              "formulaLabel": "Temperature Conversion Equations",
              "workedSteps": [
                "25°C → K = 25 + 273 = 298 K.",
                "100°C → °F = (9/5)(100) + 32 = 212°F."
              ]
            },
            {
              "id": "g9-phys-u7-l4-s2",
              "type": "mcq",
              "prompt": "At what temperature do the Celsius and Fahrenheit scales read the exact same value?",
              "options": [
                "−40°",
                "+40°",
                "0°",
                "32°"
              ],
              "correctIndex": 0,
              "explanation": "Unit 7 End-of-Unit Q4: −40°C = −40°F."
            }
          ]
        },
        {
          "id": "g9-phys-u7-l5",
          "title": "7.7 Thermal Expansion of Materials",
          "shortLabel": "7.7 Expansion",
          "xp": 20,
          "durationMin": 4,
          "kind": "lesson",
          "steps": [
            {
              "id": "g9-phys-u7-l5-s1",
              "type": "concept",
              "kicker": "Section 7.7 · Bridges, Rails & Bimetallic Strips",
              "title": "Linear Expansion Formula",
              "body": "Most materials expand when heated because faster particles vibrate farther apart. Linear expansion of a solid rod is ΔL = α · L₀ · ΔT, where α is the coefficient of linear expansion. Engineers leave expansion gaps in bridges and railway tracks and use bimetallic strips in thermostats.",
              "variant": "formula",
              "tipFromPip": "Gaps in bridges stop steel from buckling on hot afternoons!",
              "textbookPage": "pp. 166–170",
              "formula": "ΔL = α · L₀ · ΔT",
              "formulaLabel": "Linear Thermal Expansion"
            },
            {
              "id": "g9-phys-u7-l5-s2",
              "type": "true-false",
              "statement": "Engineers leave small gaps between railway track sections to allow safe thermal expansion in hot weather.",
              "correctAnswer": true,
              "explanation": "Without gaps, expanding metal rails would bend and buckle."
            }
          ]
        },
        {
          "id": "g9-phys-u7-boss",
          "title": "Unit 7 Review Checkpoint",
          "shortLabel": "Unit 7 Review",
          "xp": 40,
          "durationMin": 5,
          "kind": "boss",
          "steps": [
            {
              "id": "g9-phys-u7-b1",
              "type": "mcq",
              "prompt": "Convert normal body temperature 37°C to Kelvin (using +273):",
              "options": [
                "310 K",
                "236 K",
                "100 K",
                "37 K"
              ],
              "correctIndex": 0,
              "explanation": "37 + 273 = 310 K."
            },
            {
              "id": "g9-phys-u7-b2",
              "type": "mcq",
              "prompt": "Convert 20°C into degrees Fahrenheit:",
              "options": [
                "68°F",
                "52°F",
                "36°F",
                "100°F"
              ],
              "correctIndex": 0,
              "explanation": "(9/5)(20) + 32 = 36 + 32 = 68°F."
            }
          ]
        }
      ]
    }
  ]
};

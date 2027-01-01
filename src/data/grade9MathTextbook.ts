import {Course} from '../types';

export const GRADE_9_MATH_TEXTBOOK: Course = {
  "id": "g9-math",
  "grade": 9,
  "subject": "Mathematics",
  "shortTitle": "Math · G9",
  "code": "MAT-09",
  "accent": "blue",
  "textbookRef": "MoE New Curriculum (Aug 2023) · Grade 9 Mathematics Textbook (pp. 1–363)",
  "description": "Complete 9-unit Grade 9 Mathematics roadmap straight from the Ethiopian student textbook: sets, number systems, equations, inequalities, trigonometry, polygons, congruence & similarity, 2D vectors, and statistics & probability.",
  "textbookVerified": true,
  "units": [
    {
      "id": "g9-math-u1",
      "unitNumber": 1,
      "title": "Further on Sets",
      "subtitle": "Sections 1.1–1.4: Set descriptions, types, operations, De Morgan & counting problems",
      "color": "blue",
      "guideSummary": "A set is a well-defined collection of distinct objects called elements. Unit 1 covers set notation, subsets (2ⁿ), set operations (union, intersection, difference, complement, symmetric difference), De Morgan's laws, and Venn-diagram counting.",
      "guideNotes": [
        {
          "term": "Subsets (1.2)",
          "detail": "A set with n elements has 2ⁿ subsets and 2ⁿ − 1 proper subsets."
        },
        {
          "term": "De Morgan's Laws (1.3)",
          "detail": "(A ∪ B)′ = A′ ∩ B′   and   (A ∩ B)′ = A′ ∪ B′."
        },
        {
          "term": "Symmetric Difference (1.3)",
          "detail": "A Δ B = (A − B) ∪ (B − A) = (A ∪ B) − (A ∩ B)."
        },
        {
          "term": "Cardinality Rule (1.4)",
          "detail": "n(A ∪ B) = n(A) + n(B) − n(A ∩ B)."
        }
      ],
      "lessons": [
        {
          "id": "g9-math-u1-l1",
          "title": "1.1 Sets & Elements",
          "shortLabel": "1.1 Sets",
          "xp": 20,
          "durationMin": 4,
          "kind": "lesson",
          "steps": [
            {
              "id": "g9-math-u1-l1-s1",
              "type": "concept",
              "kicker": "Section 1.1 · Well-Defined Collections",
              "title": "Ways of Describing a Set",
              "body": "A set is a well-defined collection of distinct objects called elements (members). We describe sets using: (1) Verbal description, (2) Listing/roster method A = {2, 4, 6}, or (3) Set-builder notation B = {x | x ∈ ℕ, x < 5}. Use ∈ for 'is an element of' and ∉ for 'is not an element of'.",
              "variant": "definition",
              "tipFromPip": "Repeated elements are only listed once inside braces { }!",
              "textbookPage": "pp. 2–7",
              "workedSteps": [
                "Example: {x | x is a factor of 10} = {1, 2, 5, 10}.",
                "The empty set ∅ = { } has 0 elements."
              ]
            },
            {
              "id": "g9-math-u1-l1-s2",
              "type": "mcq",
              "prompt": "Which set equals {x ∈ ℤ | 0 < x < 3}?",
              "options": [
                "{1, 2}",
                "{0, 1, 2, 3}",
                "{0, 1, 2}",
                "{1, 2, 3}"
              ],
              "correctIndex": 0,
              "explanation": "Strict inequalities exclude 0 and 3, leaving integers 1 and 2."
            }
          ]
        },
        {
          "id": "g9-math-u1-l2",
          "title": "1.2 Types of Sets & Subsets",
          "shortLabel": "1.2 Subsets",
          "xp": 25,
          "durationMin": 5,
          "kind": "lesson",
          "steps": [
            {
              "id": "g9-math-u1-l2-s1",
              "type": "concept",
              "kicker": "Section 1.2 · Finite, Infinite, Equal & Equivalent",
              "title": "Subsets & Proper Subsets (2ⁿ)",
              "body": "Finite sets have countable elements; infinite sets go on forever (e.g., ℕ, ℤ). Equal sets have the exact same elements; equivalent sets simply have the same cardinality n(A) = n(B). A set with n elements has exactly 2ⁿ subsets and 2ⁿ − 1 proper subsets (every subset except the set itself).",
              "variant": "formula",
              "tipFromPip": "Every set is a subset of itself, and ∅ is a subset of every set!",
              "textbookPage": "pp. 8–16",
              "formula": "Subsets = 2ⁿ   |   Proper Subsets = 2ⁿ − 1",
              "formulaLabel": "Counting Subsets",
              "workedSteps": [
                "If A = {a, b, c}, n = 3.",
                "Subsets = 2³ = 8; proper subsets = 2³ − 1 = 7."
              ]
            },
            {
              "id": "g9-math-u1-l2-s2",
              "type": "mcq",
              "prompt": "How many proper subsets does a 4-element set have?",
              "options": [
                "15",
                "16",
                "8",
                "4"
              ],
              "correctIndex": 0,
              "explanation": "2⁴ − 1 = 16 − 1 = 15 proper subsets."
            }
          ]
        },
        {
          "id": "g9-math-u1-l3",
          "title": "1.3 Operations on Sets & De Morgan's Laws",
          "shortLabel": "1.3 Operations",
          "xp": 25,
          "durationMin": 5,
          "kind": "lesson",
          "steps": [
            {
              "id": "g9-math-u1-l3-s1",
              "type": "concept",
              "kicker": "Section 1.3 · Combining Sets",
              "title": "Union, Intersection, Difference & Complement",
              "body": "Union (A ∪ B): elements in A or B or both. Intersection (A ∩ B): elements in BOTH. Difference (A − B): in A but NOT B. Complement (A′): in universal set U but NOT A. Symmetric difference A Δ B = (A − B) ∪ (B − A). De Morgan's laws flip union/intersection under complement: (A ∪ B)′ = A′ ∩ B′ and (A ∩ B)′ = A′ ∪ B′.",
              "variant": "formula",
              "tipFromPip": "De Morgan's trick: break the bar, flip the sign!",
              "textbookPage": "pp. 17–28",
              "formula": "(A ∪ B)′ = A′ ∩ B′   |   (A ∩ B)′ = A′ ∪ B′",
              "formulaLabel": "De Morgan's Laws"
            },
            {
              "id": "g9-math-u1-l3-s2",
              "type": "mcq",
              "prompt": "If A = {1, 2, 3} and B = {3, 4, 5}, what is A Δ B (symmetric difference)?",
              "options": [
                "{1, 2, 4, 5}",
                "{3}",
                "{1, 2, 3, 4, 5}",
                "∅"
              ],
              "correctIndex": 0,
              "explanation": "Elements in A or B but NOT both: {1, 2} ∪ {4, 5} = {1, 2, 4, 5}."
            }
          ]
        },
        {
          "id": "g9-math-u1-l4",
          "title": "1.4 Applications & Counting Problems",
          "shortLabel": "1.4 Counting",
          "xp": 25,
          "durationMin": 5,
          "kind": "lesson",
          "steps": [
            {
              "id": "g9-math-u1-l4-s1",
              "type": "concept",
              "kicker": "Section 1.4 · Venn Diagrams",
              "title": "Inclusion–Exclusion Principle",
              "body": "When solving word problems with Venn diagrams, always subtract the overlap so you never double-count: n(A ∪ B) = n(A) + n(B) − n(A ∩ B). Start filling Venn diagrams from the center intersection outward!",
              "variant": "formula",
              "tipFromPip": "Fill the middle overlap FIRST, then subtract to get 'only' regions!",
              "textbookPage": "pp. 29–34",
              "formula": "n(A ∪ B) = n(A) + n(B) − n(A ∩ B)",
              "formulaLabel": "Two-Set Cardinality Formula",
              "workedSteps": [
                "If n(A)=25, n(B)=18, n(A∩B)=7 → n(A∪B) = 25 + 18 − 7 = 36."
              ]
            },
            {
              "id": "g9-math-u1-l4-s2",
              "type": "mcq",
              "prompt": "In a class, 22 take Math, 18 take Physics, and 6 take both. How many take at least one?",
              "options": [
                "34",
                "40",
                "28",
                "46"
              ],
              "correctIndex": 0,
              "explanation": "22 + 18 − 6 = 34 students."
            }
          ]
        },
        {
          "id": "g9-math-u1-boss",
          "title": "Unit 1 Review Checkpoint",
          "shortLabel": "Unit 1 Review",
          "xp": 40,
          "durationMin": 5,
          "kind": "boss",
          "steps": [
            {
              "id": "g9-math-u1-b1",
              "type": "mcq",
              "prompt": "If n(U) = 50 and n(A) = 19, what is n(A′)?",
              "options": [
                "31",
                "69",
                "19",
                "50"
              ],
              "correctIndex": 0,
              "explanation": "n(A′) = n(U) − n(A) = 50 − 19 = 31."
            },
            {
              "id": "g9-math-u1-b2",
              "type": "true-false",
              "statement": "Two sets with the same number of elements are always equal sets.",
              "correctAnswer": false,
              "explanation": "They are equivalent sets; equal sets must contain the exact same elements."
            }
          ]
        }
      ]
    },
    {
      "id": "g9-math-u2",
      "unitNumber": 2,
      "title": "The Number System",
      "subtitle": "Sections 2.1–2.5: Revision, rational, irrational, real numbers, radicals, exponents & applications",
      "color": "teal",
      "guideSummary": "Unit 2 builds from natural/whole/integer numbers through Euclid's division lemma, prime factorization, GCF/LCM, rational vs irrational numbers, radicals and rationalizing denominators, laws of exponents, scientific notation, and real-number applications.",
      "guideNotes": [
        {
          "term": "GCF × LCM (2.1)",
          "detail": "For any two positive integers a and b: GCF(a, b) × LCM(a, b) = a × b."
        },
        {
          "term": "Rational vs Irrational (2.2–2.3)",
          "detail": "Rational = terminates or repeats (p/q). Irrational = non-terminating, non-repeating (√2, √3, π)."
        },
        {
          "term": "Conjugate Rationalization (2.4)",
          "detail": "Multiply (a + √b) by (a − √b) to get a² − b (eliminating the square root)."
        }
      ],
      "lessons": [
        {
          "id": "g9-math-u2-l1",
          "title": "2.1 Revision on Natural Numbers & Integers",
          "shortLabel": "2.1 GCF/LCM",
          "xp": 20,
          "durationMin": 4,
          "kind": "lesson",
          "steps": [
            {
              "id": "g9-math-u2-l1-s1",
              "type": "concept",
              "kicker": "Section 2.1 · Division & Factors",
              "title": "Euclid's Division Lemma, Primes, GCF & LCM",
              "body": "By Euclid's division lemma, for integers a and b > 0, unique integers q and r exist with a = bq + r (0 ≤ r < b). Every integer > 1 factors uniquely into primes. Use prime factors to compute GCF (lowest shared powers) and LCM (highest powers). Remember: GCF(a,b) × LCM(a,b) = a × b.",
              "variant": "formula",
              "tipFromPip": "Check your GCF and LCM quickly using the product rule!",
              "textbookPage": "pp. 37–44",
              "formula": "GCF(a, b) × LCM(a, b) = a × b",
              "formulaLabel": "GCF–LCM Identity"
            },
            {
              "id": "g9-math-u2-l1-s2",
              "type": "mcq",
              "prompt": "If GCF(12, 18) = 6, what is LCM(12, 18)?",
              "options": [
                "36",
                "72",
                "216",
                "18"
              ],
              "correctIndex": 0,
              "explanation": "LCM = (12 × 18) / 6 = 36."
            }
          ]
        },
        {
          "id": "g9-math-u2-l2",
          "title": "2.2 Rational Numbers",
          "shortLabel": "2.2 Rationals",
          "xp": 20,
          "durationMin": 4,
          "kind": "lesson",
          "steps": [
            {
              "id": "g9-math-u2-l2-s1",
              "type": "concept",
              "kicker": "Section 2.2 · p/q Form",
              "title": "Terminating & Repeating Decimals",
              "body": "A rational number can be written as a/b where a, b ∈ ℤ and b ≠ 0. Its decimal form either terminates (e.g., 3/8 = 0.375) or repeats forever (e.g., 1/3 = 0.333…). A reduced fraction terminates if and only if its denominator has only prime factors 2 and/or 5.",
              "variant": "definition",
              "tipFromPip": "Check denominator primes: only 2s and 5s → terminates!",
              "textbookPage": "pp. 45–50",
              "workedSteps": [
                "0.333… = 3/9 = 1/3.",
                "7/20 has 20 = 2²×5 → terminates (0.35)."
              ]
            },
            {
              "id": "g9-math-u2-l2-s2",
              "type": "mcq",
              "prompt": "Convert the repeating decimal 0.666… into a reduced fraction:",
              "options": [
                "2/3",
                "3/5",
                "6/100",
                "1/6"
              ],
              "correctIndex": 0,
              "explanation": "Let x = 0.666…; 10x − x = 6 ⇒ x = 6/9 = 2/3."
            }
          ]
        },
        {
          "id": "g9-math-u2-l3",
          "title": "2.3 Irrational Numbers",
          "shortLabel": "2.3 Irrationals",
          "xp": 20,
          "durationMin": 4,
          "kind": "lesson",
          "steps": [
            {
              "id": "g9-math-u2-l3-s1",
              "type": "concept",
              "kicker": "Section 2.3 · Non-Repeating Decimals",
              "title": "Identifying Irrational Numbers",
              "body": "Irrational numbers CANNOT be written as a ratio of two integers. Their decimal expansions never terminate and never repeat—classic examples are √2, √3, √5, and π. Together, rational and irrational numbers form the Real Numbers (ℝ).",
              "variant": "definition",
              "tipFromPip": "Any square root of a non-perfect-square integer is irrational!",
              "textbookPage": "pp. 51–60"
            },
            {
              "id": "g9-math-u2-l3-s2",
              "type": "mcq",
              "prompt": "Which of the following numbers is IRRATIONAL?",
              "options": [
                "√7",
                "√16",
                "0.252525…",
                "−5/3"
              ],
              "correctIndex": 0,
              "explanation": "7 is not a perfect square, so √7 is irrational."
            }
          ]
        },
        {
          "id": "g9-math-u2-l4",
          "title": "2.4 Real Numbers, Radicals & Exponents",
          "shortLabel": "2.4 Radicals",
          "xp": 25,
          "durationMin": 5,
          "kind": "lesson",
          "steps": [
            {
              "id": "g9-math-u2-l4-s1",
              "type": "concept",
              "kicker": "Section 2.4 · Simplifying & Rationalizing",
              "title": "Radicals, Conjugates & Laws of Exponents",
              "body": "Simplify radicals by pulling out perfect square factors (√72 = √(36×2) = 6√2). Rationalize denominators by multiplying top and bottom by √b, or by the conjugate (a − √b) for binomial denominators. Laws of exponents: aᵐ·aⁿ = aᵐ⁺ⁿ, aᵐ/aⁿ = aᵐ⁻ⁿ, (aᵐ)ⁿ = aᵐⁿ, a⁰ = 1 (a ≠ 0), and a⁻ⁿ = 1/aⁿ.",
              "variant": "formula",
              "tipFromPip": "Difference of squares (a+√b)(a−√b) = a² − b clears the root!",
              "textbookPage": "pp. 61–94",
              "formula": "aᵐ·aⁿ = aᵐ⁺ⁿ   |   a⁻ⁿ = 1/aⁿ   |   (a+√b)(a−√b) = a² − b",
              "formulaLabel": "Exponent & Conjugate Laws"
            },
            {
              "id": "g9-math-u2-l4-s2",
              "type": "mcq",
              "prompt": "Simplify 6 / √3 by rationalizing the denominator:",
              "options": [
                "2√3",
                "6√3",
                "3√2",
                "√3"
              ],
              "correctIndex": 0,
              "explanation": "(6√3) / 3 = 2√3."
            }
          ]
        },
        {
          "id": "g9-math-u2-l5",
          "title": "2.5 Applications & Bounds",
          "shortLabel": "2.5 Applications",
          "xp": 20,
          "durationMin": 4,
          "kind": "lesson",
          "steps": [
            {
              "id": "g9-math-u2-l5-s1",
              "type": "concept",
              "kicker": "Section 2.5 · Real-World Calculations",
              "title": "Scientific Notation, Rounding & Absolute Value",
              "body": "Real numbers power scientific notation (e.g., 7.3 × 10⁻⁵), absolute value distance |a − b|, rounding/bounds, and compound interest or growth problems.",
              "variant": "definition",
              "tipFromPip": "Absolute value |x| is always distance from zero, so |x| ≥ 0!",
              "textbookPage": "pp. 95–98"
            },
            {
              "id": "g9-math-u2-l5-s2",
              "type": "mcq",
              "prompt": "What is the value of |−9| − |4 − 7|?",
              "options": [
                "6",
                "12",
                "−12",
                "0"
              ],
              "correctIndex": 0,
              "explanation": "|−9| = 9 and |−3| = 3; 9 − 3 = 6."
            }
          ]
        },
        {
          "id": "g9-math-u2-boss",
          "title": "Unit 2 Review Checkpoint",
          "shortLabel": "Unit 2 Review",
          "xp": 40,
          "durationMin": 5,
          "kind": "boss",
          "steps": [
            {
              "id": "g9-math-u2-b1",
              "type": "mcq",
              "prompt": "Simplify √50 − √18:",
              "options": [
                "2√2",
                "8√2",
                "√32",
                "4"
              ],
              "correctIndex": 0,
              "explanation": "5√2 − 3√2 = 2√2."
            },
            {
              "id": "g9-math-u2-b2",
              "type": "true-false",
              "statement": "The sum of a rational number and an irrational number is always irrational.",
              "correctAnswer": true,
              "explanation": "If r + i were rational, then i = (r+i) − r would be rational—a contradiction!"
            }
          ]
        }
      ]
    },
    {
      "id": "g9-math-u3",
      "unitNumber": 3,
      "title": "Solving Equations",
      "subtitle": "Sections 3.1–3.4: Linear systems, absolute value, quadratic equations & word problems",
      "color": "purple",
      "guideSummary": "Unit 3 masters solving linear equations and 2×2 systems (substitution, elimination, graphing), absolute-value equations, quadratic equations (factoring, completing the square, quadratic formula, discriminant, Vieta's formulas), and radical/application equations.",
      "guideNotes": [
        {
          "term": "Quadratic Formula (3.3)",
          "detail": "x = (−b ± √(b² − 4ac)) / (2a). Discriminant Δ = b² − 4ac tells root count."
        },
        {
          "term": "Vieta's Formulas (3.3)",
          "detail": "For ax² + bx + c = 0: sum of roots = −b/a; product of roots = c/a."
        }
      ],
      "lessons": [
        {
          "id": "g9-math-u3-l1",
          "title": "3.1 Linear Equations & 2×2 Systems",
          "shortLabel": "3.1 Systems",
          "xp": 25,
          "durationMin": 5,
          "kind": "lesson",
          "steps": [
            {
              "id": "g9-math-u3-l1-s1",
              "type": "concept",
              "kicker": "Section 3.1 · Simultaneous Equations",
              "title": "Substitution & Elimination Methods",
              "body": "Solve two linear equations in two variables using substitution (isolate one variable) or elimination (add/subtract equations to cancel one variable). A system has 1 unique solution (intersecting lines), no solution (parallel lines), or infinitely many solutions (same line).",
              "variant": "definition",
              "tipFromPip": "Line up x, y, and constants before eliminating!",
              "textbookPage": "pp. 105–118",
              "workedSteps": [
                "x + y = 10 and x − y = 4.",
                "Add both: 2x = 14 ⇒ x = 7, then y = 3."
              ]
            },
            {
              "id": "g9-math-u3-l1-s2",
              "type": "mcq",
              "prompt": "Solve the system: x + y = 12 and x − y = 2.",
              "options": [
                "(7, 5)",
                "(5, 7)",
                "(8, 4)",
                "(6, 6)"
              ],
              "correctIndex": 0,
              "explanation": "Adding gives 2x = 14 ⇒ x = 7, y = 5."
            }
          ]
        },
        {
          "id": "g9-math-u3-l2",
          "title": "3.2 Absolute Value Equations",
          "shortLabel": "3.2 |x| Eqns",
          "xp": 20,
          "durationMin": 4,
          "kind": "lesson",
          "steps": [
            {
              "id": "g9-math-u3-l2-s1",
              "type": "concept",
              "kicker": "Section 3.2 · Two Cases",
              "title": "Solving |ax + b| = c",
              "body": "When c > 0, |ax + b| = c splits into TWO linear equations: ax + b = c OR ax + b = −c. If c = 0, there is one solution. If c < 0, there is NO real solution because absolute value is never negative!",
              "variant": "definition",
              "tipFromPip": "Always check the sign of the right side BEFORE splitting!",
              "textbookPage": "pp. 119–124"
            },
            {
              "id": "g9-math-u3-l2-s2",
              "type": "mcq",
              "prompt": "What is the solution set of |2x − 1| = −5?",
              "options": [
                "∅ (no solution)",
                "{3, −2}",
                "{2}",
                "{−3, 2}"
              ],
              "correctIndex": 0,
              "explanation": "Absolute value cannot equal a negative number."
            }
          ]
        },
        {
          "id": "g9-math-u3-l3",
          "title": "3.3 Quadratic Equations, Discriminant & Vieta",
          "shortLabel": "3.3 Quadratics",
          "xp": 25,
          "durationMin": 6,
          "kind": "lesson",
          "steps": [
            {
              "id": "g9-math-u3-l3-s1",
              "type": "concept",
              "kicker": "Section 3.3 · ax² + bx + c = 0",
              "title": "Formula, Discriminant & Vieta's Sum/Product",
              "body": "Solve quadratics by factoring, completing the square, or the quadratic formula x = (−b ± √(b² − 4ac)) / (2a). The discriminant Δ = b² − 4ac tells root count: Δ > 0 → two distinct real roots; Δ = 0 → one repeated root; Δ < 0 → no real roots. By Vieta, r₁ + r₂ = −b/a and r₁·r₂ = c/a.",
              "variant": "formula",
              "tipFromPip": "Check Δ = b² − 4ac first to predict the number of roots!",
              "textbookPage": "pp. 125–142",
              "formula": "x = (−b ± √(b² − 4ac)) / (2a)   |   Δ = b² − 4ac",
              "formulaLabel": "Quadratic Formula & Discriminant"
            },
            {
              "id": "g9-math-u3-l3-s2",
              "type": "mcq",
              "prompt": "For 2x² − 7x + 6 = 0, what is the sum of the two roots?",
              "options": [
                "7/2",
                "−7/2",
                "3",
                "−3"
              ],
              "correctIndex": 0,
              "explanation": "By Vieta: sum = −b/a = −(−7)/2 = 7/2."
            }
          ]
        },
        {
          "id": "g9-math-u3-l4",
          "title": "3.4 Radical Equations & Applications",
          "shortLabel": "3.4 Applications",
          "xp": 20,
          "durationMin": 4,
          "kind": "lesson",
          "steps": [
            {
              "id": "g9-math-u3-l4-s1",
              "type": "concept",
              "kicker": "Section 3.4 · Word Problems & Extraneous Roots",
              "title": "Always Check Your Solutions!",
              "body": "When solving radical equations like √(x + 3) = x − 3, isolate the radical, square both sides, solve the resulting equation, and ALWAYS plug answers back into the ORIGINAL equation to reject extraneous roots!",
              "variant": "definition",
              "tipFromPip": "Squaring can invent fake roots—always plug back in!",
              "textbookPage": "pp. 143–146"
            },
            {
              "id": "g9-math-u3-l4-s2",
              "type": "mcq",
              "prompt": "Which value solves √(2x + 1) = 3?",
              "options": [
                "4",
                "5",
                "1",
                "8"
              ],
              "correctIndex": 0,
              "explanation": "Square both sides: 2x + 1 = 9 ⇒ 2x = 8 ⇒ x = 4 (check: √9 = 3 ✓)."
            }
          ]
        },
        {
          "id": "g9-math-u3-boss",
          "title": "Unit 3 Review Checkpoint",
          "shortLabel": "Unit 3 Review",
          "xp": 40,
          "durationMin": 5,
          "kind": "boss",
          "steps": [
            {
              "id": "g9-math-u3-b1",
              "type": "mcq",
              "prompt": "How many real roots does x² − 4x + 4 = 0 have?",
              "options": [
                "One repeated real root (Δ = 0)",
                "Two distinct real roots",
                "No real roots",
                "Three real roots"
              ],
              "correctIndex": 0,
              "explanation": "Δ = (−4)² − 4(1)(4) = 0 ⇒ x = 2."
            },
            {
              "id": "g9-math-u3-b2",
              "type": "mcq",
              "prompt": "Solve x² − 5x + 6 = 0:",
              "options": [
                "{2, 3}",
                "{−2, −3}",
                "{1, 6}",
                "{−1, 6}"
              ],
              "correctIndex": 0,
              "explanation": "Factors as (x − 2)(x − 3) = 0."
            }
          ]
        }
      ]
    },
    {
      "id": "g9-math-u4",
      "unitNumber": 4,
      "title": "Solving Inequalities",
      "subtitle": "Sections 4.1–4.4: Linear, half-planes, absolute value, quadratic inequalities & applications",
      "color": "orange",
      "guideSummary": "Unit 4 teaches solving and graphing linear inequalities (flip sign when multiplying/dividing by a negative!), systems of linear inequalities (shaded half-planes), absolute-value inequalities, quadratic inequalities using sign charts, and real-world applications.",
      "guideNotes": [
        {
          "term": "Negative Rule (4.1)",
          "detail": "Multiplying or dividing both sides of an inequality by a negative number FLIPS the inequality symbol."
        },
        {
          "term": "Absolute Value (4.2)",
          "detail": "|x| < c ⇒ −c < x < c (AND).  |x| > c ⇒ x < −c or x > c (OR)."
        },
        {
          "term": "Quadratic Sign Chart (4.3)",
          "detail": "Factor, mark critical zeros on the number line, and test each interval's sign."
        }
      ],
      "lessons": [
        {
          "id": "g9-math-u4-l1",
          "title": "4.1 Linear Inequalities & Systems",
          "shortLabel": "4.1 Linear",
          "xp": 20,
          "durationMin": 4,
          "kind": "lesson",
          "steps": [
            {
              "id": "g9-math-u4-l1-s1",
              "type": "concept",
              "kicker": "Section 4.1 · Flip Rule & Half-Planes",
              "title": "1D & 2D Linear Inequalities",
              "body": "Solve linear inequalities just like equations—EXCEPT when you multiply or divide by a negative number, FLIP the inequality sign (< becomes >). In two variables (e.g., y < 2x + 5), draw a dashed line for < or > (solid for ≤ or ≥) and shade the true half-plane using a test point like (0, 0).",
              "variant": "definition",
              "tipFromPip": "Divide by a negative → FLIP the alligator mouth!",
              "textbookPage": "pp. 151–162"
            },
            {
              "id": "g9-math-u4-l1-s2",
              "type": "mcq",
              "prompt": "Solve −3x + 2 ≥ 11:",
              "options": [
                "x ≤ −3",
                "x ≥ −3",
                "x ≤ 3",
                "x ≥ 3"
              ],
              "correctIndex": 0,
              "explanation": "−3x ≥ 9; dividing by −3 flips ≥ to ≤, giving x ≤ −3."
            }
          ]
        },
        {
          "id": "g9-math-u4-l2",
          "title": "4.2 Absolute Value Inequalities",
          "shortLabel": "4.2 |x| Ineq",
          "xp": 20,
          "durationMin": 4,
          "kind": "lesson",
          "steps": [
            {
              "id": "g9-math-u4-l2-s1",
              "type": "concept",
              "kicker": "Section 4.2 · Distance Bounds",
              "title": "Less-Thand vs Great-OR",
              "body": "For c > 0: |ax + b| < c means 'between' (−c < ax + b < c, AND). |ax + b| > c means 'outside' (ax + b < −c OR ax + b > c). Remember: |x| < −2 has NO solution; |x| > −2 holds for ALL real numbers!",
              "variant": "definition",
              "tipFromPip": "Less thAND (inside); GreatOR (outside)!",
              "textbookPage": "pp. 163–168"
            },
            {
              "id": "g9-math-u4-l2-s2",
              "type": "mcq",
              "prompt": "Which interval solves |x − 2| ≤ 5?",
              "options": [
                "[−3, 7]",
                "(−∞, −3] ∪ [7, ∞)",
                "[−7, 3]",
                "[2, 5]"
              ],
              "correctIndex": 0,
              "explanation": "−5 ≤ x − 2 ≤ 5 ⇒ −3 ≤ x ≤ 7."
            }
          ]
        },
        {
          "id": "g9-math-u4-l3",
          "title": "4.3 Quadratic Inequalities & Sign Charts",
          "shortLabel": "4.3 Quadratic",
          "xp": 25,
          "durationMin": 5,
          "kind": "lesson",
          "steps": [
            {
              "id": "g9-math-u4-l3-s1",
              "type": "concept",
              "kicker": "Section 4.3 · Number-Line Method",
              "title": "Sign Charts for Quadratic Inequalities",
              "body": "Move all terms to one side (ax² + bx + c > 0), factor to find the boundary zeros, plot them on the number line, and test the sign (+ or −) in each interval.",
              "variant": "definition",
              "tipFromPip": "Zeros slice the line into alternating +, −, + zones!",
              "textbookPage": "pp. 169–175"
            },
            {
              "id": "g9-math-u4-l3-s2",
              "type": "mcq",
              "prompt": "Solve x² − 9 < 0:",
              "options": [
                "−3 < x < 3",
                "x < −3 or x > 3",
                "x < 3",
                "x > −3"
              ],
              "correctIndex": 0,
              "explanation": "(x−3)(x+3) < 0 holds between −3 and 3."
            }
          ]
        },
        {
          "id": "g9-math-u4-l4",
          "title": "4.4 Applications of Inequalities",
          "shortLabel": "4.4 Apps",
          "xp": 20,
          "durationMin": 4,
          "kind": "lesson",
          "steps": [
            {
              "id": "g9-math-u4-l4-s1",
              "type": "concept",
              "kicker": "Section 4.4 · Modeling Constraints",
              "title": "Budgets, Ranges & Safe Limits",
              "body": "Real-world inequalities translate phrases like 'at most' (≤), 'at least' (≥), 'more than' (>), and 'less than' (<) into mathematical constraints.",
              "variant": "definition",
              "tipFromPip": "'At least' means ≥; 'at most' means ≤!",
              "textbookPage": "pp. 176–181"
            },
            {
              "id": "g9-math-u4-l4-s2",
              "type": "mcq",
              "prompt": "A student needs 'at least 75%' to earn distinction. Which inequality matches?",
              "options": [
                "s ≥ 75",
                "s ≤ 75",
                "s > 75",
                "s < 75"
              ],
              "correctIndex": 0,
              "explanation": "'At least 75' includes 75 and higher."
            }
          ]
        },
        {
          "id": "g9-math-u4-boss",
          "title": "Unit 4 Review Checkpoint",
          "shortLabel": "Unit 4 Review",
          "xp": 40,
          "durationMin": 5,
          "kind": "boss",
          "steps": [
            {
              "id": "g9-math-u4-b1",
              "type": "mcq",
              "prompt": "For y ≤ 2x − 1, which boundary line should be drawn?",
              "options": [
                "Solid line",
                "Dashed line",
                "Dotted circle",
                "No line"
              ],
              "correctIndex": 0,
              "explanation": "≤ and ≥ include the boundary, so use a solid line."
            },
            {
              "id": "g9-math-u4-b2",
              "type": "true-false",
              "statement": "The inequality |x + 4| > −1 is true for all real numbers x.",
              "correctAnswer": true,
              "explanation": "Since |x + 4| ≥ 0 always, it is always greater than −1."
            }
          ]
        }
      ]
    },
    {
      "id": "g9-math-u5",
      "unitNumber": 5,
      "title": "Introduction to Trigonometry",
      "subtitle": "Sections 5.1–5.3: Right-triangle revision, trig ratios, special angles & applications",
      "color": "green",
      "guideSummary": "Unit 5 reviews Pythagoras and right triangles, defines sine, cosine, and tangent (SOH-CAH-TOA), derives exact values for 30°, 45°, 60° and cofunction identities, and solves real-world angle of elevation/depression problems.",
      "guideNotes": [
        {
          "term": "SOH-CAH-TOA (5.2)",
          "detail": "sin θ = Opp/Hyp, cos θ = Adj/Hyp, tan θ = Opp/Adj."
        },
        {
          "term": "Special Angles (5.2)",
          "detail": "sin 30° = 1/2, sin 45° = √2/2, sin 60° = √3/2; tan 45° = 1."
        },
        {
          "term": "Cofunctions & Identity (5.2)",
          "detail": "sin θ = cos(90° − θ)   and   sin²θ + cos²θ = 1."
        }
      ],
      "lessons": [
        {
          "id": "g9-math-u5-l1",
          "title": "5.1 Revision on Right-Angled Triangles",
          "shortLabel": "5.1 Pythagoras",
          "xp": 20,
          "durationMin": 4,
          "kind": "lesson",
          "steps": [
            {
              "id": "g9-math-u5-l1-s1",
              "type": "concept",
              "kicker": "Section 5.1 · Right Triangles",
              "title": "Pythagorean Theorem & Sides",
              "body": "In a right triangle, the hypotenuse is the longest side opposite the 90° angle. Relative to an acute angle θ, label the Opposite side (across from θ) and Adjacent side (next to θ). By Pythagoras: a² + b² = c².",
              "variant": "formula",
              "tipFromPip": "Label Hypotenuse FIRST, then Opposite & Adjacent relative to θ!",
              "textbookPage": "pp. 186–189",
              "formula": "a² + b² = c²",
              "formulaLabel": "Pythagorean Theorem"
            },
            {
              "id": "g9-math-u5-l1-s2",
              "type": "mcq",
              "prompt": "A right triangle has legs 6 cm and 8 cm. What is its hypotenuse?",
              "options": [
                "10 cm",
                "14 cm",
                "√14 cm",
                "48 cm"
              ],
              "correctIndex": 0,
              "explanation": "√(36 + 64) = √100 = 10 cm."
            }
          ]
        },
        {
          "id": "g9-math-u5-l2",
          "title": "5.2 Trigonometric Ratios & Special Angles",
          "shortLabel": "5.2 SOH-CAH-TOA",
          "xp": 25,
          "durationMin": 5,
          "kind": "lesson",
          "steps": [
            {
              "id": "g9-math-u5-l2-s1",
              "type": "concept",
              "kicker": "Section 5.2 · Sine, Cosine, Tangent",
              "title": "SOH-CAH-TOA & Special Angles",
              "body": "The three primary ratios are sin θ = Opp/Hyp, cos θ = Adj/Hyp, and tan θ = Opp/Adj = sin θ / cos θ. Special values: sin 30° = cos 60° = 1/2; sin 60° = cos 30° = √3/2; sin 45° = cos 45° = √2/2; tan 45° = 1. Cofunctions satisfy sin θ = cos(90° − θ).",
              "variant": "formula",
              "tipFromPip": "Watch the unit circle sine wave animate with θ!",
              "textbookPage": "pp. 190–197",
              "animationId": "trig-wave",
              "formula": "sin θ = O/H   |   cos θ = A/H   |   tan θ = O/A",
              "formulaLabel": "SOH-CAH-TOA"
            },
            {
              "id": "g9-math-u5-l2-s2",
              "type": "mcq",
              "prompt": "What is the exact value of sin 30° + cos 60°?",
              "options": [
                "1",
                "1/2",
                "√3",
                "√2"
              ],
              "correctIndex": 0,
              "explanation": "1/2 + 1/2 = 1."
            }
          ]
        },
        {
          "id": "g9-math-u5-l3",
          "title": "5.3 Heights, Distances & Angles of Elevation",
          "shortLabel": "5.3 Applications",
          "xp": 20,
          "durationMin": 4,
          "kind": "lesson",
          "steps": [
            {
              "id": "g9-math-u5-l3-s1",
              "type": "concept",
              "kicker": "Section 5.3 · Real-World Trig",
              "title": "Elevation & Depression Problems",
              "body": "The angle of elevation looks UP from the horizontal to a high object (like a tower or mountain); the angle of depression looks DOWN from the horizontal. Use tan θ = height / horizontal distance when both legs are involved.",
              "variant": "definition",
              "tipFromPip": "Both angles are measured from a HORIZONTAL line!",
              "textbookPage": "pp. 198–201"
            },
            {
              "id": "g9-math-u5-l3-s2",
              "type": "mcq",
              "prompt": "From 20 m away, the angle of elevation to a flagpole top is 45°. How tall is the pole (above eye level)?",
              "options": [
                "20 m",
                "40 m",
                "10 m",
                "20√2 m"
              ],
              "correctIndex": 0,
              "explanation": "tan 45° = 1 = h / 20 ⇒ h = 20 m."
            }
          ]
        },
        {
          "id": "g9-math-u5-boss",
          "title": "Unit 5 Review Checkpoint",
          "shortLabel": "Unit 5 Review",
          "xp": 40,
          "durationMin": 5,
          "kind": "boss",
          "steps": [
            {
              "id": "g9-math-u5-b1",
              "type": "mcq",
              "prompt": "If sin θ = 3/5 in a right triangle, what is cos θ?",
              "options": [
                "4/5",
                "3/4",
                "5/3",
                "1/5"
              ],
              "correctIndex": 0,
              "explanation": "3–4–5 Pythagorean triple ⇒ Adj = 4, cos θ = 4/5."
            },
            {
              "id": "g9-math-u5-b2",
              "type": "mcq",
              "prompt": "Which equals cos 25°?",
              "options": [
                "sin 65°",
                "sin 25°",
                "tan 65°",
                "cos 65°"
              ],
              "correctIndex": 0,
              "explanation": "Cofunction identity: cos θ = sin(90° − θ) = sin 65°."
            }
          ]
        }
      ]
    },
    {
      "id": "g9-math-u6",
      "unitNumber": 6,
      "title": "Regular Polygons",
      "subtitle": "Sections 6.1–6.4: Sum of interior/exterior angles, symmetry, apothem, perimeter & area",
      "color": "blue",
      "guideSummary": "Unit 6 studies regular polygons (all sides and angles equal): interior/exterior angle sums, measures of each angle, lines of symmetry, circumradius/apothem, perimeter, and area.",
      "guideNotes": [
        {
          "term": "Interior Angles (6.1)",
          "detail": "Sum = (n − 2) × 180°; Each angle of regular n-gon = (n − 2)×180° / n."
        },
        {
          "term": "Exterior Angles (6.1)",
          "detail": "Sum = 360° for EVERY convex polygon; Each exterior = 360° / n."
        },
        {
          "term": "Area of Regular Polygon (6.3)",
          "detail": "Area = ½ × Perimeter × Apothem (A = ½Pa)."
        }
      ],
      "lessons": [
        {
          "id": "g9-math-u6-l1",
          "title": "6.1–6.2 Interior & Exterior Angles of Polygons",
          "shortLabel": "6.1–6.2 Angles",
          "xp": 25,
          "durationMin": 5,
          "kind": "lesson",
          "steps": [
            {
              "id": "g9-math-u6-l1-s1",
              "type": "concept",
              "kicker": "Sections 6.1–6.2 · Angle Theorems",
              "title": "Finding Angle Sums & Each Angle",
              "body": "For any convex n-gon, the sum of interior angles is (n − 2) × 180°, and the sum of exterior angles is ALWAYS 360°. In a REGULAR n-gon, each exterior angle = 360°/n, and each interior angle = 180° − (360°/n).",
              "variant": "formula",
              "tipFromPip": "Shortcut: find exterior = 360°/n first, then subtract from 180°!",
              "textbookPage": "pp. 207–223",
              "formula": "Interior Sum = (n − 2)·180°   |   Exterior = 360° / n",
              "formulaLabel": "Polygon Angle Formulas"
            },
            {
              "id": "g9-math-u6-l1-s2",
              "type": "mcq",
              "prompt": "What is the measure of each interior angle of a regular hexagon (n = 6)?",
              "options": [
                "120°",
                "60°",
                "108°",
                "135°"
              ],
              "correctIndex": 0,
              "explanation": "Exterior = 360°/6 = 60°, so interior = 180° − 60° = 120°."
            }
          ]
        },
        {
          "id": "g9-math-u6-l2",
          "title": "6.3–6.4 Apothem, Perimeter & Area",
          "shortLabel": "6.3–6.4 Area",
          "xp": 20,
          "durationMin": 4,
          "kind": "lesson",
          "steps": [
            {
              "id": "g9-math-u6-l2-s1",
              "type": "concept",
              "kicker": "Sections 6.3–6.4 · Area Formula",
              "title": "Apothem & Regular Polygon Area",
              "body": "The apothem (a) is the perpendicular distance from the center of a regular polygon to the midpoint of a side. Splitting an n-gon into n congruent triangles gives Area = ½ × Perimeter × Apothem = ½ P a.",
              "variant": "formula",
              "tipFromPip": "Think of n identical pizza slices: each has area ½ × side × apothem!",
              "textbookPage": "pp. 224–232",
              "formula": "A = ½ · P · a   (where P = n · s)",
              "formulaLabel": "Area of a Regular Polygon"
            },
            {
              "id": "g9-math-u6-l2-s2",
              "type": "mcq",
              "prompt": "A regular pentagon has side 8 cm and apothem 5.5 cm. What is its area?",
              "options": [
                "110 cm²",
                "44 cm²",
                "220 cm²",
                "40 cm²"
              ],
              "correctIndex": 0,
              "explanation": "P = 5×8 = 40 cm; A = ½ × 40 × 5.5 = 110 cm²."
            }
          ]
        },
        {
          "id": "g9-math-u6-boss",
          "title": "Unit 6 Review Checkpoint",
          "shortLabel": "Unit 6 Review",
          "xp": 40,
          "durationMin": 5,
          "kind": "boss",
          "steps": [
            {
              "id": "g9-math-u6-b1",
              "type": "mcq",
              "prompt": "If each exterior angle of a regular polygon is 40°, how many sides does it have?",
              "options": [
                "9 sides (nonagon)",
                "8 sides (octagon)",
                "10 sides (decagon)",
                "6 sides"
              ],
              "correctIndex": 0,
              "explanation": "n = 360° / 40° = 9."
            },
            {
              "id": "g9-math-u6-b2",
              "type": "mcq",
              "prompt": "What is the sum of interior angles of an octagon (n = 8)?",
              "options": [
                "1,080°",
                "720°",
                "900°",
                "1,440°"
              ],
              "correctIndex": 0,
              "explanation": "(8 − 2) × 180° = 6 × 180° = 1,080°."
            }
          ]
        }
      ]
    },
    {
      "id": "g9-math-u7",
      "unitNumber": 7,
      "title": "Congruency and Similarity",
      "subtitle": "Sections 7.1–7.7: Congruence, similar figures, theorems, perimeter/area ratios & apps",
      "color": "teal",
      "guideSummary": "Unit 7 compares congruent figures (same shape & size) and similar figures (same shape, proportional sides), proves triangle similarity (AA, SSS, SAS), and applies perimeter ratio (k) and area ratio (k²).",
      "guideNotes": [
        {
          "term": "Similarity Ratio (7.3–7.5)",
          "detail": "If side/scale factor is k: Perimeter ratio = k, Area ratio = k²."
        },
        {
          "term": "Triangle Similarity Theorems (7.3)",
          "detail": "AA (two equal angles), SSS (all 3 sides proportional), SAS (2 sides proportional + included angle equal)."
        }
      ],
      "lessons": [
        {
          "id": "g9-math-u7-l1",
          "title": "7.1–7.2 Congruence & Definition of Similar Figures",
          "shortLabel": "7.1–7.2 Similar",
          "xp": 20,
          "durationMin": 4,
          "kind": "lesson",
          "steps": [
            {
              "id": "g9-math-u7-l1-s1",
              "type": "concept",
              "kicker": "Sections 7.1–7.2 · Same Shape vs Same Size",
              "title": "Congruent vs Similar Plane Figures",
              "body": "Congruent figures (≅) have identical shape AND identical size (all corresponding angles and sides equal). Similar figures (∼) have identical shape—corresponding angles are equal, and corresponding sides share the same constant scale ratio k.",
              "variant": "definition",
              "tipFromPip": "Congruent = twins (k = 1); Similar = zoomed photo (any k > 0)!",
              "textbookPage": "pp. 239–248"
            },
            {
              "id": "g9-math-u7-l1-s2",
              "type": "true-false",
              "statement": "All congruent figures are automatically similar with scale factor k = 1.",
              "correctAnswer": true,
              "explanation": "Equal sides give a constant ratio of 1."
            }
          ]
        },
        {
          "id": "g9-math-u7-l2",
          "title": "7.3 Theorems on Similar Triangles",
          "shortLabel": "7.3 Theorems",
          "xp": 20,
          "durationMin": 4,
          "kind": "lesson",
          "steps": [
            {
              "id": "g9-math-u7-l2-s1",
              "type": "concept",
              "kicker": "Section 7.3 · Proving Similarity",
              "title": "AA, SSS & SAS Similarity Tests",
              "body": "You don't need all 6 parts to prove two triangles similar. Use: (1) AA (two pairs of equal angles), (2) SSS (all three pairs of corresponding sides in the same ratio), or (3) SAS (two side ratios equal AND the included angle between them equal).",
              "variant": "definition",
              "tipFromPip": "Careful: in SAS the equal angle MUST sit BETWEEN the two sides!",
              "textbookPage": "pp. 249–258"
            },
            {
              "id": "g9-math-u7-l2-s2",
              "type": "mcq",
              "prompt": "Which criterion is sufficient to prove two triangles similar using ONLY angles?",
              "options": [
                "AA (two equal corresponding angles)",
                "One equal side only",
                "One equal angle only",
                "Equal perimeter"
              ],
              "correctIndex": 0,
              "explanation": "Since angles sum to 180°, two equal angles guarantee the third is equal too."
            }
          ]
        },
        {
          "id": "g9-math-u7-l3",
          "title": "7.4–7.5 Ratio of Perimeters & Areas",
          "shortLabel": "7.4–7.5 k vs k²",
          "xp": 25,
          "durationMin": 5,
          "kind": "lesson",
          "steps": [
            {
              "id": "g9-math-u7-l3-s1",
              "type": "concept",
              "kicker": "Sections 7.4–7.5 · Scaling Laws",
              "title": "Perimeter Scales by k; Area Scales by k²",
              "body": "If two similar polygons have corresponding side ratio k = s₁/s₂, then their PERIMETER ratio equals k (P₁/P₂ = k), while their AREA ratio equals k² (A₁/A₂ = k²).",
              "variant": "formula",
              "tipFromPip": "Double the sides → Perimeter ×2, Area ×4!",
              "textbookPage": "pp. 259–264",
              "formula": "P₁ / P₂ = k   |   A₁ / A₂ = k²",
              "formulaLabel": "Similarity Perimeter & Area Ratios"
            },
            {
              "id": "g9-math-u7-l3-s2",
              "type": "mcq",
              "prompt": "Two similar triangles have side ratio 2:5. What is the ratio of their areas?",
              "options": [
                "4 : 25",
                "2 : 5",
                "8 : 125",
                "4 : 10"
              ],
              "correctIndex": 0,
              "explanation": "Area ratio = k² = 2² : 5² = 4 : 25."
            }
          ]
        },
        {
          "id": "g9-math-u7-l4",
          "title": "7.6–7.7 Construction & Applications of Similarity",
          "shortLabel": "7.6–7.7 Apps",
          "xp": 20,
          "durationMin": 4,
          "kind": "lesson",
          "steps": [
            {
              "id": "g9-math-u7-l4-s1",
              "type": "concept",
              "kicker": "Sections 7.6–7.7 · Indirect Measurement",
              "title": "Shadows, Maps & Scale Models",
              "body": "Similarity lets you measure tall trees or buildings indirectly using shadows (at the same time of day, sun rays form similar right triangles!), construct scaled polygons, and read map scale ratios.",
              "variant": "definition",
              "tipFromPip": "Object height / object shadow = Stick height / stick shadow!",
              "textbookPage": "pp. 265–272"
            },
            {
              "id": "g9-math-u7-l4-s2",
              "type": "mcq",
              "prompt": "A 1.5 m stick casts a 2 m shadow. At the same time, a tower casts a 16 m shadow. How tall is the tower?",
              "options": [
                "12 m",
                "24 m",
                "8 m",
                "21.3 m"
              ],
              "correctIndex": 0,
              "explanation": "h / 16 = 1.5 / 2 ⇒ h = 12 m."
            }
          ]
        },
        {
          "id": "g9-math-u7-boss",
          "title": "Unit 7 Review Checkpoint",
          "shortLabel": "Unit 7 Review",
          "xp": 40,
          "durationMin": 5,
          "kind": "boss",
          "steps": [
            {
              "id": "g9-math-u7-b1",
              "type": "mcq",
              "prompt": "Two similar polygons have areas 16 cm² and 36 cm². What is the ratio of their perimeters?",
              "options": [
                "2 : 3",
                "4 : 9",
                "16 : 36",
                "8 : 18"
              ],
              "correctIndex": 0,
              "explanation": "k² = 16/36 = 4/9 ⇒ k = √(4/9) = 2/3."
            },
            {
              "id": "g9-math-u7-b2",
              "type": "true-false",
              "statement": "All squares are similar to one another.",
              "correctAnswer": true,
              "explanation": "All angles are 90° and all four sides scale identically."
            }
          ]
        }
      ]
    },
    {
      "id": "g9-math-u8",
      "unitNumber": 8,
      "title": "Vectors in Two Dimensions",
      "subtitle": "Sections 8.1–8.5: Vector basics, representation, operations, position vectors & applications",
      "color": "purple",
      "guideSummary": "Unit 8 develops 2D vectors: scalars vs vectors, directed line segments, magnitude & direction, component addition/subtraction, scalar multiplication, position vectors from the origin, and real-world motion/force applications.",
      "guideNotes": [
        {
          "term": "Magnitude (8.2)",
          "detail": "For v = (x, y), |v| = √(x² + y²)."
        },
        {
          "term": "Operations (8.3)",
          "detail": "(x₁, y₁) + (x₂, y₂) = (x₁+x₂, y₁+y₂); k(x, y) = (kx, ky)."
        },
        {
          "term": "Position Vector (8.4)",
          "detail": "Vector from A(x₁, y₁) to B(x₂, y₂) is AB = (x₂ − x₁, y₂ − y₁)."
        }
      ],
      "lessons": [
        {
          "id": "g9-math-u8-l1",
          "title": "8.1–8.2 Vector Representation & Magnitude",
          "shortLabel": "8.1–8.2 Basics",
          "xp": 20,
          "durationMin": 4,
          "kind": "lesson",
          "steps": [
            {
              "id": "g9-math-u8-l1-s1",
              "type": "concept",
              "kicker": "Sections 8.1–8.2 · Arrows & Components",
              "title": "Magnitude of a 2D Vector",
              "body": "A vector has both magnitude (length) and direction, drawn as a directed arrow or written in components v = (x, y). Its magnitude is computed by Pythagoras: |v| = √(x² + y²).",
              "variant": "formula",
              "tipFromPip": "Play with the interactive vector addition visualizer!",
              "textbookPage": "pp. 280–287",
              "animationId": "vector-addition",
              "formula": "|v| = √(x² + y²)",
              "formulaLabel": "Magnitude of v = (x, y)"
            },
            {
              "id": "g9-math-u8-l1-s2",
              "type": "mcq",
              "prompt": "What is the magnitude of vector v = (3, −4)?",
              "options": [
                "5",
                "−1",
                "7",
                "√7"
              ],
              "correctIndex": 0,
              "explanation": "√(3² + (−4)²) = √(9 + 16) = 5."
            }
          ]
        },
        {
          "id": "g9-math-u8-l2",
          "title": "8.3 Vector Operations",
          "shortLabel": "8.3 Operations",
          "xp": 25,
          "durationMin": 5,
          "kind": "lesson",
          "steps": [
            {
              "id": "g9-math-u8-l2-s1",
              "type": "concept",
              "kicker": "Section 8.3 · Add, Subtract & Scale",
              "title": "Component-Wise Operations",
              "body": "Add or subtract vectors component by component: u + v = (x₁+x₂, y₁+y₂). Geometrically use the head-to-tail triangle rule or parallelogram rule. Multiply by a scalar k: k(x, y) = (kx, ky) — negative k reverses direction!",
              "variant": "definition",
              "tipFromPip": "x adds to x, y adds to y—keep components strictly separate!",
              "textbookPage": "pp. 288–298",
              "animationId": "vector-addition"
            },
            {
              "id": "g9-math-u8-l2-s2",
              "type": "mcq",
              "prompt": "If u = (2, −1) and v = (−3, 5), what is 2u + v?",
              "options": [
                "(1, 3)",
                "(−1, 4)",
                "(7, 3)",
                "(1, 7)"
              ],
              "correctIndex": 0,
              "explanation": "2u = (4, −2); (4−3, −2+5) = (1, 3)."
            }
          ]
        },
        {
          "id": "g9-math-u8-l3",
          "title": "8.4 Position Vector",
          "shortLabel": "8.4 Position",
          "xp": 20,
          "durationMin": 4,
          "kind": "lesson",
          "steps": [
            {
              "id": "g9-math-u8-l3-s1",
              "type": "concept",
              "kicker": "Section 8.4 · From A to B",
              "title": "Displacement & Position Vectors",
              "body": "The position vector of point P(x, y) starts at the origin O(0, 0). The vector directed from A(x₁, y₁) to B(x₂, y₂) is found by Terminal minus Initial: AB = (x₂ − x₁, y₂ − y₁).",
              "variant": "formula",
              "tipFromPip": "Always remember: HEAD minus TAIL (B − A)!",
              "textbookPage": "pp. 299–302",
              "formula": "AB = B − A = (x₂ − x₁, y₂ − y₁)",
              "formulaLabel": "Vector Between Two Points"
            },
            {
              "id": "g9-math-u8-l3-s2",
              "type": "mcq",
              "prompt": "Find vector AB given A(1, 4) and B(5, −2):",
              "options": [
                "(4, −6)",
                "(−4, 6)",
                "(6, 2)",
                "(4, 6)"
              ],
              "correctIndex": 0,
              "explanation": "(5−1, −2−4) = (4, −6)."
            }
          ]
        },
        {
          "id": "g9-math-u8-l4",
          "title": "8.5 Applications of Vectors in 2D",
          "shortLabel": "8.5 Apps",
          "xp": 20,
          "durationMin": 4,
          "kind": "lesson",
          "steps": [
            {
              "id": "g9-math-u8-l4-s1",
              "type": "concept",
              "kicker": "Section 8.5 · Displacement, Velocity & Forces",
              "title": "Resultant Vectors in Real Life",
              "body": "Vectors combine real pushes and velocities: a boat crossing a river adds its own velocity to the current's velocity; multiple forces acting on an object combine into the resultant net force R = F₁ + F₂.",
              "variant": "definition",
              "tipFromPip": "Head-to-tail gives the single combined resultant!",
              "textbookPage": "pp. 303–306",
              "animationId": "vector-addition"
            },
            {
              "id": "g9-math-u8-l4-s2",
              "type": "mcq",
              "prompt": "A plane flies 80 km East and then 60 km North. What is the magnitude of its resultant displacement?",
              "options": [
                "100 km",
                "140 km",
                "20 km",
                "70 km"
              ],
              "correctIndex": 0,
              "explanation": "√(80² + 60²) = √10,000 = 100 km."
            }
          ]
        },
        {
          "id": "g9-math-u8-boss",
          "title": "Unit 8 Review Checkpoint",
          "shortLabel": "Unit 8 Review",
          "xp": 40,
          "durationMin": 5,
          "kind": "boss",
          "steps": [
            {
              "id": "g9-math-u8-b1",
              "type": "mcq",
              "prompt": "Multiplying a nonzero vector v by −1:",
              "options": [
                "Keeps the same magnitude and reverses its direction",
                "Turns it into the zero vector",
                "Doubles its length",
                "Rotates it by 90°"
              ],
              "correctIndex": 0,
              "explanation": "Negative scalar flips direction 180° while |−1| = 1 preserves length."
            },
            {
              "id": "g9-math-u8-b2",
              "type": "mcq",
              "prompt": "If v = (5, 12), what is |v|?",
              "options": [
                "13",
                "17",
                "7",
                "12"
              ],
              "correctIndex": 0,
              "explanation": "5–12–13 triple: √(25 + 144) = 13."
            }
          ]
        }
      ]
    },
    {
      "id": "g9-math-u9",
      "unitNumber": 9,
      "title": "Statistics and Probability",
      "subtitle": "Sections 9.1–9.5: Data collection, histograms, mean/median/mode, spread & probability",
      "color": "orange",
      "guideSummary": "Unit 9 covers collecting/organizing data in frequency tables & histograms, measures of central tendency (mean, median, mode), measures of dispersion (range, variance, standard deviation), and experimental/theoretical probability.",
      "guideNotes": [
        {
          "term": "Central Tendency (9.2)",
          "detail": "Mean = Σx / n; Median = middle ordered value; Mode = most frequent value."
        },
        {
          "term": "Dispersion (9.3)",
          "detail": "Range = max − min. Standard deviation measures typical distance from the mean."
        },
        {
          "term": "Probability (9.4–9.5)",
          "detail": "P(E) = favorable / total outcomes; always 0 ≤ P(E) ≤ 1; P(not E) = 1 − P(E)."
        }
      ],
      "lessons": [
        {
          "id": "g9-math-u9-l1",
          "title": "9.1 Data, Frequency Tables & Histograms",
          "shortLabel": "9.1 Histograms",
          "xp": 20,
          "durationMin": 4,
          "kind": "lesson",
          "steps": [
            {
              "id": "g9-math-u9-l1-s1",
              "type": "concept",
              "kicker": "Section 9.1 · Organizing Data",
              "title": "Frequency Distributions & Graphs",
              "body": "Statistics organizes raw data into frequency tables and visual graphs (bar charts, pie charts, line graphs, and histograms). Histograms display grouped continuous intervals with touching bars whose heights show frequency.",
              "variant": "definition",
              "tipFromPip": "Touching bars = histogram (grouped data)!",
              "textbookPage": "pp. 312–324"
            },
            {
              "id": "g9-math-u9-l1-s2",
              "type": "true-false",
              "statement": "In a histogram for continuous class intervals, adjacent bars touch with no gaps.",
              "correctAnswer": true,
              "explanation": "Touching bars reflect continuous class boundaries."
            }
          ]
        },
        {
          "id": "g9-math-u9-l2",
          "title": "9.2 Mean, Median & Mode",
          "shortLabel": "9.2 Averages",
          "xp": 25,
          "durationMin": 5,
          "kind": "lesson",
          "steps": [
            {
              "id": "g9-math-u9-l2-s1",
              "type": "concept",
              "kicker": "Section 9.2 · Central Tendency",
              "title": "Three Measures of Center",
              "body": "Mean = sum of all values ÷ count (x̄ = Σx / n). Median = middle value after SORTING in order (average of middle two if n is even). Mode = most frequent value (a dataset can have one mode, multiple modes, or none).",
              "variant": "formula",
              "tipFromPip": "ALWAYS sort data before finding the median!",
              "textbookPage": "pp. 325–334",
              "formula": "x̄ = Σx / n",
              "formulaLabel": "Arithmetic Mean"
            },
            {
              "id": "g9-math-u9-l2-s2",
              "type": "mcq",
              "prompt": "Find the median of {12, 4, 9, 4, 15}:",
              "options": [
                "9",
                "4",
                "8.8",
                "12"
              ],
              "correctIndex": 0,
              "explanation": "Sort first: 4, 4, 9, 12, 15 → middle value is 9."
            }
          ]
        },
        {
          "id": "g9-math-u9-l3",
          "title": "9.3 Range, Variance & Standard Deviation",
          "shortLabel": "9.3 Spread",
          "xp": 20,
          "durationMin": 4,
          "kind": "lesson",
          "steps": [
            {
              "id": "g9-math-u9-l3-s1",
              "type": "concept",
              "kicker": "Section 9.3 · Measures of Dispersion",
              "title": "How Spread Out Is Data?",
              "body": "Two classes can have the same mean but very different spreads. Range = Max − Min. Variance averages the squared deviations from the mean, and standard deviation is its square root—smaller SD means more consistent data!",
              "variant": "definition",
              "tipFromPip": "Consistent scores = small standard deviation!",
              "textbookPage": "pp. 335–345"
            },
            {
              "id": "g9-math-u9-l3-s2",
              "type": "mcq",
              "prompt": "What is the range of {18, 7, 25, 11, 14}?",
              "options": [
                "18",
                "14",
                "25",
                "7"
              ],
              "correctIndex": 0,
              "explanation": "Range = max − min = 25 − 7 = 18."
            }
          ]
        },
        {
          "id": "g9-math-u9-l4",
          "title": "9.4–9.5 Theoretical & Experimental Probability",
          "shortLabel": "9.4–9.5 Prob",
          "xp": 25,
          "durationMin": 5,
          "kind": "lesson",
          "steps": [
            {
              "id": "g9-math-u9-l4-s1",
              "type": "concept",
              "kicker": "Sections 9.4–9.5 · Chance",
              "title": "Probability Formula & Rules",
              "body": "Theoretical probability is P(E) = (number of favorable outcomes) ÷ (total equally likely outcomes). Every probability sits between 0 (impossible) and 1 (certain). The complement rule says P(not E) = 1 − P(E). Experimental probability uses observed trial results: successes ÷ total trials.",
              "variant": "formula",
              "tipFromPip": "P(E) is NEVER negative and NEVER greater than 1!",
              "textbookPage": "pp. 346–357",
              "formula": "0 ≤ P(E) ≤ 1   |   P(not E) = 1 − P(E)",
              "formulaLabel": "Probability Bounds & Complement"
            },
            {
              "id": "g9-math-u9-l4-s2",
              "type": "mcq",
              "prompt": "A fair die is rolled. What is the probability of rolling a number greater than 4?",
              "options": [
                "1/3",
                "1/2",
                "1/6",
                "2/3"
              ],
              "correctIndex": 0,
              "explanation": "Favorable outcomes: {5, 6} → 2/6 = 1/3."
            }
          ]
        },
        {
          "id": "g9-math-u9-boss",
          "title": "Unit 9 Review Checkpoint",
          "shortLabel": "Unit 9 Review",
          "xp": 40,
          "durationMin": 5,
          "kind": "boss",
          "steps": [
            {
              "id": "g9-math-u9-b1",
              "type": "mcq",
              "prompt": "If the probability of rain tomorrow is 0.35, what is the probability it does NOT rain?",
              "options": [
                "0.65",
                "0.35",
                "1.35",
                "0.75"
              ],
              "correctIndex": 0,
              "explanation": "1 − 0.35 = 0.65."
            },
            {
              "id": "g9-math-u9-b2",
              "type": "mcq",
              "prompt": "The mean of five numbers is 12. What is their sum?",
              "options": [
                "60",
                "17",
                "2.4",
                "12"
              ],
              "correctIndex": 0,
              "explanation": "Σx = mean × n = 12 × 5 = 60."
            }
          ]
        }
      ]
    }
  ]
};

/* YouTube video and playlist submissions for StudyHub courses
   Source: assets/youtube links/YOUTUBE videos submissions for StudyHub App 1.docx
   Merged with course_video_links.md (deduplicated, preserving existing metadata) */
(function () {
  window.SH_COURSE_ALIASES = {
  "MTS 101": "MTH 101",
  "MTS 102": "MTH 102",
  "MTS 104": "MTH 104",
  "MTS 315": "MTH 315"
};

  window.SH_COURSE_META = {
  "MTH": {
    "name": "Mathematics",
    "school": "School of Physical Sciences",
    "color": "#C2410C"
  },
  "CHE": {
    "name": "Chemistry",
    "school": "School of Physical Sciences",
    "color": "#7A2E4D"
  },
  "PHY": {
    "name": "Physics",
    "school": "School of Physical Sciences",
    "color": "#1F3F7A"
  },
  "BIO": {
    "name": "Biology",
    "school": "School of Life Sciences",
    "color": "#2F5D50"
  },
  "ANA": {
    "name": "Anatomy",
    "school": "School of Basic Medical Sciences",
    "color": "#8B3A3A"
  },
  "MEE": {
    "name": "Mechanical Engineering",
    "school": "School of Engineering and Engineering Technology",
    "color": "#3F4E66"
  },
  "CHM": {
    "name": "Chemistry",
    "school": "School of Physical Sciences",
    "color": "#7A2E4D"
  },
  "BCH": {
    "name": "Biochemistry",
    "school": "School of Life Sciences",
    "color": "#2F5D50"
  }
};

  window.SH_COURSE_THUMB = function (code) {
    var map = window.SH_COURSE_VIDEOS || {}, aliases = window.SH_COURSE_ALIASES || {};
    var c = map[code] || map[aliases[code]];
    if (!c) return '';
    if (c.thumbnail) return c.thumbnail;
    var topics = c.topics || [];
    for (var i = 0; i < topics.length; i++) {
      var subs = topics[i].subs || [];
      for (var j = 0; j < subs.length; j++) {
        var vids = subs[j].videos || [];
        for (var k = 0; k < vids.length; k++) {
          var m = String(vids[k]).match(/(?:youtu\.be\/|[?&]v=|embed\/|shorts\/)([\w-]{11})/);
          if (m) return 'https://i.ytimg.com/vi/' + m[1] + '/hqdefault.jpg';
        }
      }
    }
    return '';
  };

  window.SH_COURSE_VIDEOS = {
  "MTH 101": {
    "title": "Elementary Mathematics I",
    "thumbnail": "https://i.ytimg.com/vi/1EGFSefe5II/hqdefault.jpg",
    "about": "Foundational calculus covering functions and their graphs, limits, continuity, differentiation from first principles, and rules of differentiation.",
    "learn": [
      "Analyze functions and sketch their graphs",
      "Evaluate limits of functions and determine continuity",
      "Compute derivatives from first principles",
      "Apply standard rules of differentiation",
      "Perform set operations and represent relationships with Venn diagrams",
      "Classify real numbers and prove statements using mathematical induction",
      "Solve quadratic equations, sequences, series, and trigonometric identities",
      "Expand expressions using the binomial theorem"
    ],
    "topics": [
      {
        "title": "Functions and limits",
        "subs": [
          {
            "id": "1.1",
            "title": "Functions and their graphs",
            "mins": 30,
            "videos": [
              "https://www.youtube.com/watch?v=1EGFSefe5II"
            ],
            "notes": [
              "Watch the embedded lecture video above and take notes on the key concepts for Functions and their graphs."
            ],
            "key": [
              "Core principles and worked examples for Functions and their graphs"
            ]
          },
          {
            "id": "1.2",
            "title": "Limits of a function",
            "mins": 20,
            "videos": [
              "https://www.youtube.com/watch?v=YNstP0ESndU"
            ],
            "notes": [
              "Watch the embedded lecture video above and take notes on the key concepts for Limits of a function."
            ],
            "key": [
              "Core principles and worked examples for Limits of a function"
            ]
          },
          {
            "id": "1.3",
            "title": "Continuity",
            "mins": 30,
            "videos": [
              "https://www.youtube.com/watch?v=OEE5-M4aY4k"
            ],
            "notes": [
              "Watch the embedded lecture video above and take notes on the key concepts for Continuity."
            ],
            "key": [
              "Core principles and worked examples for Continuity"
            ]
          }
        ]
      },
      {
        "title": "Differentiation",
        "subs": [
          {
            "id": "2.1",
            "title": "The derivative from first principles",
            "mins": 15,
            "videos": [
              "https://www.youtube.com/watch?v=2IIfjY7Sjns"
            ],
            "notes": [
              "Watch the embedded lecture video above and take notes on the key concepts for The derivative from first principles."
            ],
            "key": [
              "Core principles and worked examples for The derivative from first principles"
            ]
          },
          {
            "id": "2.2",
            "title": "Rules of differentiation",
            "mins": 15,
            "videos": [
              "https://www.youtube.com/watch?v=AdLAkD-r9Rs"
            ],
            "notes": [
              "Watch the embedded lecture video above and take notes on the key concepts for Rules of differentiation."
            ],
            "key": [
              "Core principles and worked examples for Rules of differentiation"
            ]
          }
        ]
      },
      {
        "title": "Set Theory & Real Numbers",
        "subs": [
          {
            "id": "1.1",
            "title": "Set Theory: Subsets, Union, Intersections, Complement",
            "mins": 25,
            "videos": [
              "https://youtu.be/N4ryThY-LHE?si=zAnBdyivKDGQcquK",
              "https://youtu.be/8zChLbQKtVI?si=OJ0DDL9GMTnSk_Gk"
            ],
            "notes": [
              "Watch the embedded lecture videos above and take notes on the key concepts for Set Theory: Subsets, Union, Intersections, Complement."
            ],
            "key": [
              "Core principles and worked examples for Set Theory: Subsets, Union, Intersections, Complement"
            ]
          },
          {
            "id": "1.2",
            "title": "Set Theory: Venn diagrams",
            "mins": 18,
            "videos": [
              "https://youtu.be/nO-plIYeA_0?si=z3SYrrO64GL8s-oI"
            ],
            "notes": [
              "Watch the embedded lecture video above and take notes on the key concepts for Set Theory: Venn diagrams."
            ],
            "key": [
              "Core principles and worked examples for Set Theory: Venn diagrams"
            ]
          },
          {
            "id": "1.3",
            "title": "Real numbers: Integers, Rational and Irrational Numbers",
            "mins": 20,
            "videos": [
              "https://youtu.be/vbPUS-0Wbv4?si=Fh_a40XFcJwq-ktI"
            ],
            "notes": [
              "Watch the embedded lecture video above and take notes on the key concepts for Real numbers: Integers, Rational and Irrational Numbers."
            ],
            "key": [
              "Core principles and worked examples for Real numbers: Integers, Rational and Irrational Numbers"
            ]
          }
        ]
      },
      {
        "title": "Induction, Sequences & Polynomials",
        "subs": [
          {
            "id": "2.1",
            "title": "Mathematical Induction",
            "mins": 28,
            "videos": [
              "https://youtu.be/uJdyDzUOUME?si=0qDLncgZJ4BQU4Yc",
              "https://youtu.be/sTc1oFUuXSs?si=ihShxAH6E_MLnXsE"
            ],
            "notes": [
              "Watch the embedded lecture videos above and take notes on the key concepts for Mathematical Induction."
            ],
            "key": [
              "Core principles and worked examples for Mathematical Induction"
            ]
          },
          {
            "id": "2.2",
            "title": "Sequences and Series for Real Numbers",
            "mins": 22,
            "videos": [
              "https://youtu.be/YXO95GzfTkc?si=6hS9r4_dmY26zljC"
            ],
            "notes": [
              "Watch the embedded lecture video above and take notes on the key concepts for Sequences and Series for Real Numbers."
            ],
            "key": [
              "Core principles and worked examples for Sequences and Series for Real Numbers"
            ]
          },
          {
            "id": "2.3",
            "title": "Polynomials: Quadratic Equations",
            "mins": 20,
            "videos": [
              "https://youtu.be/5fOavu0X1Z0?si=78B4HPMsaP2d33pU"
            ],
            "notes": [
              "Watch the embedded lecture video above and take notes on the key concepts for Polynomials: Quadratic Equations."
            ],
            "key": [
              "Core principles and worked examples for Polynomials: Quadratic Equations"
            ]
          }
        ]
      },
      {
        "title": "Trigonometry & Binomial Theorem",
        "subs": [
          {
            "id": "3.1",
            "title": "Trigonometry: Circular Measure & Functions of Angles of any Magnitude",
            "mins": 24,
            "videos": [
              "https://youtu.be/v4eUxyMip0c?si=jKreH2U-3obUVB89"
            ],
            "notes": [
              "Watch the embedded lecture video above and take notes on the key concepts for Trigonometry: Circular Measure & Functions of Angles of any Magnitude."
            ],
            "key": [
              "Core principles and worked examples for Trigonometry: Circular Measure & Functions of Angles of any Magnitude"
            ]
          },
          {
            "id": "3.2",
            "title": "Trigonometry: Addition and Factor Formulae",
            "mins": 22,
            "videos": [
              "https://youtu.be/-rNLoegrnRQ?si=jH5uXb5tPplxIzJi"
            ],
            "notes": [
              "Watch the embedded lecture video above and take notes on the key concepts for Trigonometry: Addition and Factor Formulae."
            ],
            "key": [
              "Core principles and worked examples for Trigonometry: Addition and Factor Formulae"
            ]
          },
          {
            "id": "3.3",
            "title": "Binomial Theorem",
            "mins": 30,
            "videos": [
              "https://youtu.be/PEdVibZhj8Y?si=XSx08PfQilTPU59o",
              "https://youtu.be/j2KlcrbEwfs?si=j6gS2gPvhDhPIb4i",
              "https://youtu.be/dG7fUZMEmaM?si=ck-OSHpr_7rSaIiS"
            ],
            "notes": [
              "Watch the embedded lecture videos above and take notes on the key concepts for Binomial Theorem."
            ],
            "key": [
              "Core principles and worked examples for Binomial Theorem"
            ]
          }
        ]
      },
      {
        "title": "Additional Topics",
        "subs": [
          {
            "id": "3.1",
            "title": "Set Theory: Subsets, Union, Intersections, Complement",
            "mins": 20,
            "videos": [
              "https://www.youtube.com/watch?v=N4ryThY-LHE",
              "https://www.youtube.com/watch?v=8zChLbQKtVI"
            ],
            "notes": [
              "Watch the embedded lecture videos above and take notes on the key concepts for Set Theory: Subsets, Union, Intersections, Complement."
            ],
            "key": [
              "Core principles and worked examples for Set Theory: Subsets, Union, Intersections, Complement"
            ]
          },
          {
            "id": "3.2",
            "title": "Set Theory: Venn diagrams",
            "mins": 20,
            "videos": [
              "https://www.youtube.com/watch?v=nO-plIYeA_0"
            ],
            "notes": [
              "Watch the embedded lecture video above and take notes on the key concepts for Set Theory: Venn diagrams."
            ],
            "key": [
              "Core principles and worked examples for Set Theory: Venn diagrams"
            ]
          },
          {
            "id": "3.3",
            "title": "Real numbers: Integers, Rational and Irrational Numbers",
            "mins": 20,
            "videos": [
              "https://www.youtube.com/watch?v=vbPUS-0Wbv4"
            ],
            "notes": [
              "Watch the embedded lecture video above and take notes on the key concepts for Real numbers: Integers, Rational and Irrational Numbers."
            ],
            "key": [
              "Core principles and worked examples for Real numbers: Integers, Rational and Irrational Numbers"
            ]
          },
          {
            "id": "3.4",
            "title": "Mathematical Induction",
            "mins": 20,
            "videos": [
              "https://www.youtube.com/watch?v=uJdyDzUOUME",
              "https://www.youtube.com/watch?v=sTc1oFUuXSs"
            ],
            "notes": [
              "Watch the embedded lecture videos above and take notes on the key concepts for Mathematical Induction."
            ],
            "key": [
              "Core principles and worked examples for Mathematical Induction"
            ]
          },
          {
            "id": "3.5",
            "title": "Sequences and Series for Real Numbers",
            "mins": 20,
            "videos": [
              "https://www.youtube.com/watch?v=YXO95GzfTkc"
            ],
            "notes": [
              "Watch the embedded lecture video above and take notes on the key concepts for Sequences and Series for Real Numbers."
            ],
            "key": [
              "Core principles and worked examples for Sequences and Series for Real Numbers"
            ]
          },
          {
            "id": "3.6",
            "title": "Polynomials: Quadratic Equations",
            "mins": 20,
            "videos": [
              "https://www.youtube.com/watch?v=5fOavu0X1Z0"
            ],
            "notes": [
              "Watch the embedded lecture video above and take notes on the key concepts for Polynomials: Quadratic Equations."
            ],
            "key": [
              "Core principles and worked examples for Polynomials: Quadratic Equations"
            ]
          },
          {
            "id": "3.7",
            "title": "Trigonometry: Circular Measure, Trigonometry Functions of Angles of any Magnitude",
            "mins": 20,
            "videos": [
              "https://www.youtube.com/watch?v=v4eUxyMip0c"
            ],
            "notes": [
              "Watch the embedded lecture video above and take notes on the key concepts for Trigonometry: Circular Measure, Trigonometry Functions of Angles of any Magnitude."
            ],
            "key": [
              "Core principles and worked examples for Trigonometry: Circular Measure, Trigonometry Functions of Angles of any Magnitude"
            ]
          },
          {
            "id": "3.8",
            "title": "Trigonometry: Addition and Factor Formulae",
            "mins": 20,
            "videos": [
              "https://www.youtube.com/watch?v=-rNLoegrnRQ"
            ],
            "notes": [
              "Watch the embedded lecture video above and take notes on the key concepts for Trigonometry: Addition and Factor Formulae."
            ],
            "key": [
              "Core principles and worked examples for Trigonometry: Addition and Factor Formulae"
            ]
          },
          {
            "id": "3.9",
            "title": "Binomial Theorem",
            "mins": 20,
            "videos": [
              "https://www.youtube.com/watch?v=PEdVibZhj8Y",
              "https://www.youtube.com/watch?v=j2KlcrbEwfs",
              "https://www.youtube.com/watch?v=dG7fUZMEmaM"
            ],
            "notes": [
              "Watch the embedded lecture videos above and take notes on the key concepts for Binomial Theorem."
            ],
            "key": [
              "Core principles and worked examples for Binomial Theorem"
            ]
          },
          {
            "id": "4.1",
            "title": "Real numbers: Real Number System, Integers, Rational and Irrational Numbers",
            "mins": 20,
            "videos": [
              "https://www.youtube.com/watch?v=vbPUS-0Wbv4"
            ],
            "notes": [
              "Watch the embedded lecture video above and take notes on the key concepts for Real numbers: Real Number System, Integers, Rational and Irrational Numbers."
            ],
            "key": [
              "Core principles and worked examples for Real numbers: Real Number System, Integers, Rational and Irrational Numbers"
            ]
          },
          {
            "id": "4.2",
            "title": "Trigonometry: Circular Measure, Trigonometry Functions of Angles of any Magnitude",
            "mins": 20,
            "videos": [
              "https://www.youtube.com/watch?v=v4eUxyMip0c"
            ],
            "notes": [
              "Watch the embedded lecture video above and take notes on the key concepts for Trigonometry: Circular Measure, Trigonometry Functions of Angles of any Magnitude."
            ],
            "key": [
              "Core principles and worked examples for Trigonometry: Circular Measure, Trigonometry Functions of Angles of any Magnitude"
            ]
          }
        ]
      }
    ]
  },
  "CHE 101": {
    "title": "General Chemistry I",
    "thumbnail": "https://i.ytimg.com/vi/-KfG8kH-r3Y/hqdefault.jpg",
    "about": "Core first-semester general chemistry covering atomic theory, electronic configuration, thermochemistry, chemical kinetics, equilibrium, electrochemistry, radioactivity, and solutions.",
    "learn": [
      "Explain atomic structure, quantum numbers, and electronic configuration",
      "Apply Hess's Law, enthalpy, entropy, and Gibbs free energy to reactions",
      "Analyze reaction rates, rate laws, and chemical equilibrium",
      "Solve problems in electrochemistry, radioactivity, and colligative properties"
    ],
    "playlist": "https://youtube.com/playlist?list=PL0o_zxa4K1BWziAvOKdqsMFSB_MyyLAqS&si=mwj9fOg7BberigxQ",
    "topics": [
      {
        "title": "Atomic Structure & Electronic Theory",
        "subs": [
          {
            "id": "1.1",
            "title": "Atoms: Atomic Structures and Modern Electronic Theory of Atoms",
            "mins": 25,
            "videos": [
              "https://www.youtube.com/watch?v=4sLXUr2HWIs",
              "https://youtube.com/playlist?list=PL0o_zxa4K1BWziAvOKdqsMFSB_MyyLAqS&si=mwj9fOg7BberigxQ"
            ],
            "notes": [
              "Watch the embedded lecture videos above and take notes on the key concepts for Atoms: Atomic Structures and Modern Electronic Theory of Atoms."
            ],
            "key": [
              "Core principles and worked examples for Atoms: Atomic Structures and Modern Electronic Theory of Atoms"
            ]
          },
          {
            "id": "1.2",
            "title": "Aufbau Method, Hund's Rule, Pauli Exclusion Principles",
            "mins": 20,
            "videos": [
              "https://www.youtube.com/watch?v=C6afrc1QS6Y",
              "https://youtube.com/playlist?list=PL0o_zxa4K1BWziAvOKdqsMFSB_MyyLAqS&si=mwj9fOg7BberigxQ"
            ],
            "notes": [
              "Watch the embedded lecture videos above and take notes on the key concepts for Aufbau Method, Hund's Rule, Pauli Exclusion Principles."
            ],
            "key": [
              "Core principles and worked examples for Aufbau Method, Hund's Rule, Pauli Exclusion Principles"
            ]
          },
          {
            "id": "1.3",
            "title": "Atomic Spectra: Absorption and Emission Spectra",
            "mins": 20,
            "videos": [
              "https://www.youtube.com/watch?v=1uPyq63aRvg",
              "https://youtube.com/playlist?list=PL0o_zxa4K1BWziAvOKdqsMFSB_MyyLAqS&si=mwj9fOg7BberigxQ"
            ],
            "notes": [
              "Watch the embedded lecture videos above and take notes on the key concepts for Atomic Spectra: Absorption and Emission Spectra."
            ],
            "key": [
              "Core principles and worked examples for Atomic Spectra: Absorption and Emission Spectra"
            ]
          }
        ]
      },
      {
        "title": "Chemical Kinetics & Equilibrium",
        "subs": [
          {
            "id": "2.1",
            "title": "Reaction Rate, Factors, Rate Law & Rate Order",
            "mins": 25,
            "videos": [
              "https://www.youtube.com/watch?v=wYqQCojggyM",
              "https://youtube.com/playlist?list=PL0o_zxa4K1BWziAvOKdqsMFSB_MyyLAqS&si=mwj9fOg7BberigxQ"
            ],
            "notes": [
              "Watch the embedded lecture videos above and take notes on the key concepts for Reaction Rate, Factors, Rate Law & Rate Order."
            ],
            "key": [
              "Core principles and worked examples for Reaction Rate, Factors, Rate Law & Rate Order"
            ]
          },
          {
            "id": "2.2",
            "title": "Integrated Rate Law, Half-life & Arrhenius Equation",
            "mins": 25,
            "videos": [
              "https://www.youtube.com/watch?v=16fFjAcxJSc",
              "https://youtube.com/playlist?list=PL0o_zxa4K1BWziAvOKdqsMFSB_MyyLAqS&si=mwj9fOg7BberigxQ"
            ],
            "notes": [
              "Watch the embedded lecture videos above and take notes on the key concepts for Integrated Rate Law, Half-life & Arrhenius Equation."
            ],
            "key": [
              "Core principles and worked examples for Integrated Rate Law, Half-life & Arrhenius Equation"
            ]
          },
          {
            "id": "2.3",
            "title": "Mechanism of Chemical Reactions",
            "mins": 20,
            "videos": [
              "https://www.youtube.com/watch?v=ShzW1LoQgoc",
              "https://youtube.com/playlist?list=PL0o_zxa4K1BWziAvOKdqsMFSB_MyyLAqS&si=mwj9fOg7BberigxQ"
            ],
            "notes": [
              "Watch the embedded lecture videos above and take notes on the key concepts for Mechanism of Chemical Reactions."
            ],
            "key": [
              "Core principles and worked examples for Mechanism of Chemical Reactions"
            ]
          },
          {
            "id": "2.4",
            "title": "Chemical Equilibrium: Concepts & Calculations (Kp, Kc)",
            "mins": 25,
            "videos": [
              "https://www.youtube.com/watch?v=s0PnM_LlUp4",
              "https://youtube.com/playlist?list=PL0o_zxa4K1BWziAvOKdqsMFSB_MyyLAqS&si=mwj9fOg7BberigxQ"
            ],
            "notes": [
              "Watch the embedded lecture videos above and take notes on the key concepts for Chemical Equilibrium: Concepts & Calculations (Kp, Kc)."
            ],
            "key": [
              "Core principles and worked examples for Chemical Equilibrium: Concepts & Calculations (Kp, Kc)"
            ]
          }
        ]
      },
      {
        "title": "Energetics, Electrochemistry, Radioactivity & Solutions",
        "subs": [
          {
            "id": "3.1",
            "title": "Energetics & Thermodynamics: Heat, Work, Hess Law, Enthalpy, Entropy, Gibbs Free Energy",
            "mins": 30,
            "videos": [
              "https://www.youtube.com/watch?v=8N1BxHgsoOw",
              "https://youtube.com/playlist?list=PL0o_zxa4K1BWziAvOKdqsMFSB_MyyLAqS&si=mwj9fOg7BberigxQ"
            ],
            "notes": [
              "Watch the embedded lecture videos above and take notes on the key concepts for Energetics & Thermodynamics: Heat, Work, Hess Law, Enthalpy, Entropy, Gibbs Free Energy."
            ],
            "key": [
              "Core principles and worked examples for Energetics & Thermodynamics: Heat, Work, Hess Law, Enthalpy, Entropy, Gibbs Free Energy"
            ]
          },
          {
            "id": "3.2",
            "title": "Electrochemistry: Electrochemical Cells, Electrode Potential & Electrolysis",
            "mins": 25,
            "videos": [
              "https://www.youtube.com/watch?v=9blB-uMTIAM",
              "https://youtube.com/playlist?list=PL0o_zxa4K1BWziAvOKdqsMFSB_MyyLAqS&si=mwj9fOg7BberigxQ"
            ],
            "notes": [
              "Watch the embedded lecture videos above and take notes on the key concepts for Electrochemistry: Electrochemical Cells, Electrode Potential & Electrolysis."
            ],
            "key": [
              "Core principles and worked examples for Electrochemistry: Electrochemical Cells, Electrode Potential & Electrolysis"
            ]
          },
          {
            "id": "3.3",
            "title": "Radioactivity: Decay, Half-life, Nuclear Fission & Fusion",
            "mins": 25,
            "videos": [
              "https://www.youtube.com/watch?v=4mI9d0IUGxc",
              "https://youtube.com/playlist?list=PL0o_zxa4K1BWziAvOKdqsMFSB_MyyLAqS&si=mwj9fOg7BberigxQ"
            ],
            "notes": [
              "Watch the embedded lecture videos above and take notes on the key concepts for Radioactivity: Decay, Half-life, Nuclear Fission & Fusion."
            ],
            "key": [
              "Core principles and worked examples for Radioactivity: Decay, Half-life, Nuclear Fission & Fusion"
            ]
          },
          {
            "id": "3.4",
            "title": "Solutions & Colligative Properties",
            "mins": 20,
            "videos": [
              "https://www.youtube.com/watch?v=c8dDLe37ONg",
              "https://youtube.com/playlist?list=PL0o_zxa4K1BWziAvOKdqsMFSB_MyyLAqS&si=mwj9fOg7BberigxQ"
            ],
            "notes": [
              "Watch the embedded lecture videos above and take notes on the key concepts for Solutions & Colligative Properties."
            ],
            "key": [
              "Core principles and worked examples for Solutions & Colligative Properties"
            ]
          }
        ]
      }
    ]
  },
  "PHY 101": {
    "title": "General Physics I (Mechanics)",
    "thumbnail": "https://i.ytimg.com/vi/b1t41Q3xRM8/hqdefault.jpg",
    "about": "Introductory mechanics covering units and dimensions, vectors, kinematics, Newton's laws, work and energy, momentum, rotational dynamics, oscillations, and gravitation.",
    "learn": [
      "Perform dimensional analysis and vector operations",
      "Solve kinematics problems in 1D, free fall, and projectile motion",
      "Apply Newton's laws, work-energy theorem, and conservation of momentum",
      "Analyze rotational motion, simple harmonic motion, and universal gravitation"
    ],
    "topics": [
      {
        "title": "Units, Dimensions & Vectors",
        "subs": [
          {
            "id": "1.1",
            "title": "Standards and Units, Units and Dimensions",
            "mins": 25,
            "videos": [
              "https://www.youtube.com/playlist?list=PL0o_zxa4K1BU6wPPLDsoTj1_wEf0LSNeR",
              "https://www.youtube.com/playlist?list=PLZnG0S6egzS-o5tIiAUP1jXOvFUSqvFrP",
              "https://www.youtube.com/watch?v=b1t41Q3xRM8",
              "https://www.youtube.com/watch?v=5Oh1XFXUoQ4",
              "https://www.youtube.com/watch?v=qYHsThZWydY",
              "https://www.youtube.com/watch?v=P-M5LwUljC8",
              "https://www.youtube.com/watch?v=_AWZZP3J5Nw",
              "https://www.youtube.com/watch?v=l2yuDvwYq5g",
              "https://www.youtube.com/watch?v=9WFxkxFXb20",
              "https://www.youtube.com/watch?v=fxdYta_Olv0",
              "https://www.youtube.com/watch?v=IQ4LGQRBhrc",
              "https://www.youtube.com/watch?v=_BtzXojuM1o",
              "https://www.youtube.com/watch?v=b881nOem4vg",
              "https://www.youtube.com/watch?v=8rZRYPoerPw",
              "https://www.youtube.com/watch?v=G7sRfdAq4M8",
              "https://www.youtube.com/watch?v=eK8gXP3pImU",
              "https://www.youtube.com/watch?v=-Py2zI29THg",
              "https://www.youtube.com/watch?v=P0UYC8S4kUI",
              "https://www.youtube.com/watch?v=3t4eug8ARcs",
              "https://www.youtube.com/watch?v=DN2KGkJBq9c",
              "https://www.youtube.com/watch?v=AMGRQR_ANCU",
              "https://www.youtube.com/watch?v=jQHj1_q8fSw",
              "https://www.youtube.com/watch?v=ulXdXTkIkAM",
              "https://www.youtube.com/watch?v=dHjWVlfNraM",
              "https://www.youtube.com/watch?v=8JHXkkrJ1ZU",
              "https://www.youtube.com/watch?v=EAQDQbeCTdk",
              "https://www.youtube.com/watch?v=BVgemK1Y2wA",
              "https://www.youtube.com/watch?v=63rtI9XqUps",
              "https://www.youtube.com/watch?v=3CPfF1UcYKU",
              "https://www.youtube.com/watch?v=VzyXhzSg4S0",
              "https://www.youtube.com/watch?v=9qVCfiuPGZ0",
              "https://www.youtube.com/watch?v=2usVJlpm73I",
              "https://www.youtube.com/watch?v=nUb7xfkc0Ac",
              "https://www.youtube.com/watch?v=rcDXQ-5H8mk",
              "https://www.youtube.com/watch?v=EwSHKuSxX_8",
              "https://www.youtube.com/watch?v=RxV06Oj5sMc",
              "https://www.youtube.com/watch?v=SdsrCuCuh1U",
              "https://www.youtube.com/watch?v=LrwYAC_4ThY",
              "https://www.youtube.com/watch?v=8ZGK9kz6cug",
              "https://www.youtube.com/watch?v=xS-gdFgZel0",
              "https://www.youtube.com/watch?v=IBNNbzStDLE",
              "https://www.youtube.com/watch?v=NxAvWfs92U4",
              "https://www.youtube.com/watch?v=iXdMpXMuEGI",
              "https://www.youtube.com/watch?v=8NLzuURxFwY",
              "https://www.youtube.com/watch?v=J2nccNaCx3o",
              "https://www.youtube.com/watch?v=tfItlGfPHyo",
              "https://www.youtube.com/watch?v=8eEoWQ_KznM",
              "https://www.youtube.com/watch?v=9al54opqgt8",
              "https://www.youtube.com/watch?v=iafy75CsYWE",
              "https://www.youtube.com/watch?v=XTCnlKqjCCM",
              "https://www.youtube.com/watch?v=ecMYbfbTE-w",
              "https://www.youtube.com/watch?v=cu_YZFINPN0",
              "https://www.youtube.com/watch?v=pdX74x3xiMk",
              "https://www.youtube.com/watch?v=_39hCnqbNXM",
              "https://www.youtube.com/watch?v=g550H4e5FCY",
              "https://www.youtube.com/watch?v=Fr5EMXZaujc",
              "https://www.youtube.com/watch?v=Ee6CHn0MRKE",
              "https://www.youtube.com/watch?v=TxhESW6YtOg",
              "https://www.youtube.com/watch?v=wAygj3fIOcc",
              "https://www.youtube.com/watch?v=LB_WoV071vc",
              "https://www.youtube.com/watch?v=52R61aSWHg0",
              "https://www.youtube.com/watch?v=fRQq4_ry9-Q",
              "https://www.youtube.com/watch?v=uyJTwljKSJ4",
              "https://www.youtube.com/watch?v=sVVKpRvuNG0",
              "https://www.youtube.com/watch?v=tfAJDST3cjo",
              "https://www.youtube.com/watch?v=RIBeeW1DSZg",
              "https://www.youtube.com/watch?v=DxnDkDwK3JA",
              "https://www.youtube.com/watch?v=Iin29KFE4So",
              "https://www.youtube.com/watch?v=F5oqJ5t-pa4",
              "https://www.youtube.com/watch?v=YINWvIWF7F8",
              "https://www.youtube.com/watch?v=E626-DiQgRs",
              "https://www.youtube.com/watch?v=k1jaDh97Q_g",
              "https://www.youtube.com/watch?v=ufgY237M5KQ",
              "https://www.youtube.com/watch?v=WI8j3UlR-SE",
              "https://www.youtube.com/watch?v=0HSJx3CHZJ4",
              "https://www.youtube.com/watch?v=GAegAHnfkMs",
              "https://www.youtube.com/watch?v=N6IhkTjWrd4",
              "https://www.youtube.com/watch?v=pL2YfC-22Uc",
              "https://www.youtube.com/watch?v=v1U626EbtSw",
              "https://www.youtube.com/watch?v=ZbLirQuT9uU",
              "https://www.youtube.com/watch?v=SQX22VVmRPs",
              "https://www.youtube.com/watch?v=ZZx3mYNk2wg",
              "https://www.youtube.com/watch?v=G0RikmNonoU",
              "https://www.youtube.com/watch?v=K9zIjUeI32k",
              "https://www.youtube.com/watch?v=dMgyy95uJUg",
              "https://www.youtube.com/watch?v=Ec6btKP4qfg",
              "https://www.youtube.com/watch?v=FWXT-IzgbP0",
              "https://www.youtube.com/watch?v=XlvD5_0FVSc",
              "https://www.youtube.com/watch?v=Ep1jIhHdf2A",
              "https://www.youtube.com/watch?v=8CykJ3NgBQs",
              "https://www.youtube.com/watch?v=kubaJtXz0c8",
              "https://www.youtube.com/watch?v=8AUljAd_AyE",
              "https://www.youtube.com/watch?v=QIaAleG0Eb4",
              "https://www.youtube.com/watch?v=CCsbSq9wlyI",
              "https://www.youtube.com/watch?v=IawY86XveQE",
              "https://www.youtube.com/watch?v=_psIWtPBHzA",
              "https://www.youtube.com/watch?v=DyaVgHGssos",
              "https://www.youtube.com/watch?v=T1xqwVvtcf8",
              "https://www.youtube.com/watch?v=LcgHlrtacJk",
              "https://www.youtube.com/watch?v=3gcCKvKzAW0",
              "https://www.youtube.com/watch?v=MR8jQZLcHKM",
              "https://www.youtube.com/watch?v=_MR1Dp8-F8w",
              "https://www.youtube.com/watch?v=j8Rf6hXXmUQ",
              "https://www.youtube.com/watch?v=p9938IIEhXU",
              "https://www.youtube.com/watch?v=N7DAqKuSCsk",
              "https://www.youtube.com/watch?v=VrLVUfB_t_U",
              "https://www.youtube.com/watch?v=OmMIOZtM1ks",
              "https://www.youtube.com/watch?v=H5fiVnbHIf4",
              "https://www.youtube.com/watch?v=x5mJRp8f6Ok",
              "https://www.youtube.com/watch?v=_DwG8fukuj4",
              "https://www.youtube.com/watch?v=DFNTKiOB7t0",
              "https://www.youtube.com/watch?v=4BXZuQyAtIA",
              "https://www.youtube.com/watch?v=WSP07nOjDvo",
              "https://www.youtube.com/watch?v=NIVNfI0RN2k",
              "https://www.youtube.com/watch?v=hODlmGK7pl8",
              "https://www.youtube.com/watch?v=Fp7D5D8Bqjc",
              "https://www.youtube.com/watch?v=kvAf-Xouj8s",
              "https://www.youtube.com/watch?v=mril0zFVJXQ",
              "https://www.youtube.com/watch?v=C1XuwHLacao",
              "https://www.youtube.com/watch?v=1WIECGg71WY",
              "https://www.youtube.com/watch?v=Bv9ry123zck",
              "https://www.youtube.com/watch?v=PUNKqLkELbQ",
              "https://www.youtube.com/watch?v=5JyanLmejrw",
              "https://www.youtube.com/watch?v=CFbo_nBdBco",
              "https://www.youtube.com/watch?v=Gbh9ippmNWc",
              "https://www.youtube.com/watch?v=DyfGzKOwtYU",
              "https://www.youtube.com/watch?v=9YRgHikdcqs",
              "https://www.youtube.com/watch?v=FYKoU0sb9ks",
              "https://www.youtube.com/watch?v=Zs7N7W8VvbI",
              "https://www.youtube.com/watch?v=FfaEbqmvKQA",
              "https://www.youtube.com/watch?v=2uszSnvzBEU",
              "https://www.youtube.com/watch?v=WQ9AH2S8B6Y",
              "https://www.youtube.com/watch?v=d5VXZGinKSk",
              "https://www.youtube.com/watch?v=a99sO7pogXA",
              "https://www.youtube.com/watch?v=0El-DqrCTZM",
              "https://www.youtube.com/watch?v=jg4e8W44_E4",
              "https://www.youtube.com/watch?v=S23AOeGP_Os",
              "https://www.youtube.com/watch?v=Ic_wFYu8xVs",
              "https://www.youtube.com/watch?v=JrkimXqnCLw",
              "https://www.youtube.com/watch?v=dbvr-L5rxdg",
              "https://www.youtube.com/watch?v=REIP2mf6sIQ",
              "https://www.youtube.com/watch?v=KbYejyiRsFw",
              "https://www.youtube.com/watch?v=-DPthKuQGyQ",
              "https://www.youtube.com/watch?v=WzjIMuf-yuo",
              "https://www.youtube.com/watch?v=4GgJ6EgAmFg",
              "https://www.youtube.com/watch?v=QghXDDJtJeQ",
              "https://www.youtube.com/watch?v=RQL_0MMbxkc",
              "https://www.youtube.com/watch?v=SPSvosj6Snc",
              "https://www.youtube.com/watch?v=E8C06X-v0_A",
              "https://www.youtube.com/watch?v=CwkhvFlNFp0",
              "https://www.youtube.com/watch?v=c0_IjpLnJ1w",
              "https://www.youtube.com/watch?v=g0SiqNll1tc",
              "https://www.youtube.com/watch?v=Om1YKafUKyI",
              "https://www.youtube.com/watch?v=qGvFAl5CK_c",
              "https://www.youtube.com/watch?v=HALbtyDUjp0",
              "https://www.youtube.com/watch?v=c6ndD5kTkP4",
              "https://www.youtube.com/watch?v=qQZRTBRJbl4",
              "https://www.youtube.com/watch?v=ugxgSIGIHrg",
              "https://www.youtube.com/watch?v=ylehgnMC1gw",
              "https://www.youtube.com/watch?v=ZcJGFZt-NO4",
              "https://www.youtube.com/watch?v=4fwZM6cqyzk",
              "https://www.youtube.com/watch?v=kkq8ruV8_Jw",
              "https://www.youtube.com/watch?v=tYd_CYpNpeY",
              "https://www.youtube.com/watch?v=abXVQZlFPJg",
              "https://www.youtube.com/watch?v=XCiBaFp8L_M",
              "https://www.youtube.com/watch?v=12K_aP1KPFk",
              "https://www.youtube.com/watch?v=MZ6GCH2nLy0",
              "https://www.youtube.com/watch?v=xQXFWrNmTHc",
              "https://www.youtube.com/watch?v=qHPaHMvsXLk",
              "https://www.youtube.com/watch?v=0CKRGsLZh6Y",
              "https://www.youtube.com/watch?v=Qgl_l0H7Qgc",
              "https://www.youtube.com/watch?v=xh6V4sEeUYs",
              "https://www.youtube.com/watch?v=i1pGInNc-hg",
              "https://www.youtube.com/watch?v=yQIl0HyqlYg",
              "https://www.youtube.com/watch?v=sMkHKMsBEl8",
              "https://www.youtube.com/watch?v=xx8dOAwRFs4",
              "https://www.youtube.com/watch?v=lY0CaQaxLHE",
              "https://www.youtube.com/watch?v=DxX6XLEdcAw",
              "https://www.youtube.com/watch?v=xTAfyc06ZxQ",
              "https://www.youtube.com/watch?v=046-DygKrhc",
              "https://www.youtube.com/watch?v=lyk_HloXz-E",
              "https://www.youtube.com/watch?v=HsgZM2TXXy4",
              "https://www.youtube.com/watch?v=PoG14wRRQmM",
              "https://www.youtube.com/watch?v=UeQu19VChjE",
              "https://www.youtube.com/watch?v=WBk7mGb7TKw",
              "https://www.youtube.com/watch?v=nUKUzpRgdbY",
              "https://www.youtube.com/watch?v=_Gnke2x3vT8",
              "https://www.youtube.com/watch?v=QvnmfBqdVIQ",
              "https://www.youtube.com/watch?v=1Q15fgz-lUk",
              "https://www.youtube.com/watch?v=scIVIhChL1I",
              "https://www.youtube.com/watch?v=iubb3eFBQ9U",
              "https://www.youtube.com/watch?v=qm1hDJrIYwE",
              "https://www.youtube.com/watch?v=vEzftaDL7fM",
              "https://www.youtube.com/watch?v=-8nn8hb0H8o",
              "https://www.youtube.com/watch?v=kr4nOru3JZU",
              "https://www.youtube.com/watch?v=6ZQYALZqZNQ",
              "https://www.youtube.com/watch?v=twppI9Eizp8",
              "https://www.youtube.com/watch?v=M-OMq4QsPfY",
              "https://www.youtube.com/watch?v=7eyYNNUojEc",
              "https://www.youtube.com/watch?v=WiTQxNaKAYA",
              "https://www.youtube.com/watch?v=yVBtcAEHLfU",
              "https://www.youtube.com/watch?v=mpmni1vZiAM",
              "https://www.youtube.com/watch?v=6qiYcyhI158",
              "https://www.youtube.com/watch?v=dWzX3hBYxdk",
              "https://www.youtube.com/watch?v=FwOsoeOvZzo",
              "https://www.youtube.com/watch?v=v8r_AU_TlPg",
              "https://www.youtube.com/watch?v=uZ2d79NFx2w",
              "https://www.youtube.com/watch?v=RszgzH_2A9k",
              "https://www.youtube.com/watch?v=Czo2rIai5u0",
              "https://www.youtube.com/watch?v=LZUs6nawHAk",
              "https://www.youtube.com/watch?v=bg5d5BFANVU",
              "https://www.youtube.com/watch?v=SwMODT8m4Ls",
              "https://www.youtube.com/watch?v=0m25oTKMv1Y",
              "https://www.youtube.com/watch?v=ypK7h3NKe1E",
              "https://www.youtube.com/watch?v=hBlwfG6IBLg",
              "https://www.youtube.com/watch?v=QrHlwgmMTq4",
              "https://www.youtube.com/watch?v=BqFVtlQa-2w",
              "https://www.youtube.com/watch?v=JgAKv1Zlgcw",
              "https://www.youtube.com/watch?v=Pwr_yzR4kA4",
              "https://www.youtube.com/watch?v=BGcDUybbTW0",
              "https://www.youtube.com/watch?v=lxMwyxvSqgk",
              "https://www.youtube.com/watch?v=ePm_N6RgLfk",
              "https://www.youtube.com/watch?v=Vr3FJLxpdrU",
              "https://www.youtube.com/watch?v=dxtz2POUTJE",
              "https://www.youtube.com/watch?v=bRZwzy0xvhM",
              "https://www.youtube.com/watch?v=62nNz3mFr6U",
              "https://www.youtube.com/watch?v=LR5bYxC4syI",
              "https://www.youtube.com/watch?v=TFP6SvWPOQc",
              "https://www.youtube.com/watch?v=7Siv2NNCFag",
              "https://www.youtube.com/watch?v=BG-cUpnNmPM",
              "https://www.youtube.com/watch?v=SxfgHdfKjQA",
              "https://www.youtube.com/watch?v=m9h6qyWLscs",
              "https://www.youtube.com/watch?v=k3rJs_ioTHc",
              "https://www.youtube.com/watch?v=gaZmZjBtgAM",
              "https://www.youtube.com/watch?v=b-4U_s4e50o",
              "https://www.youtube.com/watch?v=TnDCxw0y6YM",
              "https://www.youtube.com/watch?v=DWiCaDPM7Hk",
              "https://www.youtube.com/watch?v=O7TSo_up1Dw",
              "https://www.youtube.com/watch?v=LX2cU27kUUc",
              "https://www.youtube.com/watch?v=Qi3m9sD5w-A",
              "https://www.youtube.com/watch?v=oqSThC47C4k",
              "https://www.youtube.com/watch?v=vAeMmSRdQYY",
              "https://www.youtube.com/watch?v=sKfgz6JLQRI",
              "https://www.youtube.com/watch?v=Bdn3u2OHvKE",
              "https://www.youtube.com/watch?v=QBd2zraOe2k",
              "https://www.youtube.com/watch?v=HPuo0R7ijJQ",
              "https://www.youtube.com/watch?v=Tf1jk27bkqg",
              "https://www.youtube.com/watch?v=rHgKLIYcZOI",
              "https://www.youtube.com/watch?v=VD009jiZreo",
              "https://www.youtube.com/watch?v=OSUvXC1pACA",
              "https://www.youtube.com/watch?v=ZbBHnod_Mew",
              "https://www.youtube.com/watch?v=kCp5yYjo9zE",
              "https://www.youtube.com/watch?v=V9RLc9EX1so",
              "https://www.youtube.com/watch?v=AtbaYUYTawg",
              "https://www.youtube.com/watch?v=pi4SvKZsNrg",
              "https://www.youtube.com/watch?v=q1eor6oIuUo",
              "https://www.youtube.com/watch?v=r-j0vE8rHYE",
              "https://www.youtube.com/watch?v=Mt9Rn2Ek0SU",
              "https://www.youtube.com/watch?v=sveNLj1Lb0s",
              "https://www.youtube.com/watch?v=LzKMQByFSLc",
              "https://www.youtube.com/watch?v=j_Cy891cmIY",
              "https://www.youtube.com/watch?v=DjQl4J-jePc",
              "https://www.youtube.com/watch?v=KoZ61FujkRk",
              "https://www.youtube.com/watch?v=7jJhHtegjto",
              "https://www.youtube.com/watch?v=PTyB6_Kt_5A",
              "https://www.youtube.com/watch?v=RiY-sHz-whw",
              "https://www.youtube.com/watch?v=HmZ4iK1T1bg",
              "https://www.youtube.com/watch?v=BimpNou0orc",
              "https://www.youtube.com/watch?v=xrf6I_5vX64",
              "https://www.youtube.com/watch?v=KMaQYdTJul0",
              "https://www.youtube.com/watch?v=08YugQce9OA",
              "https://www.youtube.com/watch?v=iQVgAVVXe6o",
              "https://www.youtube.com/watch?v=Pv_-OU4Dluo",
              "https://www.youtube.com/watch?v=PyLjnVJVM1s",
              "https://www.youtube.com/watch?v=r-SCyD7f_zI",
              "https://www.youtube.com/watch?v=NxxNu9Cek1E",
              "https://www.youtube.com/watch?v=5JZ8E7B4FAY",
              "https://www.youtube.com/watch?v=PIJTu8z0-_U",
              "https://www.youtube.com/watch?v=QrONohBedtk",
              "https://www.youtube.com/watch?v=G1mZutobxDU",
              "https://www.youtube.com/watch?v=R1QN_0fcZ_8",
              "https://www.youtube.com/watch?v=KiTkSZy79cw",
              "https://www.youtube.com/watch?v=vcbkvYDP5a8",
              "https://www.youtube.com/watch?v=ERIToctYUcQ",
              "https://www.youtube.com/watch?v=Dl1gFBNa0Ik",
              "https://www.youtube.com/watch?v=v5RJf_V0LYA",
              "https://www.youtube.com/watch?v=9z53qVQjasU",
              "https://www.youtube.com/watch?v=SYrOiQs3X2U",
              "https://www.youtube.com/watch?v=NjgxXcBfIII",
              "https://www.youtube.com/watch?v=kjW4H3fKi8o",
              "https://www.youtube.com/watch?v=dEuBykX5_B4",
              "https://www.youtube.com/watch?v=eFlJy0cPbsY",
              "https://www.youtube.com/watch?v=JGXdi7XcQi8",
              "https://www.youtube.com/watch?v=PpfOH_uBKCw",
              "https://www.youtube.com/watch?v=Q39xQUlTGew",
              "https://www.youtube.com/watch?v=6F_rmZ1nXFQ",
              "https://www.youtube.com/watch?v=2Zu3ppq3n8I",
              "https://www.youtube.com/watch?v=zTDgziJC-q8",
              "https://www.youtube.com/watch?v=-kkvqr1wSwA",
              "https://www.youtube.com/watch?v=EX52BuZxpQM",
              "https://www.youtube.com/watch?v=8CA6ZNXgI-Y",
              "https://www.youtube.com/watch?v=PPhSmZ6w9WY",
              "https://www.youtube.com/watch?v=zaT4JorVUz0",
              "https://www.youtube.com/watch?v=a-gPuw6JsxQ",
              "https://www.youtube.com/watch?v=iQZknlJjaj4",
              "https://www.youtube.com/watch?v=PLQrPqYlPmI",
              "https://www.youtube.com/watch?v=NLPSHwDUYrY",
              "https://www.youtube.com/watch?v=jFvVtB10B1I",
              "https://www.youtube.com/watch?v=nv28Cp-ILJ0",
              "https://www.youtube.com/watch?v=6Oj4qvCR6ow",
              "https://www.youtube.com/watch?v=7MBawzone30",
              "https://www.youtube.com/watch?v=6ThH8IpsqAA",
              "https://www.youtube.com/watch?v=wZlHLHnZSRg",
              "https://www.youtube.com/watch?v=pw9_xmbFi6E",
              "https://www.youtube.com/watch?v=8T_dP7Oq620",
              "https://www.youtube.com/watch?v=lLQQjwuqdeg",
              "https://www.youtube.com/watch?v=XWtscd-IoDU",
              "https://www.youtube.com/watch?v=CXChim2gOzs",
              "https://www.youtube.com/watch?v=-l-aajUS_Ik",
              "https://www.youtube.com/watch?v=pnbRXo1q-nE",
              "https://www.youtube.com/watch?v=y30ATrKpwpU",
              "https://www.youtube.com/watch?v=LDOa7UdfcMQ",
              "https://www.youtube.com/watch?v=HhFZfWLl-P0",
              "https://www.youtube.com/watch?v=ncWuFOO3lxM",
              "https://www.youtube.com/watch?v=ogPT-Py-ss0",
              "https://www.youtube.com/watch?v=-QJS6i1bhG4",
              "https://www.youtube.com/watch?v=a7oj0REQzpE",
              "https://www.youtube.com/watch?v=GJm-FOMeG4E",
              "https://www.youtube.com/watch?v=_w0vk7lFoqc",
              "https://www.youtube.com/watch?v=gMn0MDl4vkc",
              "https://www.youtube.com/watch?v=4BUsCLPMQtk",
              "https://www.youtube.com/watch?v=jz92oOkJFNA",
              "https://www.youtube.com/watch?v=Yl2VeN1Zeu8",
              "https://www.youtube.com/watch?v=RR0sQeDAxgk",
              "https://www.youtube.com/watch?v=tcP9c6SnGQs",
              "https://www.youtube.com/watch?v=ZOn0L42cyFE",
              "https://www.youtube.com/watch?v=5uftqyvUKSc",
              "https://www.youtube.com/watch?v=8D9XPDNY3Mk",
              "https://www.youtube.com/watch?v=r72f0ZZusT0",
              "https://www.youtube.com/watch?v=2GvqQvohP2k",
              "https://www.youtube.com/watch?v=8MMzeeHNjIw",
              "https://www.youtube.com/watch?v=mOEFTX9DAEw",
              "https://www.youtube.com/watch?v=yscrBkfPRyc",
              "https://www.youtube.com/watch?v=dBOzdoIsOEI",
              "https://www.youtube.com/watch?v=efPZ5uSDeuI",
              "https://www.youtube.com/watch?v=ON1QGqB6vxg",
              "https://www.youtube.com/watch?v=ohQheheySDw",
              "https://www.youtube.com/watch?v=a20C08qmC_o",
              "https://www.youtube.com/watch?v=7ehfXmO42h8",
              "https://www.youtube.com/watch?v=ANsHXbIoA6U",
              "https://www.youtube.com/watch?v=xaAthgG0o8o",
              "https://www.youtube.com/watch?v=9hCrhllI0ck",
              "https://www.youtube.com/watch?v=gf7j2fumz70",
              "https://www.youtube.com/watch?v=guqs0uXFpiU",
              "https://www.youtube.com/watch?v=PqXRrKHU74s",
              "https://www.youtube.com/watch?v=bF3WAOBejqg",
              "https://www.youtube.com/watch?v=0Ycwm0Ybzh4",
              "https://www.youtube.com/watch?v=yCNcbkLFTFs",
              "https://www.youtube.com/watch?v=hzwykQ7KSRE",
              "https://www.youtube.com/watch?v=oH_V1WipnmE",
              "https://www.youtube.com/watch?v=JaAbYkyo2pM",
              "https://www.youtube.com/watch?v=SsA7rZ8kczM",
              "https://www.youtube.com/watch?v=AWnvUSWvARU",
              "https://www.youtube.com/watch?v=-KfG8kH-r3Y",
              "https://www.youtube.com/watch?v=KtZai86htng",
              "https://www.youtube.com/watch?v=PUB0TaZ7bhA",
              "https://www.youtube.com/watch?v=JrWJnwCMlP0",
              "https://www.youtube.com/watch?v=yNO02qfMSwI",
              "https://www.youtube.com/watch?v=GiCojsAWRj0",
              "https://www.youtube.com/watch?v=GUQJ7zMoSCM",
              "https://www.youtube.com/watch?v=cFlt1tPB9aE",
              "https://www.youtube.com/watch?v=p39IXXX88vU",
              "https://www.youtube.com/watch?v=sfPwbU1B1T0",
              "https://www.youtube.com/watch?v=Z5udZoMXy04",
              "https://www.youtube.com/watch?v=JJmFV3qHVKg",
              "https://www.youtube.com/watch?v=5lVxQGuyNP8",
              "https://www.youtube.com/watch?v=FaBTz0CeTE4",
              "https://www.youtube.com/watch?v=-FSLYm5xp34",
              "https://www.youtube.com/watch?v=NqFb44JIa3U",
              "https://www.youtube.com/watch?v=e0M7mWpH4OU",
              "https://www.youtube.com/watch?v=7kBY9UcMxuo",
              "https://www.youtube.com/watch?v=dEBidKqMzkY",
              "https://www.youtube.com/watch?v=pFyQjmV-wFc",
              "https://www.youtube.com/watch?v=IhzSbZFr1ow",
              "https://www.youtube.com/watch?v=Zn2vfPJ_DbY",
              "https://www.youtube.com/watch?v=HBzYl3QrpNA",
              "https://www.youtube.com/watch?v=XOebj5mXql4",
              "https://www.youtube.com/watch?v=dqL9K6ShEqc",
              "https://www.youtube.com/watch?v=eqh34kMPRF4",
              "https://www.youtube.com/watch?v=-IoLW08MEPg",
              "https://www.youtube.com/watch?v=Y0rVB9hcYG0",
              "https://www.youtube.com/watch?v=CqvE_x-IUDw",
              "https://www.youtube.com/watch?v=wZ9VWrasS2I",
              "https://www.youtube.com/watch?v=XQr-KMnZQGs",
              "https://www.youtube.com/watch?v=FQbyZLgo0Bg",
              "https://www.youtube.com/watch?v=7Xx2oq3GEQQ",
              "https://www.youtube.com/watch?v=Ayd0FYI_ZvA",
              "https://www.youtube.com/watch?v=_gFLRbHTLi4",
              "https://www.youtube.com/watch?v=tykBm6PJMLI",
              "https://www.youtube.com/watch?v=aycXn4yywWk",
              "https://www.youtube.com/watch?v=x9pi0Illtkc",
              "https://www.youtube.com/watch?v=4N4J3RtdlA0",
              "https://www.youtube.com/watch?v=z6pmxKSqLaE",
              "https://www.youtube.com/watch?v=S2Z0kGzpH3A",
              "https://www.youtube.com/watch?v=Hu6Zqin15cY",
              "https://www.youtube.com/watch?v=Aw3c4gdxXko",
              "https://www.youtube.com/watch?v=9rzVXDA7kAU",
              "https://www.youtube.com/watch?v=QkacAZaecIc",
              "https://www.youtube.com/watch?v=0rBJr-vkbGw",
              "https://www.youtube.com/watch?v=ddY52pJaYLA",
              "https://www.youtube.com/watch?v=tGpK1en-kTs",
              "https://www.youtube.com/watch?v=yFjz7ETtR9c",
              "https://www.youtube.com/watch?v=BrtEz3NCQG4",
              "https://www.youtube.com/watch?v=ECzsw0N281U",
              "https://www.youtube.com/watch?v=tvRwxbscnSg",
              "https://www.youtube.com/watch?v=MPQN9OdMoqg",
              "https://www.youtube.com/watch?v=sKSafC5AFsk",
              "https://www.youtube.com/watch?v=MkKFNq_LsVg",
              "https://www.youtube.com/watch?v=pAt-3M3ko6M",
              "https://www.youtube.com/watch?v=V0DiIisFwWU",
              "https://www.youtube.com/watch?v=cqOT4jhTmeU",
              "https://www.youtube.com/watch?v=GLeBAj3a_IM",
              "https://www.youtube.com/watch?v=NLANV6ssgOY",
              "https://www.youtube.com/watch?v=g_h1_PRHIBQ",
              "https://www.youtube.com/watch?v=cEg5slnpzdY",
              "https://www.youtube.com/watch?v=8zRDA_glMK8",
              "https://www.youtube.com/watch?v=w6Z2plzHPSo",
              "https://www.youtube.com/watch?v=DmwjZD_NJFw",
              "https://www.youtube.com/watch?v=qka5ozD0ya8",
              "https://www.youtube.com/watch?v=TMicZg59feg",
              "https://www.youtube.com/watch?v=SaSHZ5Eqg90",
              "https://www.youtube.com/watch?v=WN3hMg59aaQ",
              "https://www.youtube.com/watch?v=6JA_pOFH_po",
              "https://www.youtube.com/watch?v=eLNwESjh6DM"
            ],
            "notes": [
              "Watch the embedded lecture videos above and take notes on the key concepts for Standards and Units, Units and Dimensions."
            ],
            "key": [
              "Core principles and worked examples for Standards and Units, Units and Dimensions"
            ]
          },
          {
            "id": "1.2",
            "title": "Vectors: Definition, Addition, Product, Components & Unit Vectors",
            "mins": 30,
            "videos": [
              "https://www.youtube.com/playlist?list=PLd9C0mK68wgJNPZ0WmUqxfJanZQ_Ocg8C",
              "https://www.youtube.com/playlist?list=PLZnG0S6egzS-o5tIiAUP1jXOvFUSqvFrP",
              "https://www.youtube.com/watch?v=0iNrGpwZwog"
            ],
            "notes": [
              "Watch the embedded lecture videos above and take notes on the key concepts for Vectors: Definition, Addition, Product, Components & Unit Vectors."
            ],
            "key": [
              "Core principles and worked examples for Vectors: Definition, Addition, Product, Components & Unit Vectors"
            ]
          }
        ]
      },
      {
        "title": "Kinematics & Laws of Motion",
        "subs": [
          {
            "id": "2.1",
            "title": "Displacement, Velocity, Acceleration, Free Fall & Projectiles",
            "mins": 35,
            "videos": [
              "https://www.youtube.com/playlist?list=PLuRfL8alk4ToX_yLpZXv49RsfyMcbvyfI",
              "https://www.youtube.com/playlist?list=PL5MCSdEWewJFlHnvQ_jByEu-OUUFl8x_0",
              "https://www.youtube.com/watch?v=-Py2zI29THg"
            ],
            "notes": [
              "Watch the embedded lecture videos above and take notes on the key concepts for Displacement, Velocity, Acceleration, Free Fall & Projectiles."
            ],
            "key": [
              "Core principles and worked examples for Displacement, Velocity, Acceleration, Free Fall & Projectiles"
            ]
          },
          {
            "id": "2.2",
            "title": "Fundamental Laws of Mechanics: Forces, Interactions & Friction",
            "mins": 30,
            "videos": [
              "https://www.youtube.com/playlist?list=PLmEdJE-iyFbETpGJhUCEuAR7MWrf32mSw",
              "https://www.youtube.com/playlist?list=PL5MCSdEWewJFlHnvQ_jByEu-OUUFl8x_0"
            ],
            "notes": [
              "Watch the embedded lecture videos above and take notes on the key concepts for Fundamental Laws of Mechanics: Forces, Interactions & Friction."
            ],
            "key": [
              "Core principles and worked examples for Fundamental Laws of Mechanics: Forces, Interactions & Friction"
            ]
          },
          {
            "id": "2.3",
            "title": "Newton's Laws of Motion",
            "mins": 30,
            "videos": [
              "https://www.youtube.com/playlist?list=PLmEdJE-iyFbETpGJhUCEuAR7MWrf32mSw",
              "https://www.youtube.com/playlist?list=PL5MCSdEWewJFlHnvQ_jByEu-OUUFl8x_0"
            ],
            "notes": [
              "Watch the embedded lecture videos above and take notes on the key concepts for Newton's Laws of Motion."
            ],
            "key": [
              "Core principles and worked examples for Newton's Laws of Motion"
            ]
          }
        ]
      },
      {
        "title": "Work, Energy & Momentum",
        "subs": [
          {
            "id": "3.1",
            "title": "Work and Energy, Kinetic Energy, Power",
            "mins": 25,
            "videos": [
              "https://www.youtube.com/playlist?list=PL0o_zxa4K1BU6wPPLDsoTj1_wEf0LSNeR",
              "https://www.youtube.com/playlist?list=PL5MCSdEWewJFlHnvQ_jByEu-OUUFl8x_0",
              "https://www.youtube.com/watch?v=b1t41Q3xRM8",
              "https://www.youtube.com/watch?v=5Oh1XFXUoQ4",
              "https://www.youtube.com/watch?v=qYHsThZWydY",
              "https://www.youtube.com/watch?v=P-M5LwUljC8",
              "https://www.youtube.com/watch?v=_AWZZP3J5Nw",
              "https://www.youtube.com/watch?v=l2yuDvwYq5g",
              "https://www.youtube.com/watch?v=9WFxkxFXb20",
              "https://www.youtube.com/watch?v=fxdYta_Olv0",
              "https://www.youtube.com/watch?v=IQ4LGQRBhrc",
              "https://www.youtube.com/watch?v=_BtzXojuM1o",
              "https://www.youtube.com/watch?v=b881nOem4vg",
              "https://www.youtube.com/watch?v=8rZRYPoerPw",
              "https://www.youtube.com/watch?v=G7sRfdAq4M8",
              "https://www.youtube.com/watch?v=eK8gXP3pImU",
              "https://www.youtube.com/watch?v=-Py2zI29THg",
              "https://www.youtube.com/watch?v=P0UYC8S4kUI",
              "https://www.youtube.com/watch?v=3t4eug8ARcs",
              "https://www.youtube.com/watch?v=DN2KGkJBq9c",
              "https://www.youtube.com/watch?v=AMGRQR_ANCU",
              "https://www.youtube.com/watch?v=jQHj1_q8fSw",
              "https://www.youtube.com/watch?v=ulXdXTkIkAM",
              "https://www.youtube.com/watch?v=dHjWVlfNraM",
              "https://www.youtube.com/watch?v=8JHXkkrJ1ZU",
              "https://www.youtube.com/watch?v=EAQDQbeCTdk",
              "https://www.youtube.com/watch?v=BVgemK1Y2wA",
              "https://www.youtube.com/watch?v=63rtI9XqUps",
              "https://www.youtube.com/watch?v=3CPfF1UcYKU",
              "https://www.youtube.com/watch?v=VzyXhzSg4S0",
              "https://www.youtube.com/watch?v=9qVCfiuPGZ0",
              "https://www.youtube.com/watch?v=2usVJlpm73I",
              "https://www.youtube.com/watch?v=nUb7xfkc0Ac",
              "https://www.youtube.com/watch?v=rcDXQ-5H8mk",
              "https://www.youtube.com/watch?v=EwSHKuSxX_8",
              "https://www.youtube.com/watch?v=RxV06Oj5sMc",
              "https://www.youtube.com/watch?v=SdsrCuCuh1U",
              "https://www.youtube.com/watch?v=LrwYAC_4ThY",
              "https://www.youtube.com/watch?v=8ZGK9kz6cug",
              "https://www.youtube.com/watch?v=xS-gdFgZel0",
              "https://www.youtube.com/watch?v=IBNNbzStDLE",
              "https://www.youtube.com/watch?v=NxAvWfs92U4",
              "https://www.youtube.com/watch?v=iXdMpXMuEGI",
              "https://www.youtube.com/watch?v=8NLzuURxFwY",
              "https://www.youtube.com/watch?v=J2nccNaCx3o",
              "https://www.youtube.com/watch?v=tfItlGfPHyo",
              "https://www.youtube.com/watch?v=8eEoWQ_KznM",
              "https://www.youtube.com/watch?v=9al54opqgt8",
              "https://www.youtube.com/watch?v=iafy75CsYWE",
              "https://www.youtube.com/watch?v=XTCnlKqjCCM",
              "https://www.youtube.com/watch?v=ecMYbfbTE-w",
              "https://www.youtube.com/watch?v=cu_YZFINPN0",
              "https://www.youtube.com/watch?v=pdX74x3xiMk",
              "https://www.youtube.com/watch?v=_39hCnqbNXM",
              "https://www.youtube.com/watch?v=g550H4e5FCY",
              "https://www.youtube.com/watch?v=Fr5EMXZaujc",
              "https://www.youtube.com/watch?v=Ee6CHn0MRKE",
              "https://www.youtube.com/watch?v=TxhESW6YtOg",
              "https://www.youtube.com/watch?v=wAygj3fIOcc",
              "https://www.youtube.com/watch?v=LB_WoV071vc",
              "https://www.youtube.com/watch?v=52R61aSWHg0",
              "https://www.youtube.com/watch?v=fRQq4_ry9-Q",
              "https://www.youtube.com/watch?v=uyJTwljKSJ4",
              "https://www.youtube.com/watch?v=sVVKpRvuNG0",
              "https://www.youtube.com/watch?v=tfAJDST3cjo",
              "https://www.youtube.com/watch?v=RIBeeW1DSZg",
              "https://www.youtube.com/watch?v=DxnDkDwK3JA",
              "https://www.youtube.com/watch?v=Iin29KFE4So",
              "https://www.youtube.com/watch?v=F5oqJ5t-pa4",
              "https://www.youtube.com/watch?v=YINWvIWF7F8",
              "https://www.youtube.com/watch?v=E626-DiQgRs",
              "https://www.youtube.com/watch?v=k1jaDh97Q_g",
              "https://www.youtube.com/watch?v=ufgY237M5KQ",
              "https://www.youtube.com/watch?v=WI8j3UlR-SE",
              "https://www.youtube.com/watch?v=0HSJx3CHZJ4",
              "https://www.youtube.com/watch?v=GAegAHnfkMs",
              "https://www.youtube.com/watch?v=N6IhkTjWrd4",
              "https://www.youtube.com/watch?v=pL2YfC-22Uc",
              "https://www.youtube.com/watch?v=v1U626EbtSw",
              "https://www.youtube.com/watch?v=ZbLirQuT9uU",
              "https://www.youtube.com/watch?v=SQX22VVmRPs",
              "https://www.youtube.com/watch?v=ZZx3mYNk2wg",
              "https://www.youtube.com/watch?v=G0RikmNonoU",
              "https://www.youtube.com/watch?v=K9zIjUeI32k",
              "https://www.youtube.com/watch?v=dMgyy95uJUg",
              "https://www.youtube.com/watch?v=Ec6btKP4qfg",
              "https://www.youtube.com/watch?v=FWXT-IzgbP0",
              "https://www.youtube.com/watch?v=XlvD5_0FVSc",
              "https://www.youtube.com/watch?v=Ep1jIhHdf2A",
              "https://www.youtube.com/watch?v=8CykJ3NgBQs",
              "https://www.youtube.com/watch?v=kubaJtXz0c8",
              "https://www.youtube.com/watch?v=8AUljAd_AyE",
              "https://www.youtube.com/watch?v=QIaAleG0Eb4",
              "https://www.youtube.com/watch?v=CCsbSq9wlyI",
              "https://www.youtube.com/watch?v=IawY86XveQE",
              "https://www.youtube.com/watch?v=_psIWtPBHzA",
              "https://www.youtube.com/watch?v=DyaVgHGssos",
              "https://www.youtube.com/watch?v=T1xqwVvtcf8",
              "https://www.youtube.com/watch?v=LcgHlrtacJk",
              "https://www.youtube.com/watch?v=3gcCKvKzAW0",
              "https://www.youtube.com/watch?v=MR8jQZLcHKM",
              "https://www.youtube.com/watch?v=_MR1Dp8-F8w",
              "https://www.youtube.com/watch?v=j8Rf6hXXmUQ",
              "https://www.youtube.com/watch?v=p9938IIEhXU",
              "https://www.youtube.com/watch?v=N7DAqKuSCsk",
              "https://www.youtube.com/watch?v=VrLVUfB_t_U",
              "https://www.youtube.com/watch?v=OmMIOZtM1ks",
              "https://www.youtube.com/watch?v=H5fiVnbHIf4",
              "https://www.youtube.com/watch?v=x5mJRp8f6Ok",
              "https://www.youtube.com/watch?v=_DwG8fukuj4",
              "https://www.youtube.com/watch?v=DFNTKiOB7t0",
              "https://www.youtube.com/watch?v=4BXZuQyAtIA",
              "https://www.youtube.com/watch?v=WSP07nOjDvo",
              "https://www.youtube.com/watch?v=NIVNfI0RN2k",
              "https://www.youtube.com/watch?v=hODlmGK7pl8",
              "https://www.youtube.com/watch?v=Fp7D5D8Bqjc",
              "https://www.youtube.com/watch?v=kvAf-Xouj8s",
              "https://www.youtube.com/watch?v=mril0zFVJXQ",
              "https://www.youtube.com/watch?v=C1XuwHLacao",
              "https://www.youtube.com/watch?v=1WIECGg71WY",
              "https://www.youtube.com/watch?v=Bv9ry123zck",
              "https://www.youtube.com/watch?v=PUNKqLkELbQ",
              "https://www.youtube.com/watch?v=5JyanLmejrw",
              "https://www.youtube.com/watch?v=CFbo_nBdBco",
              "https://www.youtube.com/watch?v=Gbh9ippmNWc",
              "https://www.youtube.com/watch?v=DyfGzKOwtYU",
              "https://www.youtube.com/watch?v=9YRgHikdcqs",
              "https://www.youtube.com/watch?v=FYKoU0sb9ks",
              "https://www.youtube.com/watch?v=Zs7N7W8VvbI",
              "https://www.youtube.com/watch?v=FfaEbqmvKQA",
              "https://www.youtube.com/watch?v=2uszSnvzBEU",
              "https://www.youtube.com/watch?v=WQ9AH2S8B6Y",
              "https://www.youtube.com/watch?v=d5VXZGinKSk",
              "https://www.youtube.com/watch?v=a99sO7pogXA",
              "https://www.youtube.com/watch?v=0El-DqrCTZM",
              "https://www.youtube.com/watch?v=jg4e8W44_E4",
              "https://www.youtube.com/watch?v=S23AOeGP_Os",
              "https://www.youtube.com/watch?v=Ic_wFYu8xVs",
              "https://www.youtube.com/watch?v=JrkimXqnCLw",
              "https://www.youtube.com/watch?v=dbvr-L5rxdg",
              "https://www.youtube.com/watch?v=REIP2mf6sIQ",
              "https://www.youtube.com/watch?v=KbYejyiRsFw",
              "https://www.youtube.com/watch?v=-DPthKuQGyQ",
              "https://www.youtube.com/watch?v=WzjIMuf-yuo",
              "https://www.youtube.com/watch?v=4GgJ6EgAmFg",
              "https://www.youtube.com/watch?v=QghXDDJtJeQ",
              "https://www.youtube.com/watch?v=RQL_0MMbxkc",
              "https://www.youtube.com/watch?v=SPSvosj6Snc",
              "https://www.youtube.com/watch?v=E8C06X-v0_A",
              "https://www.youtube.com/watch?v=CwkhvFlNFp0",
              "https://www.youtube.com/watch?v=c0_IjpLnJ1w",
              "https://www.youtube.com/watch?v=g0SiqNll1tc",
              "https://www.youtube.com/watch?v=Om1YKafUKyI",
              "https://www.youtube.com/watch?v=qGvFAl5CK_c",
              "https://www.youtube.com/watch?v=HALbtyDUjp0",
              "https://www.youtube.com/watch?v=c6ndD5kTkP4",
              "https://www.youtube.com/watch?v=qQZRTBRJbl4",
              "https://www.youtube.com/watch?v=ugxgSIGIHrg",
              "https://www.youtube.com/watch?v=ylehgnMC1gw",
              "https://www.youtube.com/watch?v=ZcJGFZt-NO4",
              "https://www.youtube.com/watch?v=4fwZM6cqyzk",
              "https://www.youtube.com/watch?v=kkq8ruV8_Jw",
              "https://www.youtube.com/watch?v=tYd_CYpNpeY",
              "https://www.youtube.com/watch?v=abXVQZlFPJg",
              "https://www.youtube.com/watch?v=XCiBaFp8L_M",
              "https://www.youtube.com/watch?v=12K_aP1KPFk",
              "https://www.youtube.com/watch?v=MZ6GCH2nLy0",
              "https://www.youtube.com/watch?v=xQXFWrNmTHc",
              "https://www.youtube.com/watch?v=qHPaHMvsXLk",
              "https://www.youtube.com/watch?v=0CKRGsLZh6Y",
              "https://www.youtube.com/watch?v=Qgl_l0H7Qgc",
              "https://www.youtube.com/watch?v=xh6V4sEeUYs",
              "https://www.youtube.com/watch?v=i1pGInNc-hg",
              "https://www.youtube.com/watch?v=yQIl0HyqlYg",
              "https://www.youtube.com/watch?v=sMkHKMsBEl8",
              "https://www.youtube.com/watch?v=xx8dOAwRFs4",
              "https://www.youtube.com/watch?v=lY0CaQaxLHE",
              "https://www.youtube.com/watch?v=DxX6XLEdcAw",
              "https://www.youtube.com/watch?v=xTAfyc06ZxQ",
              "https://www.youtube.com/watch?v=046-DygKrhc",
              "https://www.youtube.com/watch?v=lyk_HloXz-E",
              "https://www.youtube.com/watch?v=HsgZM2TXXy4",
              "https://www.youtube.com/watch?v=PoG14wRRQmM",
              "https://www.youtube.com/watch?v=UeQu19VChjE",
              "https://www.youtube.com/watch?v=WBk7mGb7TKw",
              "https://www.youtube.com/watch?v=nUKUzpRgdbY",
              "https://www.youtube.com/watch?v=_Gnke2x3vT8",
              "https://www.youtube.com/watch?v=QvnmfBqdVIQ",
              "https://www.youtube.com/watch?v=1Q15fgz-lUk",
              "https://www.youtube.com/watch?v=scIVIhChL1I",
              "https://www.youtube.com/watch?v=iubb3eFBQ9U",
              "https://www.youtube.com/watch?v=qm1hDJrIYwE",
              "https://www.youtube.com/watch?v=vEzftaDL7fM",
              "https://www.youtube.com/watch?v=-8nn8hb0H8o",
              "https://www.youtube.com/watch?v=kr4nOru3JZU",
              "https://www.youtube.com/watch?v=6ZQYALZqZNQ",
              "https://www.youtube.com/watch?v=twppI9Eizp8",
              "https://www.youtube.com/watch?v=M-OMq4QsPfY",
              "https://www.youtube.com/watch?v=7eyYNNUojEc",
              "https://www.youtube.com/watch?v=WiTQxNaKAYA",
              "https://www.youtube.com/watch?v=yVBtcAEHLfU",
              "https://www.youtube.com/watch?v=mpmni1vZiAM",
              "https://www.youtube.com/watch?v=6qiYcyhI158",
              "https://www.youtube.com/watch?v=dWzX3hBYxdk",
              "https://www.youtube.com/watch?v=FwOsoeOvZzo",
              "https://www.youtube.com/watch?v=v8r_AU_TlPg",
              "https://www.youtube.com/watch?v=uZ2d79NFx2w",
              "https://www.youtube.com/watch?v=RszgzH_2A9k",
              "https://www.youtube.com/watch?v=Czo2rIai5u0",
              "https://www.youtube.com/watch?v=LZUs6nawHAk",
              "https://www.youtube.com/watch?v=bg5d5BFANVU",
              "https://www.youtube.com/watch?v=SwMODT8m4Ls",
              "https://www.youtube.com/watch?v=0m25oTKMv1Y",
              "https://www.youtube.com/watch?v=ypK7h3NKe1E",
              "https://www.youtube.com/watch?v=hBlwfG6IBLg",
              "https://www.youtube.com/watch?v=QrHlwgmMTq4",
              "https://www.youtube.com/watch?v=BqFVtlQa-2w",
              "https://www.youtube.com/watch?v=JgAKv1Zlgcw",
              "https://www.youtube.com/watch?v=Pwr_yzR4kA4",
              "https://www.youtube.com/watch?v=BGcDUybbTW0",
              "https://www.youtube.com/watch?v=lxMwyxvSqgk",
              "https://www.youtube.com/watch?v=ePm_N6RgLfk",
              "https://www.youtube.com/watch?v=Vr3FJLxpdrU",
              "https://www.youtube.com/watch?v=dxtz2POUTJE",
              "https://www.youtube.com/watch?v=bRZwzy0xvhM",
              "https://www.youtube.com/watch?v=62nNz3mFr6U",
              "https://www.youtube.com/watch?v=LR5bYxC4syI",
              "https://www.youtube.com/watch?v=TFP6SvWPOQc",
              "https://www.youtube.com/watch?v=7Siv2NNCFag",
              "https://www.youtube.com/watch?v=BG-cUpnNmPM",
              "https://www.youtube.com/watch?v=SxfgHdfKjQA",
              "https://www.youtube.com/watch?v=m9h6qyWLscs",
              "https://www.youtube.com/watch?v=k3rJs_ioTHc",
              "https://www.youtube.com/watch?v=gaZmZjBtgAM",
              "https://www.youtube.com/watch?v=b-4U_s4e50o",
              "https://www.youtube.com/watch?v=TnDCxw0y6YM",
              "https://www.youtube.com/watch?v=DWiCaDPM7Hk",
              "https://www.youtube.com/watch?v=O7TSo_up1Dw",
              "https://www.youtube.com/watch?v=LX2cU27kUUc",
              "https://www.youtube.com/watch?v=Qi3m9sD5w-A",
              "https://www.youtube.com/watch?v=oqSThC47C4k",
              "https://www.youtube.com/watch?v=vAeMmSRdQYY",
              "https://www.youtube.com/watch?v=sKfgz6JLQRI",
              "https://www.youtube.com/watch?v=Bdn3u2OHvKE",
              "https://www.youtube.com/watch?v=QBd2zraOe2k",
              "https://www.youtube.com/watch?v=HPuo0R7ijJQ",
              "https://www.youtube.com/watch?v=Tf1jk27bkqg",
              "https://www.youtube.com/watch?v=rHgKLIYcZOI",
              "https://www.youtube.com/watch?v=VD009jiZreo",
              "https://www.youtube.com/watch?v=OSUvXC1pACA",
              "https://www.youtube.com/watch?v=ZbBHnod_Mew",
              "https://www.youtube.com/watch?v=kCp5yYjo9zE",
              "https://www.youtube.com/watch?v=V9RLc9EX1so",
              "https://www.youtube.com/watch?v=AtbaYUYTawg",
              "https://www.youtube.com/watch?v=pi4SvKZsNrg",
              "https://www.youtube.com/watch?v=q1eor6oIuUo",
              "https://www.youtube.com/watch?v=r-j0vE8rHYE",
              "https://www.youtube.com/watch?v=Mt9Rn2Ek0SU",
              "https://www.youtube.com/watch?v=sveNLj1Lb0s",
              "https://www.youtube.com/watch?v=LzKMQByFSLc",
              "https://www.youtube.com/watch?v=j_Cy891cmIY",
              "https://www.youtube.com/watch?v=DjQl4J-jePc",
              "https://www.youtube.com/watch?v=KoZ61FujkRk",
              "https://www.youtube.com/watch?v=7jJhHtegjto",
              "https://www.youtube.com/watch?v=PTyB6_Kt_5A",
              "https://www.youtube.com/watch?v=RiY-sHz-whw",
              "https://www.youtube.com/watch?v=HmZ4iK1T1bg",
              "https://www.youtube.com/watch?v=BimpNou0orc",
              "https://www.youtube.com/watch?v=xrf6I_5vX64",
              "https://www.youtube.com/watch?v=KMaQYdTJul0",
              "https://www.youtube.com/watch?v=08YugQce9OA",
              "https://www.youtube.com/watch?v=iQVgAVVXe6o",
              "https://www.youtube.com/watch?v=Pv_-OU4Dluo",
              "https://www.youtube.com/watch?v=PyLjnVJVM1s",
              "https://www.youtube.com/watch?v=r-SCyD7f_zI",
              "https://www.youtube.com/watch?v=NxxNu9Cek1E",
              "https://www.youtube.com/watch?v=5JZ8E7B4FAY",
              "https://www.youtube.com/watch?v=PIJTu8z0-_U",
              "https://www.youtube.com/watch?v=QrONohBedtk",
              "https://www.youtube.com/watch?v=G1mZutobxDU",
              "https://www.youtube.com/watch?v=R1QN_0fcZ_8",
              "https://www.youtube.com/watch?v=KiTkSZy79cw",
              "https://www.youtube.com/watch?v=vcbkvYDP5a8",
              "https://www.youtube.com/watch?v=ERIToctYUcQ",
              "https://www.youtube.com/watch?v=Dl1gFBNa0Ik",
              "https://www.youtube.com/watch?v=v5RJf_V0LYA",
              "https://www.youtube.com/watch?v=9z53qVQjasU",
              "https://www.youtube.com/watch?v=SYrOiQs3X2U",
              "https://www.youtube.com/watch?v=NjgxXcBfIII",
              "https://www.youtube.com/watch?v=kjW4H3fKi8o",
              "https://www.youtube.com/watch?v=dEuBykX5_B4",
              "https://www.youtube.com/watch?v=eFlJy0cPbsY",
              "https://www.youtube.com/watch?v=JGXdi7XcQi8",
              "https://www.youtube.com/watch?v=PpfOH_uBKCw",
              "https://www.youtube.com/watch?v=Q39xQUlTGew",
              "https://www.youtube.com/watch?v=6F_rmZ1nXFQ",
              "https://www.youtube.com/watch?v=2Zu3ppq3n8I",
              "https://www.youtube.com/watch?v=zTDgziJC-q8",
              "https://www.youtube.com/watch?v=-kkvqr1wSwA",
              "https://www.youtube.com/watch?v=EX52BuZxpQM",
              "https://www.youtube.com/watch?v=8CA6ZNXgI-Y",
              "https://www.youtube.com/watch?v=PPhSmZ6w9WY",
              "https://www.youtube.com/watch?v=zaT4JorVUz0",
              "https://www.youtube.com/watch?v=a-gPuw6JsxQ",
              "https://www.youtube.com/watch?v=iQZknlJjaj4",
              "https://www.youtube.com/watch?v=PLQrPqYlPmI",
              "https://www.youtube.com/watch?v=NLPSHwDUYrY",
              "https://www.youtube.com/watch?v=jFvVtB10B1I",
              "https://www.youtube.com/watch?v=nv28Cp-ILJ0",
              "https://www.youtube.com/watch?v=6Oj4qvCR6ow",
              "https://www.youtube.com/watch?v=7MBawzone30",
              "https://www.youtube.com/watch?v=6ThH8IpsqAA",
              "https://www.youtube.com/watch?v=wZlHLHnZSRg",
              "https://www.youtube.com/watch?v=pw9_xmbFi6E",
              "https://www.youtube.com/watch?v=8T_dP7Oq620",
              "https://www.youtube.com/watch?v=lLQQjwuqdeg",
              "https://www.youtube.com/watch?v=XWtscd-IoDU",
              "https://www.youtube.com/watch?v=CXChim2gOzs",
              "https://www.youtube.com/watch?v=-l-aajUS_Ik",
              "https://www.youtube.com/watch?v=pnbRXo1q-nE",
              "https://www.youtube.com/watch?v=y30ATrKpwpU",
              "https://www.youtube.com/watch?v=LDOa7UdfcMQ",
              "https://www.youtube.com/watch?v=HhFZfWLl-P0",
              "https://www.youtube.com/watch?v=ncWuFOO3lxM",
              "https://www.youtube.com/watch?v=ogPT-Py-ss0",
              "https://www.youtube.com/watch?v=-QJS6i1bhG4",
              "https://www.youtube.com/watch?v=a7oj0REQzpE",
              "https://www.youtube.com/watch?v=GJm-FOMeG4E",
              "https://www.youtube.com/watch?v=_w0vk7lFoqc",
              "https://www.youtube.com/watch?v=gMn0MDl4vkc",
              "https://www.youtube.com/watch?v=4BUsCLPMQtk",
              "https://www.youtube.com/watch?v=jz92oOkJFNA",
              "https://www.youtube.com/watch?v=Yl2VeN1Zeu8",
              "https://www.youtube.com/watch?v=RR0sQeDAxgk",
              "https://www.youtube.com/watch?v=tcP9c6SnGQs",
              "https://www.youtube.com/watch?v=ZOn0L42cyFE",
              "https://www.youtube.com/watch?v=5uftqyvUKSc",
              "https://www.youtube.com/watch?v=8D9XPDNY3Mk",
              "https://www.youtube.com/watch?v=r72f0ZZusT0",
              "https://www.youtube.com/watch?v=2GvqQvohP2k",
              "https://www.youtube.com/watch?v=8MMzeeHNjIw",
              "https://www.youtube.com/watch?v=mOEFTX9DAEw",
              "https://www.youtube.com/watch?v=yscrBkfPRyc",
              "https://www.youtube.com/watch?v=dBOzdoIsOEI",
              "https://www.youtube.com/watch?v=efPZ5uSDeuI",
              "https://www.youtube.com/watch?v=ON1QGqB6vxg",
              "https://www.youtube.com/watch?v=ohQheheySDw",
              "https://www.youtube.com/watch?v=a20C08qmC_o",
              "https://www.youtube.com/watch?v=7ehfXmO42h8",
              "https://www.youtube.com/watch?v=ANsHXbIoA6U",
              "https://www.youtube.com/watch?v=xaAthgG0o8o",
              "https://www.youtube.com/watch?v=9hCrhllI0ck",
              "https://www.youtube.com/watch?v=gf7j2fumz70",
              "https://www.youtube.com/watch?v=guqs0uXFpiU",
              "https://www.youtube.com/watch?v=PqXRrKHU74s",
              "https://www.youtube.com/watch?v=bF3WAOBejqg",
              "https://www.youtube.com/watch?v=0Ycwm0Ybzh4",
              "https://www.youtube.com/watch?v=yCNcbkLFTFs",
              "https://www.youtube.com/watch?v=hzwykQ7KSRE",
              "https://www.youtube.com/watch?v=oH_V1WipnmE",
              "https://www.youtube.com/watch?v=JaAbYkyo2pM",
              "https://www.youtube.com/watch?v=SsA7rZ8kczM",
              "https://www.youtube.com/watch?v=AWnvUSWvARU",
              "https://www.youtube.com/watch?v=-KfG8kH-r3Y",
              "https://www.youtube.com/watch?v=KtZai86htng",
              "https://www.youtube.com/watch?v=PUB0TaZ7bhA",
              "https://www.youtube.com/watch?v=JrWJnwCMlP0",
              "https://www.youtube.com/watch?v=yNO02qfMSwI",
              "https://www.youtube.com/watch?v=GiCojsAWRj0",
              "https://www.youtube.com/watch?v=GUQJ7zMoSCM",
              "https://www.youtube.com/watch?v=zn04GXtk1n0",
              "https://www.youtube.com/watch?v=VodTgBu6jd0",
              "https://www.youtube.com/watch?v=EwamczIUQ8A",
              "https://www.youtube.com/watch?v=V_RfR3zyoQc",
              "https://www.youtube.com/watch?v=H_5OZ_7WzQ0",
              "https://www.youtube.com/watch?v=YsZnj_nCrNc",
              "https://www.youtube.com/watch?v=K09iG81bDNU",
              "https://www.youtube.com/watch?v=pAsBVL3t0lQ",
              "https://www.youtube.com/watch?v=tZUCLOahbCc",
              "https://www.youtube.com/watch?v=IAPiHmXe1cY",
              "https://www.youtube.com/watch?v=Z6cnnNUEjz0",
              "https://www.youtube.com/watch?v=z4fzhBhZ9kY",
              "https://www.youtube.com/watch?v=JfmFUhRKf4M",
              "https://www.youtube.com/watch?v=DRpYWDGTbIQ",
              "https://www.youtube.com/watch?v=cZnE86rtYtk",
              "https://www.youtube.com/watch?v=-Q6o0b5BTYQ",
              "https://www.youtube.com/watch?v=BpZV0SPUeGc",
              "https://www.youtube.com/watch?v=2n4tSypW2DU",
              "https://www.youtube.com/watch?v=CXMEWxkvP9Q",
              "https://www.youtube.com/watch?v=AtNHtiIKcp0",
              "https://www.youtube.com/watch?v=ZCAMPw1HHqI",
              "https://www.youtube.com/watch?v=Jud0V6BVr14",
              "https://www.youtube.com/watch?v=lEdJThyxz20",
              "https://www.youtube.com/watch?v=GqqbYiXM3dA",
              "https://www.youtube.com/watch?v=m0evXC5hXYw",
              "https://www.youtube.com/watch?v=q0vX8PAt_uo",
              "https://www.youtube.com/watch?v=31Htd9f843k",
              "https://www.youtube.com/watch?v=qM2YwnFLr1k",
              "https://www.youtube.com/watch?v=bj01D-_jsM4",
              "https://www.youtube.com/watch?v=LR9ZTZIKgGM",
              "https://www.youtube.com/watch?v=MSxV5ZuTH2o",
              "https://www.youtube.com/watch?v=DgfEcWx_MXE",
              "https://www.youtube.com/watch?v=HrHSd2xIDpU",
              "https://www.youtube.com/watch?v=NUuaxb7iPL4",
              "https://www.youtube.com/watch?v=kIIERDdhJRg",
              "https://www.youtube.com/watch?v=QJz8daAk300",
              "https://www.youtube.com/watch?v=8c2dyb-3Wdk",
              "https://www.youtube.com/watch?v=y0m4gjod_s4",
              "https://www.youtube.com/watch?v=78IZoGj7Fno",
              "https://www.youtube.com/watch?v=Iz6HhyN-6lM",
              "https://www.youtube.com/watch?v=_HmHkUUQJIY",
              "https://www.youtube.com/watch?v=Pcsik11122Y",
              "https://www.youtube.com/watch?v=RfYF7LBnaHY",
              "https://www.youtube.com/watch?v=ZN72jF53gEE"
            ],
            "notes": [
              "Watch the embedded lecture videos above and take notes on the key concepts for Work and Energy, Kinetic Energy, Power."
            ],
            "key": [
              "Core principles and worked examples for Work and Energy, Kinetic Energy, Power"
            ]
          },
          {
            "id": "3.2",
            "title": "Momentum and Impulse",
            "mins": 25,
            "videos": [
              "https://www.youtube.com/playlist?list=PL0o_zxa4K1BU6wPPLDsoTj1_wEf0LSNeR",
              "https://www.youtube.com/playlist?list=PL5MCSdEWewJFlHnvQ_jByEu-OUUFl8x_0"
            ],
            "notes": [
              "Watch the embedded lecture videos above and take notes on the key concepts for Momentum and Impulse."
            ],
            "key": [
              "Core principles and worked examples for Momentum and Impulse"
            ]
          },
          {
            "id": "3.3",
            "title": "Principle of Conservation of Energy & Elastic Collisions",
            "mins": 25,
            "videos": [
              "https://www.youtube.com/playlist?list=PL0o_zxa4K1BU6wPPLDsoTj1_wEf0LSNeR",
              "https://www.youtube.com/playlist?list=PL5MCSdEWewJFlHnvQ_jByEu-OUUFl8x_0"
            ],
            "notes": [
              "Watch the embedded lecture videos above and take notes on the key concepts for Principle of Conservation of Energy & Elastic Collisions."
            ],
            "key": [
              "Core principles and worked examples for Principle of Conservation of Energy & Elastic Collisions"
            ]
          }
        ]
      },
      {
        "title": "Rotational Motion, Oscillations & Gravitation",
        "subs": [
          {
            "id": "4.1",
            "title": "Angular Velocity, Acceleration & Energy in Rotational Motion",
            "mins": 25,
            "videos": [
              "https://www.youtube.com/playlist?list=PL3LDyy4TlHrPo-LZhuabKRrR5hMApany-",
              "https://www.youtube.com/playlist?list=PL5MCSdEWewJFlHnvQ_jByEu-OUUFl8x_0"
            ],
            "notes": [
              "Watch the embedded lecture videos above and take notes on the key concepts for Angular Velocity, Acceleration & Energy in Rotational Motion."
            ],
            "key": [
              "Core principles and worked examples for Angular Velocity, Acceleration & Energy in Rotational Motion"
            ]
          },
          {
            "id": "4.2",
            "title": "Rotational Dynamics and Angular Momentum",
            "mins": 25,
            "videos": [
              "https://www.youtube.com/playlist?list=PL3LDyy4TlHrPo-LZhuabKRrR5hMApany-",
              "https://www.youtube.com/playlist?list=PL5MCSdEWewJFlHnvQ_jByEu-OUUFl8x_0"
            ],
            "notes": [
              "Watch the embedded lecture videos above and take notes on the key concepts for Rotational Dynamics and Angular Momentum."
            ],
            "key": [
              "Core principles and worked examples for Rotational Dynamics and Angular Momentum"
            ]
          },
          {
            "id": "4.3",
            "title": "Parallel Axis Theorem, Torque & Rotation about a Moving Axis",
            "mins": 25,
            "videos": [
              "https://www.youtube.com/playlist?list=PL3LDyy4TlHrPo-LZhuabKRrR5hMApany-",
              "https://www.youtube.com/playlist?list=PL5MCSdEWewJFlHnvQ_jByEu-OUUFl8x_0"
            ],
            "notes": [
              "Watch the embedded lecture videos above and take notes on the key concepts for Parallel Axis Theorem, Torque & Rotation about a Moving Axis."
            ],
            "key": [
              "Core principles and worked examples for Parallel Axis Theorem, Torque & Rotation about a Moving Axis"
            ]
          },
          {
            "id": "4.4",
            "title": "Simple Harmonic Motion and the Simple Pendulum",
            "mins": 25,
            "videos": [
              "https://www.youtube.com/playlist?list=PL0o_zxa4K1BU6wPPLDsoTj1_wEf0LSNeR",
              "https://www.youtube.com/playlist?list=PL5MCSdEWewJFlHnvQ_jByEu-OUUFl8x_0"
            ],
            "notes": [
              "Watch the embedded lecture videos above and take notes on the key concepts for Simple Harmonic Motion and the Simple Pendulum."
            ],
            "key": [
              "Core principles and worked examples for Simple Harmonic Motion and the Simple Pendulum"
            ]
          },
          {
            "id": "4.5",
            "title": "Damped Oscillation, Forced Oscillation and Resonance",
            "mins": 25,
            "videos": [
              "https://www.youtube.com/playlist?list=PLuRfL8alk4ToX_yLpZXv49RsfyMcbvyfI",
              "https://www.youtube.com/playlist?list=PL5MCSdEWewJFlHnvQ_jByEu-OUUFl8x_0"
            ],
            "notes": [
              "Watch the embedded lecture videos above and take notes on the key concepts for Damped Oscillation, Forced Oscillation and Resonance."
            ],
            "key": [
              "Core principles and worked examples for Damped Oscillation, Forced Oscillation and Resonance"
            ]
          },
          {
            "id": "4.6",
            "title": "Universal Gravitation & Gravitational Potential Energy",
            "mins": 25,
            "videos": [
              "https://www.youtube.com/playlist?list=PLPyapQSxH6mZlb_U88S7nLLSCNW87FTHo",
              "https://www.youtube.com/playlist?list=PL5MCSdEWewJFlHnvQ_jByEu-OUUFl8x_0"
            ],
            "notes": [
              "Watch the embedded lecture videos above and take notes on the key concepts for Universal Gravitation & Gravitational Potential Energy."
            ],
            "key": [
              "Core principles and worked examples for Universal Gravitation & Gravitational Potential Energy"
            ]
          }
        ]
      },
      {
        "title": "Additional Topics",
        "subs": [
          {
            "id": "5.1",
            "title": "Vectors: Definition, Vector Addition and Product",
            "mins": 20,
            "videos": [
              "https://www.youtube.com/watch?v=Rz_ycLvLhEU",
              "https://www.youtube.com/watch?v=m5-4J6lyttM",
              "https://www.youtube.com/watch?v=O_1WXr9VBkM",
              "https://www.youtube.com/watch?v=X1OxI7Po2vM",
              "https://www.youtube.com/watch?v=B9Kpv6CnSng",
              "https://www.youtube.com/watch?v=ogOzvX8mXc8",
              "https://www.youtube.com/watch?v=Rvi0O4E9Ees",
              "https://www.youtube.com/watch?v=i54mJGGlBjQ",
              "https://www.youtube.com/watch?v=P1vs9ahEEuA",
              "https://www.youtube.com/watch?v=J6eHvHEY4aU",
              "https://www.youtube.com/watch?v=NOfakqnsRAo",
              "https://www.youtube.com/watch?v=wgwQRArmecA",
              "https://www.youtube.com/watch?v=4WBT8UoUL-g",
              "https://www.youtube.com/watch?v=FLi1T90_VR4",
              "https://www.youtube.com/watch?v=I3RBcuqPS4g",
              "https://www.youtube.com/watch?v=RU4_73mY_OU",
              "https://www.youtube.com/watch?v=gjMYmNeJH6o",
              "https://www.youtube.com/watch?v=6hM-S3k09Oo",
              "https://www.youtube.com/watch?v=Ccgp904iFyc",
              "https://www.youtube.com/watch?v=da9fxmpOpYs",
              "https://www.youtube.com/watch?v=q9FRPTFOLRE",
              "https://www.youtube.com/watch?v=ziRmnGCWHzU",
              "https://www.youtube.com/watch?v=6DlcLT2CKAA",
              "https://www.youtube.com/watch?v=xRU_5Bc1sUY",
              "https://www.youtube.com/watch?v=DPOHtS0qNvw",
              "https://www.youtube.com/watch?v=UVIg9racjKo",
              "https://www.youtube.com/watch?v=4VwDk4i4Qhw",
              "https://www.youtube.com/watch?v=8clZOuQ3WC0",
              "https://www.youtube.com/watch?v=LuRPUu0JtKY",
              "https://www.youtube.com/watch?v=dyAqRTshp84",
              "https://www.youtube.com/watch?v=UmjGXcEIjDw",
              "https://www.youtube.com/watch?v=mCm40ZrwJO4",
              "https://www.youtube.com/watch?v=Ganjhtnno48",
              "https://www.youtube.com/watch?v=y0JcloGRnsA",
              "https://www.youtube.com/watch?v=OzfKdUBUVXA",
              "https://www.youtube.com/watch?v=BYalndCov2Y",
              "https://www.youtube.com/watch?v=X0XZRt4LpUI",
              "https://www.youtube.com/watch?v=HNKAFfICkdc",
              "https://www.youtube.com/watch?v=gX5n-oEtLBo",
              "https://www.youtube.com/watch?v=nYJ_42x7Wqs",
              "https://www.youtube.com/watch?v=tz3sF3mgeSA",
              "https://www.youtube.com/watch?v=W7qNLRo1OyE",
              "https://www.youtube.com/watch?v=bevhQ_Az76k",
              "https://www.youtube.com/watch?v=x2avI1-3tOM",
              "https://www.youtube.com/watch?v=8-8lr7KdI_4",
              "https://www.youtube.com/watch?v=g-VikPq9nyM",
              "https://www.youtube.com/watch?v=EV7PJWw1uro",
              "https://www.youtube.com/watch?v=KoYZZSP6pqo",
              "https://www.youtube.com/watch?v=mNhnXTgDceQ",
              "https://www.youtube.com/watch?v=zfxkyPOrok8",
              "https://www.youtube.com/watch?v=btvrNvO5oCc",
              "https://www.youtube.com/watch?v=oDZU7-T5dxM",
              "https://www.youtube.com/watch?v=FHt75CBstWo",
              "https://www.youtube.com/watch?v=K69DiBQGv5s",
              "https://www.youtube.com/watch?v=dACEeSIWLO4",
              "https://www.youtube.com/watch?v=FNHAI0MHcIY",
              "https://www.youtube.com/watch?v=aoEKmda79Fg",
              "https://www.youtube.com/watch?v=wssjBzOALHE",
              "https://www.youtube.com/watch?v=FDOIXd1BerU",
              "https://www.youtube.com/watch?v=QLbZO9XaPWM",
              "https://www.youtube.com/watch?v=Ol7IN671-80",
              "https://www.youtube.com/watch?v=ol7K6mMAoPI",
              "https://www.youtube.com/watch?v=8Xtw-pBNJAk",
              "https://www.youtube.com/watch?v=n9oWlYfzScU",
              "https://www.youtube.com/watch?v=HjJupSZmYW0",
              "https://www.youtube.com/watch?v=sCwlo00JYJ8",
              "https://www.youtube.com/watch?v=AuHMauZOOho",
              "https://www.youtube.com/watch?v=34660BtZrzU",
              "https://www.youtube.com/watch?v=cFlt1tPB9aE",
              "https://www.youtube.com/watch?v=p39IXXX88vU",
              "https://www.youtube.com/watch?v=sfPwbU1B1T0",
              "https://www.youtube.com/watch?v=Z5udZoMXy04",
              "https://www.youtube.com/watch?v=JJmFV3qHVKg",
              "https://www.youtube.com/watch?v=5lVxQGuyNP8",
              "https://www.youtube.com/watch?v=FaBTz0CeTE4",
              "https://www.youtube.com/watch?v=-FSLYm5xp34",
              "https://www.youtube.com/watch?v=NqFb44JIa3U",
              "https://www.youtube.com/watch?v=e0M7mWpH4OU",
              "https://www.youtube.com/watch?v=7kBY9UcMxuo",
              "https://www.youtube.com/watch?v=dEBidKqMzkY",
              "https://www.youtube.com/watch?v=pFyQjmV-wFc",
              "https://www.youtube.com/watch?v=IhzSbZFr1ow",
              "https://www.youtube.com/watch?v=Zn2vfPJ_DbY",
              "https://www.youtube.com/watch?v=HBzYl3QrpNA",
              "https://www.youtube.com/watch?v=XOebj5mXql4",
              "https://www.youtube.com/watch?v=dqL9K6ShEqc",
              "https://www.youtube.com/watch?v=eqh34kMPRF4",
              "https://www.youtube.com/watch?v=-IoLW08MEPg",
              "https://www.youtube.com/watch?v=Y0rVB9hcYG0",
              "https://www.youtube.com/watch?v=CqvE_x-IUDw",
              "https://www.youtube.com/watch?v=wZ9VWrasS2I",
              "https://www.youtube.com/watch?v=XQr-KMnZQGs",
              "https://www.youtube.com/watch?v=FQbyZLgo0Bg",
              "https://www.youtube.com/watch?v=7Xx2oq3GEQQ",
              "https://www.youtube.com/watch?v=Ayd0FYI_ZvA",
              "https://www.youtube.com/watch?v=_gFLRbHTLi4",
              "https://www.youtube.com/watch?v=tykBm6PJMLI",
              "https://www.youtube.com/watch?v=aycXn4yywWk",
              "https://www.youtube.com/watch?v=x9pi0Illtkc",
              "https://www.youtube.com/watch?v=4N4J3RtdlA0",
              "https://www.youtube.com/watch?v=z6pmxKSqLaE",
              "https://www.youtube.com/watch?v=S2Z0kGzpH3A",
              "https://www.youtube.com/watch?v=Hu6Zqin15cY",
              "https://www.youtube.com/watch?v=Aw3c4gdxXko",
              "https://www.youtube.com/watch?v=9rzVXDA7kAU",
              "https://www.youtube.com/watch?v=QkacAZaecIc",
              "https://www.youtube.com/watch?v=0rBJr-vkbGw",
              "https://www.youtube.com/watch?v=ddY52pJaYLA",
              "https://www.youtube.com/watch?v=tGpK1en-kTs",
              "https://www.youtube.com/watch?v=yFjz7ETtR9c",
              "https://www.youtube.com/watch?v=BrtEz3NCQG4",
              "https://www.youtube.com/watch?v=ECzsw0N281U",
              "https://www.youtube.com/watch?v=tvRwxbscnSg",
              "https://www.youtube.com/watch?v=MPQN9OdMoqg",
              "https://www.youtube.com/watch?v=sKSafC5AFsk",
              "https://www.youtube.com/watch?v=MkKFNq_LsVg",
              "https://www.youtube.com/watch?v=pAt-3M3ko6M",
              "https://www.youtube.com/watch?v=V0DiIisFwWU",
              "https://www.youtube.com/watch?v=cqOT4jhTmeU",
              "https://www.youtube.com/watch?v=GLeBAj3a_IM",
              "https://www.youtube.com/watch?v=NLANV6ssgOY",
              "https://www.youtube.com/watch?v=g_h1_PRHIBQ",
              "https://www.youtube.com/watch?v=cEg5slnpzdY",
              "https://www.youtube.com/watch?v=8zRDA_glMK8",
              "https://www.youtube.com/watch?v=w6Z2plzHPSo",
              "https://www.youtube.com/watch?v=DmwjZD_NJFw",
              "https://www.youtube.com/watch?v=qka5ozD0ya8",
              "https://www.youtube.com/watch?v=TMicZg59feg",
              "https://www.youtube.com/watch?v=SaSHZ5Eqg90",
              "https://www.youtube.com/watch?v=WN3hMg59aaQ",
              "https://www.youtube.com/watch?v=6JA_pOFH_po",
              "https://www.youtube.com/watch?v=eLNwESjh6DM"
            ],
            "notes": [
              "Watch the embedded lecture videos above and take notes on the key concepts for Vectors: Definition, Vector Addition and Product."
            ],
            "key": [
              "Core principles and worked examples for Vectors: Definition, Vector Addition and Product"
            ]
          },
          {
            "id": "5.2",
            "title": "Definition and Calculations on Displacement, Time and Average Velocity",
            "mins": 20,
            "videos": [
              "https://www.youtube.com/watch?v=4JGcY89GpX8",
              "https://www.youtube.com/watch?v=t_DgjxrKABQ",
              "https://www.youtube.com/watch?v=BoxtDjCk0GY",
              "https://www.youtube.com/watch?v=KzS4FJ4Ut0k",
              "https://www.youtube.com/watch?v=67FH05UtHbs",
              "https://www.youtube.com/watch?v=coilT-XUuxg",
              "https://www.youtube.com/watch?v=XY3vIdMBL70",
              "https://www.youtube.com/watch?v=o88dylZSj8s",
              "https://www.youtube.com/watch?v=VYB2LTWGDuY",
              "https://www.youtube.com/watch?v=4F7AgJjqXUI",
              "https://www.youtube.com/watch?v=3r4MhXsQpfA",
              "https://www.youtube.com/watch?v=Ribo76LxuKA",
              "https://www.youtube.com/watch?v=QgZ-IibvWCY",
              "https://www.youtube.com/watch?v=G3D3ENCF4mE",
              "https://www.youtube.com/watch?v=Q9whY8KGsxE",
              "https://www.youtube.com/watch?v=GnQrbW4HYtU",
              "https://www.youtube.com/watch?v=Q7r8n2V8KNM",
              "https://www.youtube.com/watch?v=zn04GXtk1n0",
              "https://www.youtube.com/watch?v=VodTgBu6jd0",
              "https://www.youtube.com/watch?v=EwamczIUQ8A",
              "https://www.youtube.com/watch?v=V_RfR3zyoQc",
              "https://www.youtube.com/watch?v=H_5OZ_7WzQ0",
              "https://www.youtube.com/watch?v=YsZnj_nCrNc",
              "https://www.youtube.com/watch?v=K09iG81bDNU",
              "https://www.youtube.com/watch?v=pAsBVL3t0lQ",
              "https://www.youtube.com/watch?v=tZUCLOahbCc",
              "https://www.youtube.com/watch?v=IAPiHmXe1cY",
              "https://www.youtube.com/watch?v=Z6cnnNUEjz0",
              "https://www.youtube.com/watch?v=z4fzhBhZ9kY",
              "https://www.youtube.com/watch?v=JfmFUhRKf4M",
              "https://www.youtube.com/watch?v=DRpYWDGTbIQ",
              "https://www.youtube.com/watch?v=cZnE86rtYtk",
              "https://www.youtube.com/watch?v=-Q6o0b5BTYQ",
              "https://www.youtube.com/watch?v=BpZV0SPUeGc",
              "https://www.youtube.com/watch?v=2n4tSypW2DU",
              "https://www.youtube.com/watch?v=CXMEWxkvP9Q",
              "https://www.youtube.com/watch?v=AtNHtiIKcp0",
              "https://www.youtube.com/watch?v=ZCAMPw1HHqI",
              "https://www.youtube.com/watch?v=Jud0V6BVr14",
              "https://www.youtube.com/watch?v=lEdJThyxz20",
              "https://www.youtube.com/watch?v=GqqbYiXM3dA",
              "https://www.youtube.com/watch?v=m0evXC5hXYw",
              "https://www.youtube.com/watch?v=q0vX8PAt_uo",
              "https://www.youtube.com/watch?v=31Htd9f843k",
              "https://www.youtube.com/watch?v=qM2YwnFLr1k",
              "https://www.youtube.com/watch?v=bj01D-_jsM4",
              "https://www.youtube.com/watch?v=LR9ZTZIKgGM",
              "https://www.youtube.com/watch?v=MSxV5ZuTH2o",
              "https://www.youtube.com/watch?v=DgfEcWx_MXE",
              "https://www.youtube.com/watch?v=HrHSd2xIDpU",
              "https://www.youtube.com/watch?v=NUuaxb7iPL4",
              "https://www.youtube.com/watch?v=kIIERDdhJRg",
              "https://www.youtube.com/watch?v=QJz8daAk300",
              "https://www.youtube.com/watch?v=8c2dyb-3Wdk",
              "https://www.youtube.com/watch?v=y0m4gjod_s4",
              "https://www.youtube.com/watch?v=78IZoGj7Fno",
              "https://www.youtube.com/watch?v=Iz6HhyN-6lM",
              "https://www.youtube.com/watch?v=_HmHkUUQJIY",
              "https://www.youtube.com/watch?v=Pcsik11122Y",
              "https://www.youtube.com/watch?v=RfYF7LBnaHY",
              "https://www.youtube.com/watch?v=ZN72jF53gEE"
            ],
            "notes": [
              "Watch the embedded lecture videos above and take notes on the key concepts for Definition and Calculations on Displacement, Time and Average Velocity."
            ],
            "key": [
              "Core principles and worked examples for Definition and Calculations on Displacement, Time and Average Velocity"
            ]
          },
          {
            "id": "5.3",
            "title": "Fundamental Laws of Mechanics: Forces and Interactions, Frictional Forces",
            "mins": 20,
            "videos": [
              "https://www.youtube.com/watch?v=4JpsYmQlEuw",
              "https://www.youtube.com/watch?v=AyKFhsg9D9I",
              "https://www.youtube.com/watch?v=Wqqv3Mqa1lg",
              "https://www.youtube.com/watch?v=X5ALQ5NOMIY",
              "https://www.youtube.com/watch?v=K_BFIEOj_AU",
              "https://www.youtube.com/watch?v=AI97d7TWd6I",
              "https://www.youtube.com/watch?v=ktu15ojHyDU",
              "https://www.youtube.com/watch?v=GW_7FF47pqg",
              "https://www.youtube.com/watch?v=Q-V88eVY2_k",
              "https://www.youtube.com/watch?v=xt5hNVIkZJs",
              "https://www.youtube.com/watch?v=yAAIHwpxDIY",
              "https://www.youtube.com/watch?v=nriGzxXUfN0",
              "https://www.youtube.com/watch?v=08BBle7JS3Q",
              "https://www.youtube.com/watch?v=OtcHevjTl-8",
              "https://www.youtube.com/watch?v=pUWikNUuybk",
              "https://www.youtube.com/watch?v=Nr8yv_ByUyg",
              "https://www.youtube.com/watch?v=IBAy3Q14A5Q",
              "https://www.youtube.com/watch?v=h-RIe04F6kI",
              "https://www.youtube.com/watch?v=hoznB-Qz3U4",
              "https://www.youtube.com/watch?v=zn04GXtk1n0",
              "https://www.youtube.com/watch?v=VodTgBu6jd0",
              "https://www.youtube.com/watch?v=EwamczIUQ8A",
              "https://www.youtube.com/watch?v=V_RfR3zyoQc",
              "https://www.youtube.com/watch?v=H_5OZ_7WzQ0",
              "https://www.youtube.com/watch?v=YsZnj_nCrNc",
              "https://www.youtube.com/watch?v=K09iG81bDNU",
              "https://www.youtube.com/watch?v=pAsBVL3t0lQ",
              "https://www.youtube.com/watch?v=tZUCLOahbCc",
              "https://www.youtube.com/watch?v=IAPiHmXe1cY",
              "https://www.youtube.com/watch?v=Z6cnnNUEjz0",
              "https://www.youtube.com/watch?v=z4fzhBhZ9kY",
              "https://www.youtube.com/watch?v=JfmFUhRKf4M",
              "https://www.youtube.com/watch?v=DRpYWDGTbIQ",
              "https://www.youtube.com/watch?v=cZnE86rtYtk",
              "https://www.youtube.com/watch?v=-Q6o0b5BTYQ",
              "https://www.youtube.com/watch?v=BpZV0SPUeGc",
              "https://www.youtube.com/watch?v=2n4tSypW2DU",
              "https://www.youtube.com/watch?v=CXMEWxkvP9Q",
              "https://www.youtube.com/watch?v=AtNHtiIKcp0",
              "https://www.youtube.com/watch?v=ZCAMPw1HHqI",
              "https://www.youtube.com/watch?v=Jud0V6BVr14",
              "https://www.youtube.com/watch?v=lEdJThyxz20",
              "https://www.youtube.com/watch?v=GqqbYiXM3dA",
              "https://www.youtube.com/watch?v=m0evXC5hXYw",
              "https://www.youtube.com/watch?v=q0vX8PAt_uo",
              "https://www.youtube.com/watch?v=31Htd9f843k",
              "https://www.youtube.com/watch?v=qM2YwnFLr1k",
              "https://www.youtube.com/watch?v=bj01D-_jsM4",
              "https://www.youtube.com/watch?v=LR9ZTZIKgGM",
              "https://www.youtube.com/watch?v=MSxV5ZuTH2o",
              "https://www.youtube.com/watch?v=DgfEcWx_MXE",
              "https://www.youtube.com/watch?v=HrHSd2xIDpU",
              "https://www.youtube.com/watch?v=NUuaxb7iPL4",
              "https://www.youtube.com/watch?v=kIIERDdhJRg",
              "https://www.youtube.com/watch?v=QJz8daAk300",
              "https://www.youtube.com/watch?v=8c2dyb-3Wdk",
              "https://www.youtube.com/watch?v=y0m4gjod_s4",
              "https://www.youtube.com/watch?v=78IZoGj7Fno",
              "https://www.youtube.com/watch?v=Iz6HhyN-6lM",
              "https://www.youtube.com/watch?v=_HmHkUUQJIY",
              "https://www.youtube.com/watch?v=Pcsik11122Y",
              "https://www.youtube.com/watch?v=RfYF7LBnaHY",
              "https://www.youtube.com/watch?v=ZN72jF53gEE"
            ],
            "notes": [
              "Watch the embedded lecture videos above and take notes on the key concepts for Fundamental Laws of Mechanics: Forces and Interactions, Frictional Forces."
            ],
            "key": [
              "Core principles and worked examples for Fundamental Laws of Mechanics: Forces and Interactions, Frictional Forces"
            ]
          },
          {
            "id": "5.4",
            "title": "Angular Velocity and Acceleration, Energy in Rotational Motion",
            "mins": 20,
            "videos": [
              "https://www.youtube.com/watch?v=JxXh86mz-2w",
              "https://www.youtube.com/watch?v=G1zvAgutLs0",
              "https://www.youtube.com/watch?v=FRJ0oWRGOeo",
              "https://www.youtube.com/watch?v=T7pgVSWoNw8",
              "https://www.youtube.com/watch?v=X34i_6Jnuek",
              "https://www.youtube.com/watch?v=gI3Wl4xCA7g",
              "https://www.youtube.com/watch?v=0usOjgAcRq8",
              "https://www.youtube.com/watch?v=dadqW3fVL9Q",
              "https://www.youtube.com/watch?v=mifmgldMMCY",
              "https://www.youtube.com/watch?v=wgrshub2mlo",
              "https://www.youtube.com/watch?v=zn04GXtk1n0",
              "https://www.youtube.com/watch?v=VodTgBu6jd0",
              "https://www.youtube.com/watch?v=EwamczIUQ8A",
              "https://www.youtube.com/watch?v=V_RfR3zyoQc",
              "https://www.youtube.com/watch?v=H_5OZ_7WzQ0",
              "https://www.youtube.com/watch?v=YsZnj_nCrNc",
              "https://www.youtube.com/watch?v=K09iG81bDNU",
              "https://www.youtube.com/watch?v=pAsBVL3t0lQ",
              "https://www.youtube.com/watch?v=tZUCLOahbCc",
              "https://www.youtube.com/watch?v=IAPiHmXe1cY",
              "https://www.youtube.com/watch?v=Z6cnnNUEjz0",
              "https://www.youtube.com/watch?v=z4fzhBhZ9kY",
              "https://www.youtube.com/watch?v=JfmFUhRKf4M",
              "https://www.youtube.com/watch?v=DRpYWDGTbIQ",
              "https://www.youtube.com/watch?v=cZnE86rtYtk",
              "https://www.youtube.com/watch?v=-Q6o0b5BTYQ",
              "https://www.youtube.com/watch?v=BpZV0SPUeGc",
              "https://www.youtube.com/watch?v=2n4tSypW2DU",
              "https://www.youtube.com/watch?v=CXMEWxkvP9Q",
              "https://www.youtube.com/watch?v=AtNHtiIKcp0",
              "https://www.youtube.com/watch?v=ZCAMPw1HHqI",
              "https://www.youtube.com/watch?v=Jud0V6BVr14",
              "https://www.youtube.com/watch?v=lEdJThyxz20",
              "https://www.youtube.com/watch?v=GqqbYiXM3dA",
              "https://www.youtube.com/watch?v=m0evXC5hXYw",
              "https://www.youtube.com/watch?v=q0vX8PAt_uo",
              "https://www.youtube.com/watch?v=31Htd9f843k",
              "https://www.youtube.com/watch?v=qM2YwnFLr1k",
              "https://www.youtube.com/watch?v=bj01D-_jsM4",
              "https://www.youtube.com/watch?v=LR9ZTZIKgGM",
              "https://www.youtube.com/watch?v=MSxV5ZuTH2o",
              "https://www.youtube.com/watch?v=DgfEcWx_MXE",
              "https://www.youtube.com/watch?v=HrHSd2xIDpU",
              "https://www.youtube.com/watch?v=NUuaxb7iPL4",
              "https://www.youtube.com/watch?v=kIIERDdhJRg",
              "https://www.youtube.com/watch?v=QJz8daAk300",
              "https://www.youtube.com/watch?v=8c2dyb-3Wdk",
              "https://www.youtube.com/watch?v=y0m4gjod_s4",
              "https://www.youtube.com/watch?v=78IZoGj7Fno",
              "https://www.youtube.com/watch?v=Iz6HhyN-6lM",
              "https://www.youtube.com/watch?v=_HmHkUUQJIY",
              "https://www.youtube.com/watch?v=Pcsik11122Y",
              "https://www.youtube.com/watch?v=RfYF7LBnaHY",
              "https://www.youtube.com/watch?v=ZN72jF53gEE"
            ],
            "notes": [
              "Watch the embedded lecture videos above and take notes on the key concepts for Angular Velocity and Acceleration, Energy in Rotational Motion."
            ],
            "key": [
              "Core principles and worked examples for Angular Velocity and Acceleration, Energy in Rotational Motion"
            ]
          },
          {
            "id": "5.5",
            "title": "Universal Gravitation, Gravitational Potential Energy",
            "mins": 20,
            "videos": [
              "https://www.youtube.com/watch?v=LspI56OPmqA",
              "https://www.youtube.com/watch?v=070pMWD01cE",
              "https://www.youtube.com/watch?v=YaX12vE6Lk4",
              "https://www.youtube.com/watch?v=l2NukCn079c",
              "https://www.youtube.com/watch?v=hoRYiVDIcpg",
              "https://www.youtube.com/watch?v=rz0LRqtf5ks",
              "https://www.youtube.com/watch?v=PY6glhW3ZME",
              "https://www.youtube.com/watch?v=ZXWCwqkxHB8",
              "https://www.youtube.com/watch?v=Wrxrbixp47k",
              "https://www.youtube.com/watch?v=1V3w1PxJFXc",
              "https://www.youtube.com/watch?v=_O-WZ4pef7g",
              "https://www.youtube.com/watch?v=_mPKRbRs_Jg",
              "https://www.youtube.com/watch?v=-Q5AAxX5TlI",
              "https://www.youtube.com/watch?v=HfxE4U-qNbc",
              "https://www.youtube.com/watch?v=TMqrNeYXvGA",
              "https://www.youtube.com/watch?v=zn04GXtk1n0",
              "https://www.youtube.com/watch?v=VodTgBu6jd0",
              "https://www.youtube.com/watch?v=EwamczIUQ8A",
              "https://www.youtube.com/watch?v=V_RfR3zyoQc",
              "https://www.youtube.com/watch?v=H_5OZ_7WzQ0",
              "https://www.youtube.com/watch?v=YsZnj_nCrNc",
              "https://www.youtube.com/watch?v=K09iG81bDNU",
              "https://www.youtube.com/watch?v=pAsBVL3t0lQ",
              "https://www.youtube.com/watch?v=tZUCLOahbCc",
              "https://www.youtube.com/watch?v=IAPiHmXe1cY",
              "https://www.youtube.com/watch?v=Z6cnnNUEjz0",
              "https://www.youtube.com/watch?v=z4fzhBhZ9kY",
              "https://www.youtube.com/watch?v=JfmFUhRKf4M",
              "https://www.youtube.com/watch?v=DRpYWDGTbIQ",
              "https://www.youtube.com/watch?v=cZnE86rtYtk",
              "https://www.youtube.com/watch?v=-Q6o0b5BTYQ",
              "https://www.youtube.com/watch?v=BpZV0SPUeGc",
              "https://www.youtube.com/watch?v=2n4tSypW2DU",
              "https://www.youtube.com/watch?v=CXMEWxkvP9Q",
              "https://www.youtube.com/watch?v=AtNHtiIKcp0",
              "https://www.youtube.com/watch?v=ZCAMPw1HHqI",
              "https://www.youtube.com/watch?v=Jud0V6BVr14",
              "https://www.youtube.com/watch?v=lEdJThyxz20",
              "https://www.youtube.com/watch?v=GqqbYiXM3dA",
              "https://www.youtube.com/watch?v=m0evXC5hXYw",
              "https://www.youtube.com/watch?v=q0vX8PAt_uo",
              "https://www.youtube.com/watch?v=31Htd9f843k",
              "https://www.youtube.com/watch?v=qM2YwnFLr1k",
              "https://www.youtube.com/watch?v=bj01D-_jsM4",
              "https://www.youtube.com/watch?v=LR9ZTZIKgGM",
              "https://www.youtube.com/watch?v=MSxV5ZuTH2o",
              "https://www.youtube.com/watch?v=DgfEcWx_MXE",
              "https://www.youtube.com/watch?v=HrHSd2xIDpU",
              "https://www.youtube.com/watch?v=NUuaxb7iPL4",
              "https://www.youtube.com/watch?v=kIIERDdhJRg",
              "https://www.youtube.com/watch?v=QJz8daAk300",
              "https://www.youtube.com/watch?v=8c2dyb-3Wdk",
              "https://www.youtube.com/watch?v=y0m4gjod_s4",
              "https://www.youtube.com/watch?v=78IZoGj7Fno",
              "https://www.youtube.com/watch?v=Iz6HhyN-6lM",
              "https://www.youtube.com/watch?v=_HmHkUUQJIY",
              "https://www.youtube.com/watch?v=Pcsik11122Y",
              "https://www.youtube.com/watch?v=RfYF7LBnaHY",
              "https://www.youtube.com/watch?v=ZN72jF53gEE"
            ],
            "notes": [
              "Watch the embedded lecture videos above and take notes on the key concepts for Universal Gravitation, Gravitational Potential Energy."
            ],
            "key": [
              "Core principles and worked examples for Universal Gravitation, Gravitational Potential Energy"
            ]
          }
        ]
      }
    ]
  },
  "BIO 101": {
    "title": "General Biology I",
    "thumbnail": "https://i.ytimg.com/vi/BkUxxIlamyE/hqdefault.jpg",
    "about": "Introduction to biology covering characteristics of life, classification, cell structure and division, microorganisms, plant and animal diversity, reproduction, genetics, evolution, and ecology.",
    "learn": [
      "Describe the characteristics of living things and modern biological classification",
      "Identify cellular organelles and compare plant and animal cells",
      "Explain viruses, bacteria, fungi, and non-vascular/vascular plants",
      "Understand asexual/sexual reproduction, Mendelian genetics, evolution, and ecology"
    ],
    "topics": [
      {
        "title": "Life, Classification & Cell Biology",
        "subs": [
          {
            "id": "1.1",
            "title": "Definition of Biology and the Characteristics of Life",
            "mins": 15,
            "videos": [
              "https://youtu.be/BkUxxIlamyE?si=KUDrOKTL04InnIpE"
            ],
            "notes": [
              "Watch the embedded lecture video above and take notes on the key concepts for Definition of Biology and the Characteristics of Life."
            ],
            "key": [
              "Core principles and worked examples for Definition of Biology and the Characteristics of Life"
            ]
          },
          {
            "id": "1.2",
            "title": "Diversity and Classification: Prokaryotes & Eukaryotes",
            "mins": 20,
            "videos": [
              "https://youtu.be/7583hOuZQTQ?si=_1DhIuaGVgVpiVnE"
            ],
            "notes": [
              "Watch the embedded lecture video above and take notes on the key concepts for Diversity and Classification: Prokaryotes & Eukaryotes."
            ],
            "key": [
              "Core principles and worked examples for Diversity and Classification: Prokaryotes & Eukaryotes"
            ]
          },
          {
            "id": "1.3",
            "title": "Cell Structure, Organisation & Functions of Organelles",
            "mins": 22,
            "videos": [
              "https://youtu.be/t5DvF5OVr1Y?si=rDoDd0CEkZa6sljY",
              "https://www.youtube.com/watch?v=URUJD5NEXC8"
            ],
            "notes": [
              "Watch the embedded lecture videos above and take notes on the key concepts for Cell Structure, Organisation & Functions of Organelles."
            ],
            "key": [
              "Core principles and worked examples for Cell Structure, Organisation & Functions of Organelles"
            ]
          },
          {
            "id": "1.4",
            "title": "Difference between Plant and Animal Cell",
            "mins": 15,
            "videos": [
              "https://youtu.be/KiL1nBT-Oog?si=Og4SXxxOOcaAtysx"
            ],
            "notes": [
              "Watch the embedded lecture video above and take notes on the key concepts for Difference between Plant and Animal Cell."
            ],
            "key": [
              "Core principles and worked examples for Difference between Plant and Animal Cell"
            ]
          },
          {
            "id": "1.5",
            "title": "The Cell: Cell Division, Mitosis and Meiosis, Characteristics, Differences and Similarities",
            "mins": 15,
            "videos": [
              "https://www.youtube.com/watch?v=zrKdz93WlVk"
            ],
            "notes": [
              "Watch the embedded lecture video above and take notes on the key concepts for The Cell: Cell Division, Mitosis and Meiosis, Characteristics, Differences and Similarities."
            ],
            "key": [
              "Core principles and worked examples for The Cell: Cell Division, Mitosis and Meiosis, Characteristics, Differences and Similarities"
            ]
          }
        ]
      },
      {
        "title": "Microorganisms, Fungi & Plant Diversity",
        "subs": [
          {
            "id": "2.1",
            "title": "Forms and Function of Viruses: Bacteriophage T4",
            "mins": 18,
            "videos": [
              "https://youtu.be/Axj4PJFoGjA?si=NemNzyDda3cjUb9z"
            ],
            "notes": [
              "Watch the embedded lecture video above and take notes on the key concepts for Forms and Function of Viruses: Bacteriophage T4."
            ],
            "key": [
              "Core principles and worked examples for Forms and Function of Viruses: Bacteriophage T4"
            ]
          },
          {
            "id": "2.2",
            "title": "Forms and Function of Bacteria: Escherichia coli",
            "mins": 18,
            "videos": [
              "https://youtu.be/b15Hy3jCPDs?si=kMNPcLj0Z2QeW2T1"
            ],
            "notes": [
              "Watch the embedded lecture video above and take notes on the key concepts for Forms and Function of Bacteria: Escherichia coli."
            ],
            "key": [
              "Core principles and worked examples for Forms and Function of Bacteria: Escherichia coli"
            ]
          },
          {
            "id": "2.3",
            "title": "Varieties, Life Cycles & Function of Fungi",
            "mins": 20,
            "videos": [
              "https://youtu.be/gIEm3QV58Dw?si=qmV0M731p5bC5t4y",
              "https://www.youtube.com/watch?v=H5dKKo9Pjos"
            ],
            "notes": [
              "Watch the embedded lecture videos above and take notes on the key concepts for Varieties, Life Cycles & Function of Fungi."
            ],
            "key": [
              "Core principles and worked examples for Varieties, Life Cycles & Function of Fungi"
            ]
          },
          {
            "id": "2.4",
            "title": "Non-Vascular Plants: Algae, Moss & Liverwort",
            "mins": 20,
            "videos": [
              "https://youtu.be/wzi4q-nInkg?feature=shared",
              "https://www.youtube.com/watch?v=eN5ROvxpx8Q"
            ],
            "notes": [
              "Watch the embedded lecture videos above and take notes on the key concepts for Non-Vascular Plants: Algae, Moss & Liverwort."
            ],
            "key": [
              "Core principles and worked examples for Non-Vascular Plants: Algae, Moss & Liverwort"
            ]
          },
          {
            "id": "2.5",
            "title": "Vascular Plants: Gymnosperms & Angiosperms",
            "mins": 20,
            "videos": [
              "https://youtu.be/SAM5mcHkSxU?si=aOCEsR-SqugCuBex",
              "https://www.youtube.com/watch?v=NRWRU1LGAbs"
            ],
            "notes": [
              "Watch the embedded lecture videos above and take notes on the key concepts for Vascular Plants: Gymnosperms & Angiosperms."
            ],
            "key": [
              "Core principles and worked examples for Vascular Plants: Gymnosperms & Angiosperms"
            ]
          }
        ]
      },
      {
        "title": "Reproduction, Genetics, Evolution & Ecology",
        "subs": [
          {
            "id": "3.1",
            "title": "Asexual Reproduction",
            "mins": 18,
            "videos": [
              "https://youtu.be/GJiI8poAamU?si=j4VYkpO57Gs3T68F"
            ],
            "notes": [
              "Watch the embedded lecture video above and take notes on the key concepts for Asexual Reproduction."
            ],
            "key": [
              "Core principles and worked examples for Asexual Reproduction"
            ]
          },
          {
            "id": "3.2",
            "title": "Sexual Reproduction: Gametogenesis, Fertilisation & Development",
            "mins": 20,
            "videos": [
              "https://youtu.be/R8_ScKzLAfE?si=XXlSyQb3fMBzDLJE"
            ],
            "notes": [
              "Watch the embedded lecture video above and take notes on the key concepts for Sexual Reproduction: Gametogenesis, Fertilisation & Development."
            ],
            "key": [
              "Core principles and worked examples for Sexual Reproduction: Gametogenesis, Fertilisation & Development"
            ]
          },
          {
            "id": "3.3",
            "title": "Introduction to Mendelian Genetics & Limitations",
            "mins": 25,
            "videos": [
              "https://youtu.be/3f_eisNPpnc?si=EbMTuKGGGR17-hZ5",
              "https://www.youtube.com/watch?v=-FJWTDqlvbU"
            ],
            "notes": [
              "Watch the embedded lecture videos above and take notes on the key concepts for Introduction to Mendelian Genetics & Limitations."
            ],
            "key": [
              "Core principles and worked examples for Introduction to Mendelian Genetics & Limitations"
            ]
          },
          {
            "id": "3.4",
            "title": "Evolution: Introduction & Factors",
            "mins": 18,
            "videos": [
              "https://youtu.be/dyiZaHIRM6w?si=CzV1XFllMkE71Anj"
            ],
            "notes": [
              "Watch the embedded lecture video above and take notes on the key concepts for Evolution: Introduction & Factors."
            ],
            "key": [
              "Core principles and worked examples for Evolution: Introduction & Factors"
            ]
          },
          {
            "id": "3.5",
            "title": "Ecology",
            "mins": 18,
            "videos": [
              "https://youtu.be/9dAcEBXAFoo?si=x8PYiZtqfF5Q5D0_"
            ],
            "notes": [
              "Watch the embedded lecture video above and take notes on the key concepts for Ecology."
            ],
            "key": [
              "Core principles and worked examples for Ecology"
            ]
          }
        ]
      },
      {
        "title": "Additional Topics",
        "subs": [
          {
            "id": "4.1",
            "title": "Diversity and classification of living things: Prokayote (Bacteria & Archaea), Eukaryote (Fungi, Plants and Animals)",
            "mins": 20,
            "videos": [
              "https://www.youtube.com/watch?v=7583hOuZQTQ"
            ],
            "notes": [
              "Watch the embedded lecture video above and take notes on the key concepts for Diversity and classification of living things: Prokayote (Bacteria & Archaea), Eukaryote (Fungi, Plants and Animals)."
            ],
            "key": [
              "Core principles and worked examples for Diversity and classification of living things: Prokayote (Bacteria & Archaea), Eukaryote (Fungi, Plants and Animals)"
            ]
          },
          {
            "id": "4.2",
            "title": "The Cell: Functions of Cellular Organelles",
            "mins": 20,
            "videos": [
              "https://www.youtube.com/watch?v=t5DvF5OVr1Y"
            ],
            "notes": [
              "Watch the embedded lecture video above and take notes on the key concepts for The Cell: Functions of Cellular Organelles."
            ],
            "key": [
              "Core principles and worked examples for The Cell: Functions of Cellular Organelles"
            ]
          },
          {
            "id": "4.3",
            "title": "Varieties, Forms, Life Cycles and Function of Fungi: Basidiomycota (Gilled Mushrooms)",
            "mins": 20,
            "videos": [
              "https://www.youtube.com/watch?v=gIEm3QV58Dw"
            ],
            "notes": [
              "Watch the embedded lecture video above and take notes on the key concepts for Varieties, Forms, Life Cycles and Function of Fungi: Basidiomycota (Gilled Mushrooms)."
            ],
            "key": [
              "Core principles and worked examples for Varieties, Forms, Life Cycles and Function of Fungi: Basidiomycota (Gilled Mushrooms)"
            ]
          },
          {
            "id": "4.4",
            "title": "Varieties, Forms, Life Cycles and Function of Non-Vascular Plants: Bryophytes (Liverwort)",
            "mins": 20,
            "videos": [
              "https://www.youtube.com/watch?v=wzi4q-nInkg"
            ],
            "notes": [
              "Watch the embedded lecture video above and take notes on the key concepts for Varieties, Forms, Life Cycles and Function of Non-Vascular Plants: Bryophytes (Liverwort)."
            ],
            "key": [
              "Core principles and worked examples for Varieties, Forms, Life Cycles and Function of Non-Vascular Plants: Bryophytes (Liverwort)"
            ]
          },
          {
            "id": "4.5",
            "title": "Varieties, Forms and Function of Vascular Plants: Angiosperms (flowering plants)",
            "mins": 20,
            "videos": [
              "https://www.youtube.com/watch?v=SAM5mcHkSxU"
            ],
            "notes": [
              "Watch the embedded lecture video above and take notes on the key concepts for Varieties, Forms and Function of Vascular Plants: Angiosperms (flowering plants)."
            ],
            "key": [
              "Core principles and worked examples for Varieties, Forms and Function of Vascular Plants: Angiosperms (flowering plants)"
            ]
          },
          {
            "id": "4.6",
            "title": "Limitations of Mendelian Genetics",
            "mins": 20,
            "videos": [
              "https://www.youtube.com/watch?v=3f_eisNPpnc"
            ],
            "notes": [
              "Watch the embedded lecture video above and take notes on the key concepts for Limitations of Mendelian Genetics."
            ],
            "key": [
              "Core principles and worked examples for Limitations of Mendelian Genetics"
            ]
          },
          {
            "id": "4.7",
            "title": "Evolution: Introduction, Factors that Leads to Evolution",
            "mins": 20,
            "videos": [
              "https://www.youtube.com/watch?v=dyiZaHIRM6w"
            ],
            "notes": [
              "Watch the embedded lecture video above and take notes on the key concepts for Evolution: Introduction, Factors that Leads to Evolution."
            ],
            "key": [
              "Core principles and worked examples for Evolution: Introduction, Factors that Leads to Evolution"
            ]
          }
        ]
      }
    ]
  },
  "PHY 103": {
    "title": "General Physics III",
    "thumbnail": "https://i.ytimg.com/vi/HALbtyDUjp0/hqdefault.jpg",
    "about": "Properties of matter, elasticity, hydrostatics, hydrodynamics, viscosity, surface tension, temperature, and the kinetic theory of gases.",
    "learn": [
      "Apply Hooke's law and Young's, shear, and bulk moduli",
      "Solve problems in hydrostatics, buoyancy, and Archimedes' principle",
      "Use Bernoulli's and continuity equations in hydrodynamics",
      "Analyze viscosity, Poiseuille's equation, and surface tension"
    ],
    "topics": [
      {
        "title": "Elasticity & Properties of Matter",
        "subs": [
          {
            "id": "1.1",
            "title": "Elasticity: Hooke's Law, Young's, Shear & Bulk Moduli",
            "mins": 25,
            "videos": [
              "https://youtu.be/HALbtyDUjp0?si=8Rqr6mgI5ZUOUNDA",
              "https://youtube.com/playlist?list=PLYVDsiuOZP5oV8wwEEI7TuP4OcRSmndy_&si=6lcd_39ZvTAtP9T9",
              "https://www.youtube.com/watch?v=OutxSSkTchQ",
              "https://www.youtube.com/watch?v=iHJlYWTYu8E",
              "https://www.youtube.com/watch?v=wffjAQbnHKo",
              "https://www.youtube.com/watch?v=r5EZgxm-oec",
              "https://www.youtube.com/watch?v=96eOHJoAEyk",
              "https://www.youtube.com/watch?v=TDbUk6Db9Qc",
              "https://www.youtube.com/watch?v=ePiMfutuPCw",
              "https://www.youtube.com/watch?v=_SH582rD5MQ",
              "https://www.youtube.com/watch?v=jcXKfgbqgXM",
              "https://www.youtube.com/watch?v=HimSsDzx4PQ",
              "https://www.youtube.com/watch?v=m3uXmAvO6UU",
              "https://www.youtube.com/watch?v=4vLzVnGlWeo",
              "https://www.youtube.com/watch?v=ilK0gU2bNKE",
              "https://www.youtube.com/watch?v=13IsXpstdNI",
              "https://www.youtube.com/watch?v=MN17Z1Gi61c",
              "https://www.youtube.com/watch?v=AzIR7vc6idE",
              "https://www.youtube.com/watch?v=qdkLLxH5rio",
              "https://www.youtube.com/watch?v=qMQAZQG9W-Y",
              "https://www.youtube.com/watch?v=P7B3zT3J3C8",
              "https://www.youtube.com/watch?v=yrf4I-wPFWw",
              "https://www.youtube.com/watch?v=GVFqm2nPURw",
              "https://www.youtube.com/watch?v=r1soqKHH-xE",
              "https://www.youtube.com/watch?v=MS7ZTAM-Cxs",
              "https://www.youtube.com/watch?v=NI_Ly03bD8U"
            ],
            "notes": [
              "Watch the embedded lecture videos above and take notes on the key concepts for Elasticity: Hooke's Law, Young's, Shear & Bulk Moduli."
            ],
            "key": [
              "Core principles and worked examples for Elasticity: Hooke's Law, Young's, Shear & Bulk Moduli"
            ]
          }
        ]
      },
      {
        "title": "Fluid Mechanics & Thermal Physics",
        "subs": [
          {
            "id": "2.1",
            "title": "Fluid at Rest",
            "mins": 25,
            "videos": [
              "https://youtube.com/playlist?list=PL2ezV3TVIcZTeQIY60mWaTa_RZ3aIyboK&si=r9iUwGFEuNDjIAj0",
              "https://www.youtube.com/watch?v=qHPaHMvsXLk",
              "https://www.youtube.com/watch?v=0CKRGsLZh6Y",
              "https://www.youtube.com/watch?v=8P5NlpxGT7Y",
              "https://www.youtube.com/watch?v=nUKUzpRgdbY"
            ],
            "notes": [
              "Watch the embedded lecture video above and take notes on the key concepts for Fluid at Rest."
            ],
            "key": [
              "Core principles and worked examples for Fluid at Rest"
            ]
          },
          {
            "id": "2.2",
            "title": "Hydrostatics, Buoyancy & Hydrodynamics (Bernoulli & Continuity)",
            "mins": 30,
            "videos": [
              "https://youtube.com/playlist?list=PL2ezV3TVIcZQQ-VfnLhL38OP5C9GBsoqw&si=IDOUsfBe0vK8habp",
              "https://www.youtube.com/watch?v=Qgl_l0H7Qgc"
            ],
            "notes": [
              "Watch the embedded lecture videos above and take notes on the key concepts for Hydrostatics, Buoyancy & Hydrodynamics (Bernoulli & Continuity)."
            ],
            "key": [
              "Core principles and worked examples for Hydrostatics, Buoyancy & Hydrodynamics (Bernoulli & Continuity)"
            ]
          },
          {
            "id": "2.3",
            "title": "Viscosity, Laminar Flow & Surface Tension",
            "mins": 30,
            "videos": [
              "https://youtube.com/playlist?list=PL2ezV3TVIcZTlZdcFD41sUG3lbGURX-RG&si=Gaby5EyNv_0aWo85",
              "https://www.youtube.com/watch?v=UeQu19VChjE"
            ],
            "notes": [
              "Watch the embedded lecture videos above and take notes on the key concepts for Viscosity, Laminar Flow & Surface Tension."
            ],
            "key": [
              "Core principles and worked examples for Viscosity, Laminar Flow & Surface Tension"
            ]
          },
          {
            "id": "2.4",
            "title": "Temperature: The Zeroth Law of Thermodynamics",
            "mins": 10,
            "videos": [
              "https://www.youtube.com/watch?v=S2hsaTO0bO8"
            ],
            "notes": [
              "Watch the embedded lecture video above and take notes on the key concepts for Temperature: The Zeroth Law of Thermodynamics."
            ],
            "key": [
              "Core principles and worked examples for Temperature: The Zeroth Law of Thermodynamics"
            ]
          },
          {
            "id": "2.5",
            "title": "Kinetic Theory of Gases",
            "mins": 20,
            "videos": [],
            "notes": [
              "Watch the embedded lecture video above and take notes on the key concepts for Kinetic Theory of Gases."
            ],
            "key": [
              "Core principles and worked examples for Kinetic Theory of Gases"
            ]
          }
        ]
      },
      {
        "title": "Additional Topics",
        "subs": [
          {
            "id": "3.1",
            "title": "Surface tension, Adhesion, Cohesion and Capillarity. Drops and Bubbles",
            "mins": 20,
            "videos": [
              "https://www.youtube.com/watch?v=WBk7mGb7TKw",
              "https://www.youtube.com/watch?v=4ELxJ53mMHE",
              "https://www.youtube.com/watch?v=P_jQ1B9UwpU",
              "https://www.youtube.com/watch?v=hoV6NgVAPmE"
            ],
            "notes": [
              "Watch the embedded lecture videos above and take notes on the key concepts for Surface tension, Adhesion, Cohesion and Capillarity. Drops and Bubbles."
            ],
            "key": [
              "Core principles and worked examples for Surface tension, Adhesion, Cohesion and Capillarity. Drops and Bubbles"
            ]
          }
        ]
      }
    ]
  },
  "CHE 205": {
    "title": "Physical Chemistry",
    "thumbnail": "https://i.ytimg.com/vi/robEY-idcLU/hqdefault.jpg",
    "about": "Kinetic theory of gases, behaviour of real gases, laws of thermodynamics, phase equilibria, and chemical reaction kinetics.",
    "learn": [
      "Describe the kinetic theory of gases and real gas deviations",
      "Apply the laws of thermodynamics, entropy, enthalpy, and free energy",
      "Interpret phase equilibria and zero, first, and second order rate laws"
    ],
    "playlist": "https://youtube.com/playlist?list=PLVBTodANSR8k77chxAPxGKcagm0eBPuu2&si=wJcNC7JYbc9GY_85",
    "topics": [
      {
        "title": "Gases, Thermodynamics & Kinetics",
        "subs": [
          {
            "id": "1.1",
            "title": "Kinetic Theory of Gases & Behaviour of Real Gases",
            "mins": 30,
            "videos": [
              "https://www.youtube.com/watch?v=oRDuEvMvXwY",
              "https://youtube.com/playlist?list=PLVBTodANSR8k77chxAPxGKcagm0eBPuu2&si=wJcNC7JYbc9GY_85",
              "https://www.youtube.com/watch?v=robEY-idcLU"
            ],
            "notes": [
              "Watch the embedded lecture videos above and take notes on the key concepts for Kinetic Theory of Gases & Behaviour of Real Gases."
            ],
            "key": [
              "Core principles and worked examples for Kinetic Theory of Gases & Behaviour of Real Gases"
            ]
          },
          {
            "id": "1.2",
            "title": "Laws of Thermodynamics, Entropy, Enthalpy & Free Energy",
            "mins": 30,
            "videos": [
              "https://www.youtube.com/watch?v=lN66F9V7-_Q",
              "https://youtube.com/playlist?list=PLVBTodANSR8k77chxAPxGKcagm0eBPuu2&si=wJcNC7JYbc9GY_85"
            ],
            "notes": [
              "Watch the embedded lecture videos above and take notes on the key concepts for Laws of Thermodynamics, Entropy, Enthalpy & Free Energy."
            ],
            "key": [
              "Core principles and worked examples for Laws of Thermodynamics, Entropy, Enthalpy & Free Energy"
            ]
          },
          {
            "id": "1.3",
            "title": "Phase Equilibria & Rate Laws (Zero, First & Second Order)",
            "mins": 30,
            "videos": [
              "https://www.youtube.com/watch?v=7I0Xg92_eA4",
              "https://youtube.com/playlist?list=PLVBTodANSR8k77chxAPxGKcagm0eBPuu2&si=wJcNC7JYbc9GY_85"
            ],
            "notes": [
              "Watch the embedded lecture videos above and take notes on the key concepts for Phase Equilibria & Rate Laws (Zero, First & Second Order)."
            ],
            "key": [
              "Core principles and worked examples for Phase Equilibria & Rate Laws (Zero, First & Second Order)"
            ]
          }
        ]
      },
      {
        "title": "Additional Topics",
        "subs": [
          {
            "id": "2.1",
            "title": "The laws of thermodynamics",
            "mins": 20,
            "videos": [
              "https://www.youtube.com/watch?v=mNnmcXUJQGE"
            ],
            "notes": [
              "Watch the embedded lecture video above and take notes on the key concepts for The laws of thermodynamics."
            ],
            "key": [
              "Core principles and worked examples for The laws of thermodynamics"
            ]
          },
          {
            "id": "2.2",
            "title": "Rate laws- zero, first and second order reaction kinetics",
            "mins": 20,
            "videos": [
              "https://www.youtube.com/watch?v=7I0Xg92_eA4"
            ],
            "notes": [
              "Watch the embedded lecture video above and take notes on the key concepts for Rate laws- zero, first and second order reaction kinetics."
            ],
            "key": [
              "Core principles and worked examples for Rate laws- zero, first and second order reaction kinetics"
            ]
          }
        ]
      }
    ]
  },
  "CHE 203": {
    "title": "Organic Chemistry",
    "thumbnail": "https://i.ytimg.com/vi/Efh5GkVbhEc/hqdefault.jpg",
    "about": "Nomenclature, isomerism, hybridisation, hydrocarbons, aromatic compounds, free radical substitution, alcohols, and haloalkanes.",
    "learn": [
      "Name organic compounds and analyze isomerism and hybridisation",
      "Predict physical properties and reactivity of organic molecules",
      "Understand aromatic reactions, free radical substitution, alcohols, and haloalkanes"
    ],
    "topics": [
      {
        "title": "Foundations & Hydrocarbons",
        "subs": [
          {
            "id": "1.1",
            "title": "Introduction, Nomenclature, Isomerism, Hybridisation & Hydrocarbons",
            "mins": 30,
            "videos": [
              "https://youtube.com/playlist?list=PLrbbdKPpHzDSGV_iPLzDRwbEV0VaNHIpo&si=lUylp_UBpWBc0a5g"
            ],
            "notes": [
              "Watch the embedded lecture video above and take notes on the key concepts for Introduction, Nomenclature, Isomerism, Hybridisation & Hydrocarbons."
            ],
            "key": [
              "Core principles and worked examples for Introduction, Nomenclature, Isomerism, Hybridisation & Hydrocarbons"
            ]
          },
          {
            "id": "1.2",
            "title": "Factors Affecting Structures & Physical Properties of Organic Compounds",
            "mins": 25,
            "videos": [
              "https://youtube.com/playlist?list=PLrbbdKPpHzDRHsOz_4iFx7ydDzEUj0sp2&si=wizRyXCsVqk29vXs",
              "https://www.youtube.com/watch?v=-JrFIB3DYzk",
              "https://www.youtube.com/watch?v=xoA1zMiCEB4",
              "https://www.youtube.com/watch?v=UQetu2Nhmz4",
              "https://www.youtube.com/watch?v=5BSQG2sbrQw",
              "https://www.youtube.com/watch?v=yrvV85H737o",
              "https://www.youtube.com/watch?v=VpFGcpYgwy8",
              "https://www.youtube.com/watch?v=WX7G5xymH0Y",
              "https://www.youtube.com/watch?v=F7mbfPmOugY",
              "https://www.youtube.com/watch?v=hz-fSXifP9w"
            ],
            "notes": [
              "Watch the embedded lecture video above and take notes on the key concepts for Factors Affecting Structures & Physical Properties of Organic Compounds."
            ],
            "key": [
              "Core principles and worked examples for Factors Affecting Structures & Physical Properties of Organic Compounds"
            ]
          }
        ]
      },
      {
        "title": "Functional Groups & Reaction Mechanisms",
        "subs": [
          {
            "id": "2.1",
            "title": "Aromatic Organic Reactions and Compounds",
            "mins": 30,
            "videos": [
              "https://youtube.com/playlist?list=PLrbbdKPpHzDSEqmLiOQ-VOm4VVByNcVJP&si=02hqk-cmUrMWw8vV",
              "https://www.youtube.com/watch?v=d86lQloVCf0",
              "https://www.youtube.com/watch?v=7tsHis091lM",
              "https://www.youtube.com/watch?v=nP4-tAAGDVc"
            ],
            "notes": [
              "Watch the embedded lecture video above and take notes on the key concepts for Aromatic Organic Reactions and Compounds."
            ],
            "key": [
              "Core principles and worked examples for Aromatic Organic Reactions and Compounds"
            ]
          },
          {
            "id": "2.2",
            "title": "Free Radical Substitution Reaction in Alkanes",
            "mins": 25,
            "videos": [
              "https://youtube.com/playlist?list=PLrbbdKPpHzDRAKXWgyD56OIvwRd0tJaku&si=KVAWGd3SWQDoRZ4x",
              "https://www.youtube.com/watch?v=w9RAULFkqKQ",
              "https://www.youtube.com/watch?v=Uz1_n9ZnksY"
            ],
            "notes": [
              "Watch the embedded lecture video above and take notes on the key concepts for Free Radical Substitution Reaction in Alkanes."
            ],
            "key": [
              "Core principles and worked examples for Free Radical Substitution Reaction in Alkanes"
            ]
          },
          {
            "id": "2.3",
            "title": "Alcohols",
            "mins": 25,
            "videos": [
              "https://youtube.com/playlist?list=PLrbbdKPpHzDTTkq_8nXA42xb86TACP4Wg&si=1hkt9X_Jhc5ySKLu"
            ],
            "notes": [
              "Watch the embedded lecture video above and take notes on the key concepts for Alcohols."
            ],
            "key": [
              "Core principles and worked examples for Alcohols"
            ]
          },
          {
            "id": "2.4",
            "title": "Haloalkanes",
            "mins": 25,
            "videos": [
              "https://youtube.com/playlist?list=PLrbbdKPpHzDSkm7FcajueoGJik1xvEXrf&si=gAlNFWg06FKMyqpg",
              "https://www.youtube.com/watch?v=6O-xSRC5Wg8",
              "https://www.youtube.com/watch?v=9xuuzsEDZPY",
              "https://www.youtube.com/watch?v=595ENX3iqEE"
            ],
            "notes": [
              "Watch the embedded lecture video above and take notes on the key concepts for Haloalkanes."
            ],
            "key": [
              "Core principles and worked examples for Haloalkanes"
            ]
          },
          {
            "id": "2.5",
            "title": "Photochemistry and application of free radical chemistry in organic synthesis",
            "mins": 25,
            "videos": [],
            "notes": [
              "Watch the embedded lecture video above and take notes on the key concepts for Photochemistry and application of free radical chemistry in organic synthesis."
            ],
            "key": [
              "Core principles and worked examples for Photochemistry and application of free radical chemistry in organic synthesis"
            ]
          }
        ]
      },
      {
        "title": "Additional Topics",
        "subs": [
          {
            "id": "3.1",
            "title": "Introduction to organic chemistry, Nomenclature, Isomerism, Hybridisation, Revision on hydrocarbons",
            "mins": 20,
            "videos": [
              "https://www.youtube.com/watch?v=Efh5GkVbhEc",
              "https://www.youtube.com/watch?v=TYU_JluleME",
              "https://www.youtube.com/watch?v=z5hQ8iZZ8dU",
              "https://www.youtube.com/watch?v=iIJD8RNLpS0",
              "https://www.youtube.com/watch?v=AOFUINhjM0U",
              "https://www.youtube.com/watch?v=PeY_sihSh8E",
              "https://www.youtube.com/watch?v=48rsf1pOhfA",
              "https://www.youtube.com/watch?v=lKROX1C0JRs",
              "https://www.youtube.com/watch?v=KztTL3FTcOw",
              "https://www.youtube.com/watch?v=m9jM8lWxrAE",
              "https://www.youtube.com/watch?v=yaQYTTlrhPI",
              "https://www.youtube.com/watch?v=pdJeQUd2g_4"
            ],
            "notes": [
              "Watch the embedded lecture videos above and take notes on the key concepts for Introduction to organic chemistry, Nomenclature, Isomerism, Hybridisation, Revision on hydrocarbons."
            ],
            "key": [
              "Core principles and worked examples for Introduction to organic chemistry, Nomenclature, Isomerism, Hybridisation, Revision on hydrocarbons"
            ]
          },
          {
            "id": "3.2",
            "title": "Alcohol",
            "mins": 20,
            "videos": [
              "https://www.youtube.com/watch?v=K07VceUan0k",
              "https://www.youtube.com/watch?v=4PDs3ygNsv4",
              "https://www.youtube.com/watch?v=kggg1dqvxX8"
            ],
            "notes": [
              "Watch the embedded lecture videos above and take notes on the key concepts for Alcohol."
            ],
            "key": [
              "Core principles and worked examples for Alcohol"
            ]
          }
        ]
      }
    ]
  },
  "ANA 203": {
    "title": "Gross Anatomy of the Upper Limb",
    "thumbnail": "https://i.ytimg.com/vi/vIeuD0pQNr8/hqdefault.jpg",
    "about": "Detailed gross anatomy of the upper limb including osteology, joints, pectoral region, axilla, brachial plexus, cubital fossa, and anatomical snuff box.",
    "learn": [
      "Identify bones and joints of the upper limb (shoulder, elbow, wrist)",
      "Describe the pectoral region, mammary gland, and axilla vasculature",
      "Trace the brachial plexus, cubital fossa, and anatomical snuff box"
    ],
    "playlist": "https://youtube.com/playlist?list=PLR_asVAJZZp9tCdpD1yBZdPb0-i_z8CsO&si=Bj9sG9d1F84z9eWA",
    "topics": [
      {
        "title": "Osteology & Joints of the Upper Limb",
        "subs": [
          {
            "id": "1.1",
            "title": "Osteology & Joints of the Upper Limb (Shoulder, Elbow, Wrist)",
            "mins": 35,
            "videos": [
              "https://www.youtube.com/watch?v=mGDUG-MYRPs",
              "https://youtube.com/playlist?list=PLR_asVAJZZp9tCdpD1yBZdPb0-i_z8CsO&si=Bj9sG9d1F84z9eWA"
            ],
            "notes": [
              "Watch the embedded lecture videos above and take notes on the key concepts for Osteology & Joints of the Upper Limb (Shoulder, Elbow, Wrist)."
            ],
            "key": [
              "Core principles and worked examples for Osteology & Joints of the Upper Limb (Shoulder, Elbow, Wrist)"
            ]
          }
        ]
      },
      {
        "title": "Regions, Nerves & Vessels",
        "subs": [
          {
            "id": "2.1",
            "title": "Pectoral Region, Mammary Gland & Axilla",
            "mins": 30,
            "videos": [
              "https://www.youtube.com/watch?v=MorKbtoXGmk",
              "https://youtube.com/playlist?list=PLR_asVAJZZp9tCdpD1yBZdPb0-i_z8CsO&si=Bj9sG9d1F84z9eWA"
            ],
            "notes": [
              "Watch the embedded lecture videos above and take notes on the key concepts for Pectoral Region, Mammary Gland & Axilla."
            ],
            "key": [
              "Core principles and worked examples for Pectoral Region, Mammary Gland & Axilla"
            ]
          },
          {
            "id": "2.2",
            "title": "Brachial Plexus, Cubital Fossa & Anatomical Snuff Box",
            "mins": 30,
            "videos": [
              "https://www.youtube.com/watch?v=mdnTFA2588Q",
              "https://youtube.com/playlist?list=PLR_asVAJZZp9tCdpD1yBZdPb0-i_z8CsO&si=Bj9sG9d1F84z9eWA"
            ],
            "notes": [
              "Watch the embedded lecture videos above and take notes on the key concepts for Brachial Plexus, Cubital Fossa & Anatomical Snuff Box."
            ],
            "key": [
              "Core principles and worked examples for Brachial Plexus, Cubital Fossa & Anatomical Snuff Box"
            ]
          }
        ]
      },
      {
        "title": "Additional Topics",
        "subs": [
          {
            "id": "3.1",
            "title": "OSTEOLOGY OF THE UPPER LIMB",
            "mins": 20,
            "videos": [
              "https://www.youtube.com/watch?v=vIeuD0pQNr8",
              "https://www.youtube.com/watch?v=7QI_owVSwKY",
              "https://www.youtube.com/watch?v=JiOig0wqHXQ",
              "https://www.youtube.com/watch?v=1IOWtheI_cw",
              "https://www.youtube.com/watch?v=DnGeIBSJ03g",
              "https://www.youtube.com/watch?v=45O-RcGtVUg",
              "https://www.youtube.com/watch?v=zfmvc6IlvIQ",
              "https://www.youtube.com/watch?v=Q2Ish-u6dy8",
              "https://www.youtube.com/watch?v=RCaHrNjrx3U",
              "https://www.youtube.com/watch?v=435Dt0iV510"
            ],
            "notes": [
              "Watch the embedded lecture videos above and take notes on the key concepts for OSTEOLOGY OF THE UPPER LIMB."
            ],
            "key": [
              "Core principles and worked examples for OSTEOLOGY OF THE UPPER LIMB"
            ]
          },
          {
            "id": "3.2",
            "title": "JOINT OF THE UPPER LIMB",
            "mins": 20,
            "videos": [
              "https://www.youtube.com/watch?v=s53mhP9GywI"
            ],
            "notes": [
              "Watch the embedded lecture video above and take notes on the key concepts for JOINT OF THE UPPER LIMB."
            ],
            "key": [
              "Core principles and worked examples for JOINT OF THE UPPER LIMB"
            ]
          },
          {
            "id": "3.3",
            "title": "SHOULDER JOINT (GLENOHUMERAL JOINT)",
            "mins": 20,
            "videos": [
              "https://www.youtube.com/watch?v=-pycw-4rSE8",
              "https://www.youtube.com/watch?v=73d7OzQRPrQ"
            ],
            "notes": [
              "Watch the embedded lecture videos above and take notes on the key concepts for SHOULDER JOINT (GLENOHUMERAL JOINT)."
            ],
            "key": [
              "Core principles and worked examples for SHOULDER JOINT (GLENOHUMERAL JOINT)"
            ]
          },
          {
            "id": "3.4",
            "title": "PECTORAL (CHEST) REGION AND THE MAMMARY GLAND (BREAST)",
            "mins": 20,
            "videos": [
              "https://www.youtube.com/watch?v=P-kMR5eNoHE",
              "https://www.youtube.com/watch?v=86hUY74gjGg"
            ],
            "notes": [
              "Watch the embedded lecture videos above and take notes on the key concepts for PECTORAL (CHEST) REGION AND THE MAMMARY GLAND (BREAST)."
            ],
            "key": [
              "Core principles and worked examples for PECTORAL (CHEST) REGION AND THE MAMMARY GLAND (BREAST)"
            ]
          },
          {
            "id": "3.5",
            "title": "AXILLA (THE REGION OF THE ARMPIT), AXILLARY ARTERY AND VEIN",
            "mins": 20,
            "videos": [
              "https://www.youtube.com/watch?v=AXpYNVLQhO0",
              "https://www.youtube.com/watch?v=M0jOdAo6_Go",
              "https://www.youtube.com/watch?v=IjwDbDy1lTY"
            ],
            "notes": [
              "Watch the embedded lecture videos above and take notes on the key concepts for AXILLA (THE REGION OF THE ARMPIT), AXILLARY ARTERY AND VEIN."
            ],
            "key": [
              "Core principles and worked examples for AXILLA (THE REGION OF THE ARMPIT), AXILLARY ARTERY AND VEIN"
            ]
          },
          {
            "id": "3.6",
            "title": "BRACHIAL PLEXUS ( THE NETWORK OF NERVE AT EACH SIDE OF THE NECK)",
            "mins": 20,
            "videos": [
              "https://www.youtube.com/watch?v=EgPAzZiIDxk"
            ],
            "notes": [
              "Watch the embedded lecture video above and take notes on the key concepts for BRACHIAL PLEXUS ( THE NETWORK OF NERVE AT EACH SIDE OF THE NECK)."
            ],
            "key": [
              "Core principles and worked examples for BRACHIAL PLEXUS ( THE NETWORK OF NERVE AT EACH SIDE OF THE NECK)"
            ]
          },
          {
            "id": "3.7",
            "title": "CUBITAL FOSSA ( THE DEPRESSION IN FRONT OF THE ELBOW JOINT)",
            "mins": 20,
            "videos": [
              "https://www.youtube.com/watch?v=jxeVgnYX9hw"
            ],
            "notes": [
              "Watch the embedded lecture video above and take notes on the key concepts for CUBITAL FOSSA ( THE DEPRESSION IN FRONT OF THE ELBOW JOINT)."
            ],
            "key": [
              "Core principles and worked examples for CUBITAL FOSSA ( THE DEPRESSION IN FRONT OF THE ELBOW JOINT)"
            ]
          },
          {
            "id": "3.8",
            "title": "ANATOMICAL SNUFF BOX (A DEPRESSION BETWEEN THE THUMB AND THE WRIST)",
            "mins": 20,
            "videos": [
              "https://www.youtube.com/watch?v=IVi60uA2XRQ",
              "https://www.youtube.com/watch?v=VYK3OXUD-xs"
            ],
            "notes": [
              "Watch the embedded lecture videos above and take notes on the key concepts for ANATOMICAL SNUFF BOX (A DEPRESSION BETWEEN THE THUMB AND THE WRIST)."
            ],
            "key": [
              "Core principles and worked examples for ANATOMICAL SNUFF BOX (A DEPRESSION BETWEEN THE THUMB AND THE WRIST)"
            ]
          }
        ]
      }
    ]
  },
  "CHE 315": {
    "title": "Instrumental Methods of Analysis",
    "thumbnail": "https://i.ytimg.com/vi/9gmNSJ5zLN0/hqdefault.jpg",
    "about": "Analytical process, figures of merit, electromagnetic radiation, UV-Vis and IR spectroscopy, flame photometry, AAS, luminescence, and sampling techniques.",
    "learn": [
      "Understand the analytical process and evaluate figures of merit",
      "Explain electromagnetic waves, absorption, and emission spectra",
      "Apply UV-Vis, IR spectroscopy, flame photometry, AAS, and fluorescence",
      "Select appropriate sampling techniques in analytical chemistry"
    ],
    "topics": [
      {
        "title": "Analytical Foundations & Radiation",
        "subs": [
          {
            "id": "1.1",
            "title": "The Analytical Process: How Analytical Chemistry is Done",
            "mins": 18,
            "videos": [
              "https://youtu.be/9gmNSJ5zLN0?si=-YhkbjeRDYmFddxf"
            ],
            "notes": [
              "Watch the embedded lecture video above and take notes on the key concepts for The Analytical Process: How Analytical Chemistry is Done."
            ],
            "key": [
              "Core principles and worked examples for The Analytical Process: How Analytical Chemistry is Done"
            ]
          },
          {
            "id": "1.2",
            "title": "Figures of Merit in Analytical Chemistry",
            "mins": 25,
            "videos": [
              "https://youtube.com/playlist?list=PLvRkA5MhqcLrvyfFz5gC39MHx76w8Zj0Q&si=ODTfABw-uoiA9ZXU"
            ],
            "notes": [
              "Watch the embedded lecture video above and take notes on the key concepts for Figures of Merit in Analytical Chemistry."
            ],
            "key": [
              "Core principles and worked examples for Figures of Merit in Analytical Chemistry"
            ]
          },
          {
            "id": "1.3",
            "title": "Instrumental Methods of Analysis: An Introduction",
            "mins": 18,
            "videos": [
              "https://youtu.be/GG7n4xcgsZI?si=Kt5SSltKd2c9weum"
            ],
            "notes": [
              "Watch the embedded lecture video above and take notes on the key concepts for Instrumental Methods of Analysis: An Introduction."
            ],
            "key": [
              "Core principles and worked examples for Instrumental Methods of Analysis: An Introduction"
            ]
          },
          {
            "id": "1.4",
            "title": "What are Electromagnetic Waves?",
            "mins": 22,
            "videos": [
              "https://youtube.com/playlist?list=PLvRkA5MhqcLopMDdF4p-W09NWGj_O6jWH&si=zaOcJe8k7PZOb5-Q"
            ],
            "notes": [
              "Watch the embedded lecture video above and take notes on the key concepts for What are Electromagnetic Waves?."
            ],
            "key": [
              "Core principles and worked examples for What are Electromagnetic Waves?"
            ]
          },
          {
            "id": "1.5",
            "title": "Electromagnetic Spectrum: An Introduction",
            "mins": 18,
            "videos": [
              "https://youtu.be/FrfcjNTapCU?si=JyVwT0Ayjkgxb79u"
            ],
            "notes": [
              "Watch the embedded lecture video above and take notes on the key concepts for Electromagnetic Spectrum: An Introduction."
            ],
            "key": [
              "Core principles and worked examples for Electromagnetic Spectrum: An Introduction"
            ]
          },
          {
            "id": "1.6",
            "title": "Absorption and Emission of Electromagnetic Radiation",
            "mins": 20,
            "videos": [
              "https://youtu.be/j_MX9tA073s?si=-JpdYsGe4XuEGSyM"
            ],
            "notes": [
              "Watch the embedded lecture video above and take notes on the key concepts for Absorption and Emission of Electromagnetic Radiation."
            ],
            "key": [
              "Core principles and worked examples for Absorption and Emission of Electromagnetic Radiation"
            ]
          }
        ]
      },
      {
        "title": "Spectroscopy, Spectrometry & Sampling",
        "subs": [
          {
            "id": "2.1",
            "title": "UV-Visible Spectroscopy",
            "mins": 28,
            "videos": [
              "https://youtube.com/playlist?list=PLvRkA5MhqcLq4LpRZcyibJxv3yMt7cRtk&si=bdVEs3rhClZraPcm"
            ],
            "notes": [
              "Watch the embedded lecture video above and take notes on the key concepts for UV-Visible Spectroscopy."
            ],
            "key": [
              "Core principles and worked examples for UV-Visible Spectroscopy"
            ]
          },
          {
            "id": "2.2",
            "title": "Infrared Spectroscopy",
            "mins": 28,
            "videos": [
              "https://youtube.com/playlist?list=PLvRkA5MhqcLp2uMarkxAELHz0oq9SjK2S&si=c_ORy3fET6zR4EGO"
            ],
            "notes": [
              "Watch the embedded lecture video above and take notes on the key concepts for Infrared Spectroscopy."
            ],
            "key": [
              "Core principles and worked examples for Infrared Spectroscopy"
            ]
          },
          {
            "id": "2.3",
            "title": "Flame Photometry (Flame Emission Spectroscopy)",
            "mins": 18,
            "videos": [
              "https://youtu.be/2tJqZStFwjU?si=pSuD3VjRWr7ZcfHN"
            ],
            "notes": [
              "Watch the embedded lecture video above and take notes on the key concepts for Flame Photometry (Flame Emission Spectroscopy)."
            ],
            "key": [
              "Core principles and worked examples for Flame Photometry (Flame Emission Spectroscopy)"
            ]
          },
          {
            "id": "2.4",
            "title": "Atomic Absorption Spectrometry",
            "mins": 20,
            "videos": [
              "https://youtu.be/d51XSG3i4vg?si=y-Yb2Ein1Gcq2SBI"
            ],
            "notes": [
              "Watch the embedded lecture video above and take notes on the key concepts for Atomic Absorption Spectrometry."
            ],
            "key": [
              "Core principles and worked examples for Atomic Absorption Spectrometry"
            ]
          },
          {
            "id": "2.5",
            "title": "Fluorescence and Phosphorescence",
            "mins": 20,
            "videos": [
              "https://youtu.be/kBFQET5M_wY?si=ghqaNXv5ctCFJIuD"
            ],
            "notes": [
              "Watch the embedded lecture video above and take notes on the key concepts for Fluorescence and Phosphorescence."
            ],
            "key": [
              "Core principles and worked examples for Fluorescence and Phosphorescence"
            ]
          },
          {
            "id": "2.6",
            "title": "Sampling, Sampling Techniques and Methods in Analytical Chemistry",
            "mins": 20,
            "videos": [
              "https://youtu.be/-dkv9SCTxBs?si=OCmtdrBKBsEwluAd"
            ],
            "notes": [
              "Watch the embedded lecture video above and take notes on the key concepts for Sampling, Sampling Techniques and Methods in Analytical Chemistry."
            ],
            "key": [
              "Core principles and worked examples for Sampling, Sampling Techniques and Methods in Analytical Chemistry"
            ]
          }
        ]
      }
    ]
  },
  "MEE 101": {
    "title": "Engineering Drawing I",
    "thumbnail": "https://i.ytimg.com/vi/0Q6QwvtjVm8/hqdefault.jpg",
    "about": "Foundational engineering graphics covering drawing instruments, paper sizes, lettering, geometrical construction, tangency, pictorial drawing, orthographic projection, and surface development.",
    "learn": [
      "Use standard engineering drawing instruments, paper layouts, and line types",
      "Perform geometrical constructions, bisections, polygons, and tangency",
      "Create isometric, oblique, perspective, and orthographic projections",
      "Apply dimensioning and develop simple geometric surfaces"
    ],
    "topics": [
      {
        "title": "Foundations & Geometrical Construction",
        "subs": [
          {
            "id": "1.1",
            "title": "Instruments for Engineering Drawing and their Uses",
            "mins": 15,
            "videos": [
              "https://www.youtube.com/watch?v=0Q6QwvtjVm8"
            ],
            "notes": [
              "Watch the embedded lecture video above and take notes on the key concepts for Instruments for Engineering Drawing and their Uses."
            ],
            "key": [
              "Core principles and worked examples for Instruments for Engineering Drawing and their Uses"
            ]
          },
          {
            "id": "1.2",
            "title": "Drawing Paper Sizes, Margins and Title Blocks",
            "mins": 15,
            "videos": [
              "https://www.youtube.com/watch?v=OOMLwD0ogrk"
            ],
            "notes": [
              "Watch the embedded lecture video above and take notes on the key concepts for Drawing Paper Sizes, Margins and Title Blocks."
            ],
            "key": [
              "Core principles and worked examples for Drawing Paper Sizes, Margins and Title Blocks"
            ]
          },
          {
            "id": "1.3",
            "title": "Lettering and Types of Line",
            "mins": 15,
            "videos": [
              "https://www.youtube.com/watch?v=AK4p_xZLeFY"
            ],
            "notes": [
              "Watch the embedded lecture video above and take notes on the key concepts for Lettering and Types of Line."
            ],
            "key": [
              "Core principles and worked examples for Lettering and Types of Line"
            ]
          },
          {
            "id": "1.4",
            "title": "Geometrical Construction: Bisection of Lines and Angles and their Applications",
            "mins": 20,
            "videos": [
              "https://www.youtube.com/watch?v=Vb6Ftyc5-Y4"
            ],
            "notes": [
              "Watch the embedded lecture video above and take notes on the key concepts for Geometrical Construction: Bisection of Lines and Angles and their Applications."
            ],
            "key": [
              "Core principles and worked examples for Geometrical Construction: Bisection of Lines and Angles and their Applications"
            ]
          },
          {
            "id": "1.5",
            "title": "Polygon, Tangency, Locus of Simple Mechanisms",
            "mins": 20,
            "videos": [
              "https://www.youtube.com/watch?v=RvgKKN20Vws"
            ],
            "notes": [
              "Watch the embedded lecture video above and take notes on the key concepts for Polygon, Tangency, Locus of Simple Mechanisms."
            ],
            "key": [
              "Core principles and worked examples for Polygon, Tangency, Locus of Simple Mechanisms"
            ]
          }
        ]
      },
      {
        "title": "Projections, Dimensioning & Development",
        "subs": [
          {
            "id": "2.1",
            "title": "Pictorial Drawing: Isometric, Oblique and Perspectives",
            "mins": 20,
            "videos": [
              "https://www.youtube.com/watch?v=8GO0u7mRxvI"
            ],
            "notes": [
              "Watch the embedded lecture video above and take notes on the key concepts for Pictorial Drawing: Isometric, Oblique and Perspectives."
            ],
            "key": [
              "Core principles and worked examples for Pictorial Drawing: Isometric, Oblique and Perspectives"
            ]
          },
          {
            "id": "2.2",
            "title": "Orthographic Projection",
            "mins": 20,
            "videos": [
              "https://www.youtube.com/watch?v=dKNnTxwSS-Q"
            ],
            "notes": [
              "Watch the embedded lecture video above and take notes on the key concepts for Orthographic Projection."
            ],
            "key": [
              "Core principles and worked examples for Orthographic Projection"
            ]
          },
          {
            "id": "2.3",
            "title": "Dimensioning and Development of Simple Shapes",
            "mins": 35,
            "videos": [
              "https://www.youtube.com/watch?v=FBR8o8jA4Q8"
            ],
            "notes": [
              "Watch the embedded lecture video above and take notes on the key concepts for Dimensioning and Development of Simple Shapes."
            ],
            "key": [
              "Core principles and worked examples for Dimensioning and Development of Simple Shapes"
            ]
          }
        ]
      }
    ]
  },
  "BIO 102": {
    "title": "General Biology II",
    "thumbnail": "https://i.ytimg.com/vi/7Qg4KHUzFYg/hqdefault.jpg",
    "about": "General Biology II covering The Form and Function of Lower Invertebrates: Protozoans, Coelenterates, Platyhelminthes, Nematodes, Annelids, Ecological Adaptations of these Animal Forms, Structural, Functional and Evolutionary Study of Protozoans, Structural, Functional and Evolutionary Study of Coelenterates, and more.",
    "learn": [
      "Understand The Form and Function of Lower Invertebrates: Protozoans, Coelenterates, Platyhelminthes, Nematodes, Annelids",
      "Understand Ecological Adaptations of these Animal Forms",
      "Understand Structural, Functional and Evolutionary Study of Protozoans",
      "Understand Structural, Functional and Evolutionary Study of Coelenterates"
    ],
    "topics": [
      {
        "title": "Course Topics",
        "subs": [
          {
            "id": "1.1",
            "title": "The Form and Function of Lower Invertebrates: Protozoans, Coelenterates, Platyhelminthes, Nematodes, Annelids",
            "mins": 20,
            "videos": [
              "https://www.youtube.com/watch?v=7Qg4KHUzFYg"
            ],
            "notes": [
              "Watch the embedded lecture video above and take notes on the key concepts for The Form and Function of Lower Invertebrates: Protozoans, Coelenterates, Platyhelminthes, Nematodes, Annelids."
            ],
            "key": [
              "Core principles and worked examples for The Form and Function of Lower Invertebrates: Protozoans, Coelenterates, Platyhelminthes, Nematodes, Annelids"
            ]
          },
          {
            "id": "1.2",
            "title": "Ecological Adaptations of these Animal Forms",
            "mins": 20,
            "videos": [
              "https://www.youtube.com/watch?v=kVaF-O0cVoo"
            ],
            "notes": [
              "Watch the embedded lecture video above and take notes on the key concepts for Ecological Adaptations of these Animal Forms."
            ],
            "key": [
              "Core principles and worked examples for Ecological Adaptations of these Animal Forms"
            ]
          },
          {
            "id": "1.3",
            "title": "Structural, Functional and Evolutionary Study of Protozoans",
            "mins": 20,
            "videos": [
              "https://www.youtube.com/watch?v=0NBQxasH4CY"
            ],
            "notes": [
              "Watch the embedded lecture video above and take notes on the key concepts for Structural, Functional and Evolutionary Study of Protozoans."
            ],
            "key": [
              "Core principles and worked examples for Structural, Functional and Evolutionary Study of Protozoans"
            ]
          },
          {
            "id": "1.4",
            "title": "Structural, Functional and Evolutionary Study of Coelenterates",
            "mins": 20,
            "videos": [
              "https://www.youtube.com/watch?v=q_rt8GzYcgg"
            ],
            "notes": [
              "Watch the embedded lecture video above and take notes on the key concepts for Structural, Functional and Evolutionary Study of Coelenterates."
            ],
            "key": [
              "Core principles and worked examples for Structural, Functional and Evolutionary Study of Coelenterates"
            ]
          },
          {
            "id": "1.5",
            "title": "Structural, Functional and Evolutionary Study of Platehelminthes",
            "mins": 20,
            "videos": [
              "https://www.youtube.com/watch?v=bp86b0oQlMQ"
            ],
            "notes": [
              "Watch the embedded lecture video above and take notes on the key concepts for Structural, Functional and Evolutionary Study of Platehelminthes."
            ],
            "key": [
              "Core principles and worked examples for Structural, Functional and Evolutionary Study of Platehelminthes"
            ]
          },
          {
            "id": "1.6",
            "title": "Structural, Functional and Evolutionary Study of Nematodes",
            "mins": 20,
            "videos": [
              "https://www.youtube.com/watch?v=s32k8hduu18"
            ],
            "notes": [
              "Watch the embedded lecture video above and take notes on the key concepts for Structural, Functional and Evolutionary Study of Nematodes."
            ],
            "key": [
              "Core principles and worked examples for Structural, Functional and Evolutionary Study of Nematodes"
            ]
          },
          {
            "id": "1.7",
            "title": "Structural, Functional and Evolutionary Study of Annelids",
            "mins": 20,
            "videos": [
              "https://www.youtube.com/watch?v=NaFhM9fviAs"
            ],
            "notes": [
              "Watch the embedded lecture video above and take notes on the key concepts for Structural, Functional and Evolutionary Study of Annelids."
            ],
            "key": [
              "Core principles and worked examples for Structural, Functional and Evolutionary Study of Annelids"
            ]
          },
          {
            "id": "1.8",
            "title": "Structural, Functional and Evolutionary Study of Arthropods",
            "mins": 20,
            "videos": [
              "https://www.youtube.com/watch?v=lXbY51meIRQ"
            ],
            "notes": [
              "Watch the embedded lecture video above and take notes on the key concepts for Structural, Functional and Evolutionary Study of Arthropods."
            ],
            "key": [
              "Core principles and worked examples for Structural, Functional and Evolutionary Study of Arthropods"
            ]
          },
          {
            "id": "1.9",
            "title": "Structural, Functional and Evolutionary Study of Echinoderms",
            "mins": 20,
            "videos": [
              "https://www.youtube.com/watch?v=lXbY51meIRQ"
            ],
            "notes": [
              "Watch the embedded lecture video above and take notes on the key concepts for Structural, Functional and Evolutionary Study of Echinoderms."
            ],
            "key": [
              "Core principles and worked examples for Structural, Functional and Evolutionary Study of Echinoderms"
            ]
          },
          {
            "id": "1.10",
            "title": "Structural, Functional and Evolutionary Study of Molluscs",
            "mins": 20,
            "videos": [
              "https://www.youtube.com/watch?v=RxGxZtxXLbk"
            ],
            "notes": [
              "Watch the embedded lecture video above and take notes on the key concepts for Structural, Functional and Evolutionary Study of Molluscs."
            ],
            "key": [
              "Core principles and worked examples for Structural, Functional and Evolutionary Study of Molluscs"
            ]
          },
          {
            "id": "1.11",
            "title": "Evolutionary sequence in the Form and Functions of Protochordates and Various Classes of Vertebrates",
            "mins": 20,
            "videos": [
              "https://www.youtube.com/watch?v=65XLXu1Fa_U",
              "https://www.youtube.com/watch?v=TbnkEKknRkc"
            ],
            "notes": [
              "Watch the embedded lecture videos above and take notes on the key concepts for Evolutionary sequence in the Form and Functions of Protochordates and Various Classes of Vertebrates."
            ],
            "key": [
              "Core principles and worked examples for Evolutionary sequence in the Form and Functions of Protochordates and Various Classes of Vertebrates"
            ]
          },
          {
            "id": "1.12",
            "title": "Introduction to Ecology: Relationships Between Organisms and Their Environment; Ecological Facts in Terrestrial and Aquatic Habitats",
            "mins": 20,
            "videos": [
              "https://www.youtube.com/watch?v=9dAcEBXAFoo",
              "https://www.youtube.com/watch?v=E6WAQpRulhA"
            ],
            "notes": [
              "Watch the embedded lecture videos above and take notes on the key concepts for Introduction to Ecology: Relationships Between Organisms and Their Environment; Ecological Facts in Terrestrial and Aquatic Habitats."
            ],
            "key": [
              "Core principles and worked examples for Introduction to Ecology: Relationships Between Organisms and Their Environment; Ecological Facts in Terrestrial and Aquatic Habitats"
            ]
          }
        ]
      }
    ]
  },
  "CHE 102": {
    "title": "General Chemistry II",
    "thumbnail": "https://i.ytimg.com/vi/ipecRvzPbX4/hqdefault.jpg",
    "about": "General Chemistry II covering Historical Survey of the Development and Importance of Organic Chemistry, Nomenclature and Classes of Organic Compounds, Purification of Organic Compounds, Qualitative and Quantitative Organic Chemistry, and more.",
    "learn": [
      "Understand Historical Survey of the Development and Importance of Organic Chemistry",
      "Understand Nomenclature and Classes of Organic Compounds",
      "Understand Purification of Organic Compounds",
      "Understand Qualitative and Quantitative Organic Chemistry"
    ],
    "topics": [
      {
        "title": "Course Topics",
        "subs": [
          {
            "id": "1.1",
            "title": "Historical Survey of the Development and Importance of Organic Chemistry",
            "mins": 20,
            "videos": [
              "https://www.youtube.com/watch?v=ipecRvzPbX4",
              "https://www.youtube.com/watch?v=NHR4UBI0BBI"
            ],
            "notes": [
              "Watch the embedded lecture videos above and take notes on the key concepts for Historical Survey of the Development and Importance of Organic Chemistry."
            ],
            "key": [
              "Core principles and worked examples for Historical Survey of the Development and Importance of Organic Chemistry"
            ]
          },
          {
            "id": "1.2",
            "title": "Nomenclature and Classes of Organic Compounds",
            "mins": 20,
            "videos": [
              "https://www.youtube.com/watch?v=PYZJXWBMqBE"
            ],
            "notes": [
              "Watch the embedded lecture video above and take notes on the key concepts for Nomenclature and Classes of Organic Compounds."
            ],
            "key": [
              "Core principles and worked examples for Nomenclature and Classes of Organic Compounds"
            ]
          },
          {
            "id": "1.3",
            "title": "Purification of Organic Compounds",
            "mins": 20,
            "videos": [
              "https://www.youtube.com/watch?v=KfWnDGDWWVI"
            ],
            "notes": [
              "Watch the embedded lecture video above and take notes on the key concepts for Purification of Organic Compounds."
            ],
            "key": [
              "Core principles and worked examples for Purification of Organic Compounds"
            ]
          },
          {
            "id": "1.4",
            "title": "Qualitative and Quantitative Organic Chemistry",
            "mins": 20,
            "videos": [
              "https://www.youtube.com/watch?v=5rUVYWfZOb8"
            ],
            "notes": [
              "Watch the embedded lecture video above and take notes on the key concepts for Qualitative and Quantitative Organic Chemistry."
            ],
            "key": [
              "Core principles and worked examples for Qualitative and Quantitative Organic Chemistry"
            ]
          },
          {
            "id": "1.5",
            "title": "Stereo-chemistry",
            "mins": 20,
            "videos": [
              "https://www.youtube.com/watch?v=Bw_cetheReo"
            ],
            "notes": [
              "Watch the embedded lecture video above and take notes on the key concepts for Stereo-chemistry."
            ],
            "key": [
              "Core principles and worked examples for Stereo-chemistry"
            ]
          },
          {
            "id": "1.6",
            "title": "Determination of Structure of Organic Compounds",
            "mins": 20,
            "videos": [
              "https://www.youtube.com/watch?v=fb-53bjXuJM"
            ],
            "notes": [
              "Watch the embedded lecture video above and take notes on the key concepts for Determination of Structure of Organic Compounds."
            ],
            "key": [
              "Core principles and worked examples for Determination of Structure of Organic Compounds"
            ]
          },
          {
            "id": "1.7",
            "title": "Electronic Theory in Organic Chemistry",
            "mins": 20,
            "videos": [
              "https://www.youtube.com/watch?v=tbeH1KfvANs"
            ],
            "notes": [
              "Watch the embedded lecture video above and take notes on the key concepts for Electronic Theory in Organic Chemistry."
            ],
            "key": [
              "Core principles and worked examples for Electronic Theory in Organic Chemistry"
            ]
          },
          {
            "id": "1.8",
            "title": "Saturated Hydrocarbons: Alkanes",
            "mins": 20,
            "videos": [
              "https://www.youtube.com/watch?v=I-3_x4hpchI"
            ],
            "notes": [
              "Watch the embedded lecture video above and take notes on the key concepts for Saturated Hydrocarbons: Alkanes."
            ],
            "key": [
              "Core principles and worked examples for Saturated Hydrocarbons: Alkanes"
            ]
          },
          {
            "id": "1.9",
            "title": "Unsaturated Hydrocarbons: Alkenes",
            "mins": 20,
            "videos": [
              "https://www.youtube.com/watch?v=RgbQya8HXBM"
            ],
            "notes": [
              "Watch the embedded lecture video above and take notes on the key concepts for Unsaturated Hydrocarbons: Alkenes."
            ],
            "key": [
              "Core principles and worked examples for Unsaturated Hydrocarbons: Alkenes"
            ]
          },
          {
            "id": "1.10",
            "title": "Unsaturated Hydrocarbons: Alkynes",
            "mins": 20,
            "videos": [
              "https://www.youtube.com/watch?v=o_yYfIR7TBg"
            ],
            "notes": [
              "Watch the embedded lecture video above and take notes on the key concepts for Unsaturated Hydrocarbons: Alkynes."
            ],
            "key": [
              "Core principles and worked examples for Unsaturated Hydrocarbons: Alkynes"
            ]
          },
          {
            "id": "1.11",
            "title": "Unsaturated Hydrocarbons: Aromatics",
            "mins": 20,
            "videos": [
              "https://www.youtube.com/watch?v=kXFEex-dABU"
            ],
            "notes": [
              "Watch the embedded lecture video above and take notes on the key concepts for Unsaturated Hydrocarbons: Aromatics."
            ],
            "key": [
              "Core principles and worked examples for Unsaturated Hydrocarbons: Aromatics"
            ]
          },
          {
            "id": "1.12",
            "title": "Functional Groups: Carbonyls, Carboxylic Acids, Hydroxyl, Halides etc",
            "mins": 20,
            "videos": [
              "https://www.youtube.com/watch?v=m9jM8lWxrAE"
            ],
            "notes": [
              "Watch the embedded lecture video above and take notes on the key concepts for Functional Groups: Carbonyls, Carboxylic Acids, Hydroxyl, Halides etc."
            ],
            "key": [
              "Core principles and worked examples for Functional Groups: Carbonyls, Carboxylic Acids, Hydroxyl, Halides etc"
            ]
          },
          {
            "id": "1.13",
            "title": "Periodic Table and Periodic Properties: Periodic Law, Moseley’s Law etc",
            "mins": 20,
            "videos": [
              "https://www.youtube.com/watch?v=hePb00CqvP0",
              "https://www.youtube.com/watch?v=Crut4GvgU6g"
            ],
            "notes": [
              "Watch the embedded lecture videos above and take notes on the key concepts for Periodic Table and Periodic Properties: Periodic Law, Moseley’s Law etc."
            ],
            "key": [
              "Core principles and worked examples for Periodic Table and Periodic Properties: Periodic Law, Moseley’s Law etc"
            ]
          },
          {
            "id": "1.14",
            "title": "Structure of Solids; Molecular and Ionic Forces",
            "mins": 20,
            "videos": [
              "https://www.youtube.com/watch?v=O82d8aiIS5Y"
            ],
            "notes": [
              "Watch the embedded lecture video above and take notes on the key concepts for Structure of Solids; Molecular and Ionic Forces."
            ],
            "key": [
              "Core principles and worked examples for Structure of Solids; Molecular and Ionic Forces"
            ]
          }
        ]
      }
    ]
  },
  "CHM 101": {
    "title": "General Chemistry I",
    "thumbnail": "https://i.ytimg.com/vi/-KfG8kH-r3Y/hqdefault.jpg",
    "about": "General Chemistry I covering Atoms: Atomic Structures and Modern Electronic Theory of Atoms, Aufbau Method, Hund’s Rule, Pauli Exclusion Principles, Chemical Kinetics: Definition of Reaction Rate and Factors that affect Chemical Kinetics, Chemical Kinetics: Rate Law, Rate Order and Calculations, and more.",
    "learn": [
      "Understand Atoms: Atomic Structures and Modern Electronic Theory of Atoms",
      "Understand Aufbau Method, Hund’s Rule, Pauli Exclusion Principles",
      "Understand Chemical Kinetics: Definition of Reaction Rate and Factors that affect Chemical Kinetics",
      "Understand Chemical Kinetics: Rate Law, Rate Order and Calculations"
    ],
    "topics": [
      {
        "title": "Course Topics",
        "subs": [
          {
            "id": "1.1",
            "title": "Atoms: Atomic Structures and Modern Electronic Theory of Atoms",
            "mins": 20,
            "videos": [
              "https://www.youtube.com/watch?v=-KfG8kH-r3Y",
              "https://www.youtube.com/watch?v=5Oh1XFXUoQ4",
              "https://www.youtube.com/watch?v=ZtB0vJMGve4",
              "https://www.youtube.com/watch?v=_BtzXojuM1o",
              "https://www.youtube.com/watch?v=_AWZZP3J5Nw",
              "https://www.youtube.com/watch?v=l2yuDvwYq5g",
              "https://www.youtube.com/watch?v=9WFxkxFXb20",
              "https://www.youtube.com/watch?v=fxdYta_Olv0",
              "https://www.youtube.com/watch?v=qYHsThZWydY",
              "https://www.youtube.com/watch?v=0IiHPKAvo7g",
              "https://www.youtube.com/watch?v=9CKDQE35qXQ",
              "https://www.youtube.com/watch?v=G7sRfdAq4M8",
              "https://www.youtube.com/watch?v=da0T6iWA0us",
              "https://www.youtube.com/watch?v=TR2iR3CZLcw",
              "https://www.youtube.com/watch?v=OHhnm2p5G3o",
              "https://www.youtube.com/watch?v=eI-tmv4DLEk",
              "https://www.youtube.com/watch?v=YE2xaMsoGFU",
              "https://www.youtube.com/watch?v=9TVOlTolKFA",
              "https://www.youtube.com/watch?v=gH1R87ahFvA",
              "https://www.youtube.com/watch?v=eBTNzScLUg4",
              "https://www.youtube.com/watch?v=ly0ywRdVG_M",
              "https://www.youtube.com/watch?v=sxE95VOY-YY",
              "https://www.youtube.com/watch?v=rbmPpgASUAY",
              "https://www.youtube.com/watch?v=sNQsdrqsD_s",
              "https://www.youtube.com/watch?v=i6zyPOSreCg",
              "https://www.youtube.com/watch?v=acdkMeEKCNQ",
              "https://www.youtube.com/watch?v=aAV2DMAI5f8",
              "https://www.youtube.com/watch?v=gi337Mx7wTc",
              "https://www.youtube.com/watch?v=SBSnSnThgDE",
              "https://www.youtube.com/watch?v=pSJeMJaCkVU",
              "https://www.youtube.com/watch?v=65dDZulPhtg",
              "https://www.youtube.com/watch?v=JT18bDAadQ0",
              "https://www.youtube.com/watch?v=bagegEZBtOs",
              "https://www.youtube.com/watch?v=w-WhwWNC8-Q",
              "https://www.youtube.com/watch?v=ALNSIAnm-EQ",
              "https://www.youtube.com/watch?v=okolv1y6IlE",
              "https://www.youtube.com/watch?v=ieoz7YMb330",
              "https://www.youtube.com/watch?v=ouOIhbiP5wk",
              "https://www.youtube.com/watch?v=uDFLHTDJ4XA",
              "https://www.youtube.com/watch?v=3agUL7-ezXk",
              "https://www.youtube.com/watch?v=KrJnnwLDY6o",
              "https://www.youtube.com/watch?v=FXBEh7nd9KQ",
              "https://www.youtube.com/watch?v=f_P_40VO8uE",
              "https://www.youtube.com/watch?v=5rSgduXqhhU",
              "https://www.youtube.com/watch?v=eM5mDnQX0k8",
              "https://www.youtube.com/watch?v=GJ4Mds0CWLE",
              "https://www.youtube.com/watch?v=stu2omPRvbs",
              "https://www.youtube.com/watch?v=r7PfTMAFYgs",
              "https://www.youtube.com/watch?v=EowJsC7phzw",
              "https://www.youtube.com/watch?v=c_zHROisdP4",
              "https://www.youtube.com/watch?v=irYPta9G_sw",
              "https://www.youtube.com/watch?v=V15Vf61rs-A",
              "https://www.youtube.com/watch?v=Bj3fr5pEn7U",
              "https://www.youtube.com/watch?v=ZheOYv2e5wo",
              "https://www.youtube.com/watch?v=mpHQZ1PrkUI",
              "https://www.youtube.com/watch?v=Ch16s4kYH1Q",
              "https://www.youtube.com/watch?v=RFCtPjZ4Vzk",
              "https://www.youtube.com/watch?v=i1EPgeu_fJ8",
              "https://www.youtube.com/watch?v=iUARzSxcKzk",
              "https://www.youtube.com/watch?v=3zmeVamEsWI",
              "https://www.youtube.com/watch?v=7Cfq0ilw7ps",
              "https://www.youtube.com/watch?v=74-X94OP2XI",
              "https://www.youtube.com/watch?v=IWtkhAv4RTo",
              "https://www.youtube.com/watch?v=-7UloVZFG00",
              "https://www.youtube.com/watch?v=hhEfqa_x7RQ",
              "https://www.youtube.com/watch?v=w1njGAkc8og",
              "https://www.youtube.com/watch?v=JbEo46uV6d4",
              "https://www.youtube.com/watch?v=bGmbyztdCHE",
              "https://www.youtube.com/watch?v=JeSSucG-CVw",
              "https://www.youtube.com/watch?v=gl_QAO5y9Ig",
              "https://www.youtube.com/watch?v=uvR7zNJ1KoI",
              "https://www.youtube.com/watch?v=FyALsC4IX9Y",
              "https://www.youtube.com/watch?v=mP2Yg8alyR0",
              "https://www.youtube.com/watch?v=2U2DBWWo6nc",
              "https://www.youtube.com/watch?v=iIJD8RNLpS0",
              "https://www.youtube.com/watch?v=LnGIKtx_udE",
              "https://www.youtube.com/watch?v=MYmrWHzT1oI",
              "https://www.youtube.com/watch?v=VatDpKMJ-BU",
              "https://www.youtube.com/watch?v=ACSKrg2RBmY",
              "https://www.youtube.com/watch?v=s4OFBa7Uans",
              "https://www.youtube.com/watch?v=d8vWIGf2mGE",
              "https://www.youtube.com/watch?v=0jhNouV9TNo",
              "https://www.youtube.com/watch?v=npyvZSBqyc0",
              "https://www.youtube.com/watch?v=ciEpkUklLfY",
              "https://www.youtube.com/watch?v=UfTJrAPjeys",
              "https://www.youtube.com/watch?v=e2FAAMlAJ3c",
              "https://www.youtube.com/watch?v=j0hI-a6EWWo",
              "https://www.youtube.com/watch?v=dF5lB7gRtcA",
              "https://www.youtube.com/watch?v=HFgcCTCj1J4",
              "https://www.youtube.com/watch?v=Bl9GlSGrP9I",
              "https://www.youtube.com/watch?v=8P5NlpxGT7Y",
              "https://www.youtube.com/watch?v=C6iFuluQvJk",
              "https://www.youtube.com/watch?v=W2g2iP83JoI",
              "https://www.youtube.com/watch?v=v8r_AU_TlPg",
              "https://www.youtube.com/watch?v=I0b_i6-HLBA",
              "https://www.youtube.com/watch?v=uZ2d79NFx2w",
              "https://www.youtube.com/watch?v=RszgzH_2A9k",
              "https://www.youtube.com/watch?v=Czo2rIai5u0",
              "https://www.youtube.com/watch?v=iaZ96KaQ44c",
              "https://www.youtube.com/watch?v=pFaYMR2UAGE",
              "https://www.youtube.com/watch?v=hPY7d6GUEV0",
              "https://www.youtube.com/watch?v=XTiR7F6FzNc",
              "https://www.youtube.com/watch?v=p8Mqx6CrDis",
              "https://www.youtube.com/watch?v=J7YRwU7IV8Q",
              "https://www.youtube.com/watch?v=1obOU5CxoQ4",
              "https://www.youtube.com/watch?v=OOD4Wg_TwX4",
              "https://www.youtube.com/watch?v=drZe2cCu-mc",
              "https://www.youtube.com/watch?v=iAsP-9m2aH0",
              "https://www.youtube.com/watch?v=GL3gCBUua4c",
              "https://www.youtube.com/watch?v=qDrcHR4tSdE",
              "https://www.youtube.com/watch?v=F2cMvNDRqQA",
              "https://www.youtube.com/watch?v=OH-aSu-rWgk",
              "https://www.youtube.com/watch?v=LgYMxH1LCdo",
              "https://www.youtube.com/watch?v=PYNSopwd1l4",
              "https://www.youtube.com/watch?v=QlgkN17V94c",
              "https://www.youtube.com/watch?v=-LECEvusk8E",
              "https://www.youtube.com/watch?v=cYyFPFU6s_A",
              "https://www.youtube.com/watch?v=mXxsT1ut35Q",
              "https://www.youtube.com/watch?v=BNYz5EKXVeI",
              "https://www.youtube.com/watch?v=eRIN9CPDrpo",
              "https://www.youtube.com/watch?v=4sLXUr2HWIs",
              "https://www.youtube.com/watch?v=UNE-7AuiMGs",
              "https://www.youtube.com/watch?v=xwWJf48yfNs",
              "https://www.youtube.com/watch?v=SO983iq9GaI",
              "https://www.youtube.com/watch?v=FPk2ziB9iX0",
              "https://www.youtube.com/watch?v=JDsMR1bHGO4",
              "https://www.youtube.com/watch?v=TaYUOiEe6OA",
              "https://www.youtube.com/watch?v=lPptuKlCM6k",
              "https://www.youtube.com/watch?v=LNVEBURpTcQ",
              "https://www.youtube.com/watch?v=KhLijA77WQE",
              "https://www.youtube.com/watch?v=4Url0pjbcuU",
              "https://www.youtube.com/watch?v=Gy9HR65DpYQ",
              "https://www.youtube.com/watch?v=U43-NTF-79E",
              "https://www.youtube.com/watch?v=c9n2-gkVsaw",
              "https://www.youtube.com/watch?v=OvjkMqGzgiY",
              "https://www.youtube.com/watch?v=ds5HXmBkO0Y",
              "https://www.youtube.com/watch?v=62pf6YOG6Ag",
              "https://www.youtube.com/watch?v=I61-N0GuSx8",
              "https://www.youtube.com/watch?v=NFZtjSeT3XE",
              "https://www.youtube.com/watch?v=DBrq31w8vC4",
              "https://www.youtube.com/watch?v=_Cw0_cJzkSI",
              "https://www.youtube.com/watch?v=Ymf3kZePDnU",
              "https://www.youtube.com/watch?v=xhItoqhHoEE",
              "https://www.youtube.com/watch?v=96L6_IwyHRM",
              "https://www.youtube.com/watch?v=9B5FGPDwX_E",
              "https://www.youtube.com/watch?v=4ykSzYl_4vI",
              "https://www.youtube.com/watch?v=R_SIjijCouE",
              "https://www.youtube.com/watch?v=PeY_sihSh8E",
              "https://www.youtube.com/watch?v=J-nQRKShUZo",
              "https://www.youtube.com/watch?v=sAWblNvUFwA",
              "https://www.youtube.com/watch?v=25Z_6YvjyQg",
              "https://www.youtube.com/watch?v=YfFBWCZ6F5s",
              "https://www.youtube.com/watch?v=e4HTbUGHims",
              "https://www.youtube.com/watch?v=BNAZO1FplaQ",
              "https://www.youtube.com/watch?v=GgYpTCbinps",
              "https://www.youtube.com/watch?v=Bc6Y_WDIY6w",
              "https://www.youtube.com/watch?v=5gAZlCM_GL4",
              "https://www.youtube.com/watch?v=PfYHU_r9t7U",
              "https://www.youtube.com/watch?v=pT8nrBrTOm4",
              "https://www.youtube.com/watch?v=pdJeQUd2g_4",
              "https://www.youtube.com/watch?v=zOvnu0KYyxo",
              "https://www.youtube.com/watch?v=ZDjJOqOKeCI",
              "https://www.youtube.com/watch?v=yIuJfHOVh48",
              "https://www.youtube.com/watch?v=DwNmEc9x1U4",
              "https://www.youtube.com/watch?v=Cjce4QumZNk",
              "https://www.youtube.com/watch?v=HCWwRh5CXYU",
              "https://www.youtube.com/watch?v=O82d8aiIS5Y",
              "https://www.youtube.com/watch?v=ileXLAvDXIU",
              "https://www.youtube.com/watch?v=waLo6Yqtsug",
              "https://www.youtube.com/watch?v=Anu2evOTnBU",
              "https://www.youtube.com/watch?v=ethnHSgVbHs",
              "https://www.youtube.com/watch?v=8Zpr27HvkXc",
              "https://www.youtube.com/watch?v=Tf1jk27bkqg",
              "https://www.youtube.com/watch?v=5yw1YH7YA7c",
              "https://www.youtube.com/watch?v=QCZMyx_557I",
              "https://www.youtube.com/watch?v=VKmyj1z8T8U",
              "https://www.youtube.com/watch?v=AWnvUSWvARU",
              "https://www.youtube.com/watch?v=oh4L2gcI5ds",
              "https://www.youtube.com/watch?v=Om1YKafUKyI",
              "https://www.youtube.com/watch?v=1g-vDSWYins",
              "https://www.youtube.com/watch?v=HeKOb3efJmE",
              "https://www.youtube.com/watch?v=FM2MpMbV0rw",
              "https://www.youtube.com/watch?v=JaAbYkyo2pM",
              "https://www.youtube.com/watch?v=AaYQ_ZiE7AY",
              "https://www.youtube.com/watch?v=8VXyvMXbUa8",
              "https://www.youtube.com/watch?v=OEW4-Sfyvik",
              "https://www.youtube.com/watch?v=PdqFSw_SRug",
              "https://www.youtube.com/watch?v=-6Pxr7SRgeo",
              "https://www.youtube.com/watch?v=kJTCuRSeh6g",
              "https://www.youtube.com/watch?v=LNG9rhmBu8E",
              "https://www.youtube.com/watch?v=hmGPK0cuO7o",
              "https://www.youtube.com/watch?v=nkiMFM19yNE",
              "https://www.youtube.com/watch?v=S9frctwDyL0",
              "https://www.youtube.com/watch?v=lSmJN1_uVpI",
              "https://www.youtube.com/watch?v=UjQw97sp6TY",
              "https://www.youtube.com/watch?v=yNO02qfMSwI",
              "https://www.youtube.com/watch?v=faEYK46zCh4",
              "https://www.youtube.com/watch?v=r4H5XjJPn58",
              "https://www.youtube.com/watch?v=yeNtqjE0dJw",
              "https://www.youtube.com/watch?v=rllHziqWlgU",
              "https://www.youtube.com/watch?v=V1WSesBeURw",
              "https://www.youtube.com/watch?v=17aVVQTHCv4",
              "https://www.youtube.com/watch?v=cqFcreZ87Xo",
              "https://www.youtube.com/watch?v=ygpTfaSFqH8",
              "https://www.youtube.com/watch?v=jqCgXF8y6II",
              "https://www.youtube.com/watch?v=-4S2e_krR3U",
              "https://www.youtube.com/watch?v=SsA7rZ8kczM",
              "https://www.youtube.com/watch?v=E2gtMWo0U0M",
              "https://www.youtube.com/watch?v=1J2cFVQMJ_o",
              "https://www.youtube.com/watch?v=KirqT1gnrSQ",
              "https://www.youtube.com/watch?v=B47RKi--4_8",
              "https://www.youtube.com/watch?v=IuTTryotdTQ",
              "https://www.youtube.com/watch?v=b1t41Q3xRM8",
              "https://www.youtube.com/watch?v=ys07Y31KTVI",
              "https://www.youtube.com/watch?v=KtZai86htng",
              "https://www.youtube.com/watch?v=w8wdKOsUD-4",
              "https://www.youtube.com/watch?v=PUB0TaZ7bhA",
              "https://www.youtube.com/watch?v=JrWJnwCMlP0",
              "https://www.youtube.com/watch?v=GiCojsAWRj0",
              "https://www.youtube.com/watch?v=B-v_lb7kE70",
              "https://www.youtube.com/watch?v=GUQJ7zMoSCM"
            ],
            "notes": [
              "Watch the embedded lecture videos above and take notes on the key concepts for Atoms: Atomic Structures and Modern Electronic Theory of Atoms."
            ],
            "key": [
              "Core principles and worked examples for Atoms: Atomic Structures and Modern Electronic Theory of Atoms"
            ]
          },
          {
            "id": "1.2",
            "title": "Aufbau Method, Hund’s Rule, Pauli Exclusion Principles",
            "mins": 20,
            "videos": [
              "https://www.youtube.com/watch?v=NIwcDnFjj98",
              "https://www.youtube.com/watch?v=Ur2PuzJ7KWs",
              "https://www.youtube.com/watch?v=6MAKMnZdfbs",
              "https://www.youtube.com/watch?v=nlZa8lN_-Ds",
              "https://www.youtube.com/watch?v=6dRdMy9tgzE",
              "https://www.youtube.com/watch?v=C6afrc1QS6Y",
              "https://www.youtube.com/watch?v=4qwJIJUaIeQ",
              "https://www.youtube.com/watch?v=hEhUNikSC90",
              "https://www.youtube.com/watch?v=E-nOH18dF-c"
            ],
            "notes": [
              "Watch the embedded lecture videos above and take notes on the key concepts for Aufbau Method, Hund’s Rule, Pauli Exclusion Principles."
            ],
            "key": [
              "Core principles and worked examples for Aufbau Method, Hund’s Rule, Pauli Exclusion Principles"
            ]
          },
          {
            "id": "1.3",
            "title": "Chemical Kinetics: Definition of Reaction Rate and Factors that affect Chemical Kinetics",
            "mins": 20,
            "videos": [
              "https://www.youtube.com/watch?v=eK8gXP3pImU",
              "https://www.youtube.com/watch?v=tUD_d-3ZTCs",
              "https://www.youtube.com/watch?v=JpoOfrPKgmM"
            ],
            "notes": [
              "Watch the embedded lecture videos above and take notes on the key concepts for Chemical Kinetics: Definition of Reaction Rate and Factors that affect Chemical Kinetics."
            ],
            "key": [
              "Core principles and worked examples for Chemical Kinetics: Definition of Reaction Rate and Factors that affect Chemical Kinetics"
            ]
          },
          {
            "id": "1.4",
            "title": "Chemical Kinetics: Rate Law, Rate Order and Calculations",
            "mins": 20,
            "videos": [
              "https://www.youtube.com/watch?v=6tB6E6R_XpQ",
              "https://www.youtube.com/watch?v=7I0Xg92_eA4",
              "https://www.youtube.com/watch?v=2c8KSAeNQ6Y",
              "https://www.youtube.com/watch?v=jX4dEOFwaLQ",
              "https://www.youtube.com/watch?v=S84Llf1vqiM",
              "https://www.youtube.com/watch?v=B1bWIrOe0SE"
            ],
            "notes": [
              "Watch the embedded lecture videos above and take notes on the key concepts for Chemical Kinetics: Rate Law, Rate Order and Calculations."
            ],
            "key": [
              "Core principles and worked examples for Chemical Kinetics: Rate Law, Rate Order and Calculations"
            ]
          },
          {
            "id": "1.5",
            "title": "Chemical Kinetics: Integrated Rate Law and Half-life",
            "mins": 20,
            "videos": [
              "https://www.youtube.com/watch?v=WTQvfvoOF3g"
            ],
            "notes": [
              "Watch the embedded lecture video above and take notes on the key concepts for Chemical Kinetics: Integrated Rate Law and Half-life."
            ],
            "key": [
              "Core principles and worked examples for Chemical Kinetics: Integrated Rate Law and Half-life"
            ]
          },
          {
            "id": "1.6",
            "title": "Chemical Kinetics: Arrhenius Equation",
            "mins": 20,
            "videos": [
              "https://www.youtube.com/watch?v=OP6RKqSp1Xw"
            ],
            "notes": [
              "Watch the embedded lecture video above and take notes on the key concepts for Chemical Kinetics: Arrhenius Equation."
            ],
            "key": [
              "Core principles and worked examples for Chemical Kinetics: Arrhenius Equation"
            ]
          },
          {
            "id": "1.7",
            "title": "Chemical Kinetics: Mechanism of Chemical Reactions",
            "mins": 20,
            "videos": [
              "https://www.youtube.com/watch?v=i_39q6N1sAs",
              "https://www.youtube.com/watch?v=Tb0nzaj7bSA"
            ],
            "notes": [
              "Watch the embedded lecture videos above and take notes on the key concepts for Chemical Kinetics: Mechanism of Chemical Reactions."
            ],
            "key": [
              "Core principles and worked examples for Chemical Kinetics: Mechanism of Chemical Reactions"
            ]
          },
          {
            "id": "1.8",
            "title": "Chemical Equilibrium: Introduction and Concepts",
            "mins": 20,
            "videos": [
              "https://www.youtube.com/watch?v=cmVuUFIaLW0",
              "https://www.youtube.com/watch?v=s0PnM_LlUp4",
              "https://www.youtube.com/watch?v=J4WJCYpTYj8",
              "https://www.youtube.com/watch?v=bNcTt3l3Q8k",
              "https://www.youtube.com/watch?v=2KuNzB0cZL4",
              "https://www.youtube.com/watch?v=n4JCEFJKWA0",
              "https://www.youtube.com/watch?v=rn1gLiQ3DAg"
            ],
            "notes": [
              "Watch the embedded lecture videos above and take notes on the key concepts for Chemical Equilibrium: Introduction and Concepts."
            ],
            "key": [
              "Core principles and worked examples for Chemical Equilibrium: Introduction and Concepts"
            ]
          },
          {
            "id": "1.9",
            "title": "Chemical Equilibrium: Calculations",
            "mins": 20,
            "videos": [
              "https://www.youtube.com/watch?v=JNOg1OsxMUw",
              "https://www.youtube.com/watch?v=ID5K1Yt7Yho",
              "https://www.youtube.com/watch?v=nXugjkSQtTI",
              "https://www.youtube.com/watch?v=kO-9OajoPZs"
            ],
            "notes": [
              "Watch the embedded lecture videos above and take notes on the key concepts for Chemical Equilibrium: Calculations."
            ],
            "key": [
              "Core principles and worked examples for Chemical Equilibrium: Calculations"
            ]
          },
          {
            "id": "1.10",
            "title": "Energetics: Heat, Work, Hess Law",
            "mins": 20,
            "videos": [
              "https://www.youtube.com/watch?v=NyOYW07-L5g",
              "https://www.youtube.com/watch?v=E7s-hIoyNqY",
              "https://www.youtube.com/watch?v=IoHXMaiwT80",
              "https://www.youtube.com/watch?v=BGcDUybbTW0",
              "https://www.youtube.com/watch?v=HlvllF6Ml9c",
              "https://www.youtube.com/watch?v=lxMwyxvSqgk",
              "https://www.youtube.com/watch?v=-XnUypVXE88",
              "https://www.youtube.com/watch?v=ePm_N6RgLfk",
              "https://www.youtube.com/watch?v=2ixEf2zpR8E",
              "https://www.youtube.com/watch?v=Idv2C8HBbug",
              "https://www.youtube.com/watch?v=FP-VYfTYi8Y",
              "https://www.youtube.com/watch?v=Xe_N7WYl5BI",
              "https://www.youtube.com/watch?v=DI-bwx8r3r8",
              "https://www.youtube.com/watch?v=ys2RHRiRc88",
              "https://www.youtube.com/watch?v=AhKRUA4_viY",
              "https://www.youtube.com/watch?v=fDglQCYTiqc"
            ],
            "notes": [
              "Watch the embedded lecture videos above and take notes on the key concepts for Energetics: Heat, Work, Hess Law."
            ],
            "key": [
              "Core principles and worked examples for Energetics: Heat, Work, Hess Law"
            ]
          },
          {
            "id": "1.11",
            "title": "Thermodynamics: Enthalpy, Entropy and Gibbs Free Energy",
            "mins": 20,
            "videos": [
              "https://www.youtube.com/watch?v=0Tm6JMeYX5g",
              "https://www.youtube.com/watch?v=bp389WSTplY",
              "https://www.youtube.com/watch?v=lN66F9V7-_Q",
              "https://www.youtube.com/watch?v=LqAfREfwt1Y"
            ],
            "notes": [
              "Watch the embedded lecture videos above and take notes on the key concepts for Thermodynamics: Enthalpy, Entropy and Gibbs Free Energy."
            ],
            "key": [
              "Core principles and worked examples for Thermodynamics: Enthalpy, Entropy and Gibbs Free Energy"
            ]
          },
          {
            "id": "1.12",
            "title": "Electrochemistry: Electrochemical Cells, Electrode Potential, Half-cell Equation",
            "mins": 20,
            "videos": [
              "https://www.youtube.com/watch?v=9blB-uMTIAM",
              "https://www.youtube.com/watch?v=vLCf4_NKjGU",
              "https://www.youtube.com/watch?v=lUXP856WluE",
              "https://www.youtube.com/watch?v=UzkLP8segcs",
              "https://www.youtube.com/watch?v=iWqUWwyPkSs",
              "https://www.youtube.com/watch?v=oOb-knvShdw",
              "https://www.youtube.com/watch?v=jousNNceCXs"
            ],
            "notes": [
              "Watch the embedded lecture videos above and take notes on the key concepts for Electrochemistry: Electrochemical Cells, Electrode Potential, Half-cell Equation."
            ],
            "key": [
              "Core principles and worked examples for Electrochemistry: Electrochemical Cells, Electrode Potential, Half-cell Equation"
            ]
          },
          {
            "id": "1.13",
            "title": "Electrochemistry: Electrolysis",
            "mins": 20,
            "videos": [
              "https://www.youtube.com/watch?v=zMLNHm4nUCQ",
              "https://www.youtube.com/watch?v=1nAe_T5mO2o",
              "https://www.youtube.com/watch?v=XnliDNb5ZN4",
              "https://www.youtube.com/watch?v=DnvKfiLa_HQ"
            ],
            "notes": [
              "Watch the embedded lecture videos above and take notes on the key concepts for Electrochemistry: Electrolysis."
            ],
            "key": [
              "Core principles and worked examples for Electrochemistry: Electrolysis"
            ]
          },
          {
            "id": "1.14",
            "title": "Radioactivity: Radioactive Decay and Particles/Waves, Half-life",
            "mins": 20,
            "videos": [
              "https://www.youtube.com/watch?v=8hnhhBQBQy4",
              "https://www.youtube.com/watch?v=zF5pn8FVlPI",
              "https://www.youtube.com/watch?v=6aDswTVFGfs",
              "https://www.youtube.com/watch?v=F3NSfTXTl7E"
            ],
            "notes": [
              "Watch the embedded lecture videos above and take notes on the key concepts for Radioactivity: Radioactive Decay and Particles/Waves, Half-life."
            ],
            "key": [
              "Core principles and worked examples for Radioactivity: Radioactive Decay and Particles/Waves, Half-life"
            ]
          },
          {
            "id": "1.15",
            "title": "Radioactivity: Nuclear Fission and Fusion, Radioisotopes, Calculations",
            "mins": 20,
            "videos": [
              "https://www.youtube.com/watch?v=urJI2RHZ42k",
              "https://www.youtube.com/watch?v=2ZtLDXF1V6w",
              "https://www.youtube.com/watch?v=eLwraf_A80U"
            ],
            "notes": [
              "Watch the embedded lecture videos above and take notes on the key concepts for Radioactivity: Nuclear Fission and Fusion, Radioisotopes, Calculations."
            ],
            "key": [
              "Core principles and worked examples for Radioactivity: Nuclear Fission and Fusion, Radioisotopes, Calculations"
            ]
          },
          {
            "id": "1.16",
            "title": "Solutions: Colligative Properties of solutions",
            "mins": 20,
            "videos": [
              "https://www.youtube.com/watch?v=MDHlaTHbEgM",
              "https://www.youtube.com/watch?v=o_iETsDSvkg",
              "https://www.youtube.com/watch?v=H5S4TRAzXhQ",
              "https://www.youtube.com/watch?v=FPidlCmymVg",
              "https://www.youtube.com/watch?v=Ab3wfKjaWWQ",
              "https://www.youtube.com/watch?v=-4E6rOkiw2I",
              "https://www.youtube.com/watch?v=HJvALCcKYAc",
              "https://www.youtube.com/watch?v=fdbrhQAM9Gw",
              "https://www.youtube.com/watch?v=6t50Gmo8tq0",
              "https://www.youtube.com/watch?v=O_nyEj_hZzg",
              "https://www.youtube.com/watch?v=sNZhOA1BFPE",
              "https://www.youtube.com/watch?v=3BUG_EVrPVc",
              "https://www.youtube.com/watch?v=_73qfPTsR_s",
              "https://www.youtube.com/watch?v=gR_3Z_02mi0",
              "https://www.youtube.com/watch?v=S1r6SubMA1Y",
              "https://www.youtube.com/watch?v=4W61yKZKgB8",
              "https://www.youtube.com/watch?v=cHBlDVg9nR8",
              "https://www.youtube.com/watch?v=74Y6UMsEZ3s",
              "https://www.youtube.com/watch?v=xSHDawWK30s",
              "https://www.youtube.com/watch?v=0g3339ciUls",
              "https://www.youtube.com/watch?v=c8dDLe37ONg",
              "https://www.youtube.com/watch?v=Mgph6gmIuwg",
              "https://www.youtube.com/watch?v=kBzPTEB21Po",
              "https://www.youtube.com/watch?v=QrHlwgmMTq4"
            ],
            "notes": [
              "Watch the embedded lecture videos above and take notes on the key concepts for Solutions: Colligative Properties of solutions."
            ],
            "key": [
              "Core principles and worked examples for Solutions: Colligative Properties of solutions"
            ]
          }
        ]
      }
    ]
  },
  "PHY 102": {
    "title": "General Physics II (Electricity & Magnetism)",
    "thumbnail": "https://i.ytimg.com/vi/ZbBHnod_Mew/hqdefault.jpg",
    "about": "General Physics II (Electricity & Magnetism) covering Electrostatics: Conservation of Electric Charges, Electrons and Electrostatics, Electric Field and Forces, Coulomb’s Law, Gauss’s Law and its Applications, and more.",
    "learn": [
      "Understand Electrostatics: Conservation of Electric Charges, Electrons and Electrostatics",
      "Understand Electric Field and Forces",
      "Understand Coulomb’s Law",
      "Understand Gauss’s Law and its Applications"
    ],
    "topics": [
      {
        "title": "Course Topics",
        "subs": [
          {
            "id": "1.1",
            "title": "Electrostatics: Conservation of Electric Charges, Electrons and Electrostatics",
            "mins": 20,
            "videos": [
              "https://www.youtube.com/watch?v=ZbBHnod_Mew"
            ],
            "notes": [
              "Watch the embedded lecture video above and take notes on the key concepts for Electrostatics: Conservation of Electric Charges, Electrons and Electrostatics."
            ],
            "key": [
              "Core principles and worked examples for Electrostatics: Conservation of Electric Charges, Electrons and Electrostatics"
            ]
          },
          {
            "id": "1.2",
            "title": "Electric Field and Forces",
            "mins": 20,
            "videos": [
              "https://www.youtube.com/watch?v=VFbyDCG_j18"
            ],
            "notes": [
              "Watch the embedded lecture video above and take notes on the key concepts for Electric Field and Forces."
            ],
            "key": [
              "Core principles and worked examples for Electric Field and Forces"
            ]
          },
          {
            "id": "1.3",
            "title": "Coulomb’s Law",
            "mins": 20,
            "videos": [
              "https://www.youtube.com/watch?v=kCp5yYjo9zE"
            ],
            "notes": [
              "Watch the embedded lecture video above and take notes on the key concepts for Coulomb’s Law."
            ],
            "key": [
              "Core principles and worked examples for Coulomb’s Law"
            ]
          },
          {
            "id": "1.4",
            "title": "Gauss’s Law and its Applications",
            "mins": 20,
            "videos": [
              "https://www.youtube.com/watch?v=q1eor6oIuUo"
            ],
            "notes": [
              "Watch the embedded lecture video above and take notes on the key concepts for Gauss’s Law and its Applications."
            ],
            "key": [
              "Core principles and worked examples for Gauss’s Law and its Applications"
            ]
          },
          {
            "id": "1.5",
            "title": "Electric Potential",
            "mins": 20,
            "videos": [
              "https://www.youtube.com/watch?v=LzKMQByFSLc"
            ],
            "notes": [
              "Watch the embedded lecture video above and take notes on the key concepts for Electric Potential."
            ],
            "key": [
              "Core principles and worked examples for Electric Potential"
            ]
          },
          {
            "id": "1.6",
            "title": "Electric Potential Due to a Single Charge",
            "mins": 20,
            "videos": [
              "https://www.youtube.com/watch?v=H1YjZZ5c_pE"
            ],
            "notes": [
              "Watch the embedded lecture video above and take notes on the key concepts for Electric Potential Due to a Single Charge."
            ],
            "key": [
              "Core principles and worked examples for Electric Potential Due to a Single Charge"
            ]
          },
          {
            "id": "1.7",
            "title": "Electric Potential Due to Continuous Charge Distribution",
            "mins": 20,
            "videos": [
              "https://www.youtube.com/watch?v=oshFplZTSEo"
            ],
            "notes": [
              "Watch the embedded lecture video above and take notes on the key concepts for Electric Potential Due to Continuous Charge Distribution."
            ],
            "key": [
              "Core principles and worked examples for Electric Potential Due to Continuous Charge Distribution"
            ]
          },
          {
            "id": "1.8",
            "title": "Conductors and Current",
            "mins": 20,
            "videos": [
              "https://www.youtube.com/watch?v=zrwfOWV6YKo"
            ],
            "notes": [
              "Watch the embedded lecture video above and take notes on the key concepts for Conductors and Current."
            ],
            "key": [
              "Core principles and worked examples for Conductors and Current"
            ]
          },
          {
            "id": "1.9",
            "title": "Electric Field Energy",
            "mins": 20,
            "videos": [
              "https://www.youtube.com/watch?v=RiY-sHz-whw"
            ],
            "notes": [
              "Watch the embedded lecture video above and take notes on the key concepts for Electric Field Energy."
            ],
            "key": [
              "Core principles and worked examples for Electric Field Energy"
            ]
          },
          {
            "id": "1.10",
            "title": "Gauss’s Law in Dielectric",
            "mins": 20,
            "videos": [
              "https://www.youtube.com/watch?v=ErB75s_69ms"
            ],
            "notes": [
              "Watch the embedded lecture video above and take notes on the key concepts for Gauss’s Law in Dielectric."
            ],
            "key": [
              "Core principles and worked examples for Gauss’s Law in Dielectric"
            ]
          },
          {
            "id": "1.11",
            "title": "Magnetism: Magnetic Field, Magnetic Field Lines and Magnetic Flux",
            "mins": 20,
            "videos": [
              "https://www.youtube.com/watch?v=csMqfwJRjCs"
            ],
            "notes": [
              "Watch the embedded lecture video above and take notes on the key concepts for Magnetism: Magnetic Field, Magnetic Field Lines and Magnetic Flux."
            ],
            "key": [
              "Core principles and worked examples for Magnetism: Magnetic Field, Magnetic Field Lines and Magnetic Flux"
            ]
          },
          {
            "id": "1.12",
            "title": "Motion of a Charged Particle in a Magnetic Field",
            "mins": 20,
            "videos": [
              "https://www.youtube.com/watch?v=HmVGGs6Dxp8"
            ],
            "notes": [
              "Watch the embedded lecture video above and take notes on the key concepts for Motion of a Charged Particle in a Magnetic Field."
            ],
            "key": [
              "Core principles and worked examples for Motion of a Charged Particle in a Magnetic Field"
            ]
          },
          {
            "id": "1.13",
            "title": "Magnetic Force on a Current Carrying Conductor",
            "mins": 20,
            "videos": [
              "https://www.youtube.com/watch?v=nv28Cp-ILJ0"
            ],
            "notes": [
              "Watch the embedded lecture video above and take notes on the key concepts for Magnetic Force on a Current Carrying Conductor."
            ],
            "key": [
              "Core principles and worked examples for Magnetic Force on a Current Carrying Conductor"
            ]
          },
          {
            "id": "1.14",
            "title": "Ampere’s Law",
            "mins": 20,
            "videos": [
              "https://www.youtube.com/watch?v=lLQQjwuqdeg"
            ],
            "notes": [
              "Watch the embedded lecture video above and take notes on the key concepts for Ampere’s Law."
            ],
            "key": [
              "Core principles and worked examples for Ampere’s Law"
            ]
          },
          {
            "id": "1.15",
            "title": "Biot-Savart Law",
            "mins": 20,
            "videos": [
              "https://www.youtube.com/watch?v=I8X1EpH_VQY"
            ],
            "notes": [
              "Watch the embedded lecture video above and take notes on the key concepts for Biot-Savart Law."
            ],
            "key": [
              "Core principles and worked examples for Biot-Savart Law"
            ]
          },
          {
            "id": "1.16",
            "title": "Electromagnetic Induction",
            "mins": 20,
            "videos": [
              "https://www.youtube.com/watch?v=yU--8Zk57-Y"
            ],
            "notes": [
              "Watch the embedded lecture video above and take notes on the key concepts for Electromagnetic Induction."
            ],
            "key": [
              "Core principles and worked examples for Electromagnetic Induction"
            ]
          },
          {
            "id": "1.17",
            "title": "Inductance",
            "mins": 20,
            "videos": [
              "https://www.youtube.com/watch?v=VyRWOGVEuUc"
            ],
            "notes": [
              "Watch the embedded lecture video above and take notes on the key concepts for Inductance."
            ],
            "key": [
              "Core principles and worked examples for Inductance"
            ]
          },
          {
            "id": "1.18",
            "title": "Self-Inductance",
            "mins": 20,
            "videos": [
              "https://www.youtube.com/watch?v=gMn0MDl4vkc"
            ],
            "notes": [
              "Watch the embedded lecture video above and take notes on the key concepts for Self-Inductance."
            ],
            "key": [
              "Core principles and worked examples for Self-Inductance"
            ]
          },
          {
            "id": "1.19",
            "title": "Mutual Inductance",
            "mins": 20,
            "videos": [
              "https://www.youtube.com/watch?v=_w0vk7lFoqc"
            ],
            "notes": [
              "Watch the embedded lecture video above and take notes on the key concepts for Mutual Inductance."
            ],
            "key": [
              "Core principles and worked examples for Mutual Inductance"
            ]
          },
          {
            "id": "1.20",
            "title": "Maxwell’s Equation",
            "mins": 20,
            "videos": [
              "https://www.youtube.com/watch?v=mOEFTX9DAEw"
            ],
            "notes": [
              "Watch the embedded lecture video above and take notes on the key concepts for Maxwell’s Equation."
            ],
            "key": [
              "Core principles and worked examples for Maxwell’s Equation"
            ]
          },
          {
            "id": "1.21",
            "title": "Electromagnetic Waves and Oscillations",
            "mins": 20,
            "videos": [
              "https://www.youtube.com/watch?v=DWiZTLtQc3w"
            ],
            "notes": [
              "Watch the embedded lecture video above and take notes on the key concepts for Electromagnetic Waves and Oscillations."
            ],
            "key": [
              "Core principles and worked examples for Electromagnetic Waves and Oscillations"
            ]
          }
        ]
      }
    ]
  },
  "BCH 201": {
    "title": "Introductory Biochemistry",
    "thumbnail": "",
    "about": "Introductory Biochemistry course materials and syllabus.",
    "learn": [
      "Master core concepts in Introductory Biochemistry"
    ],
    "topics": []
  },
  "MEE 206": {
    "title": "Engineering Mechanics II (Dynamics)",
    "thumbnail": "https://i.ytimg.com/vi/LMVIVwD6s2s/hqdefault.jpg",
    "about": "Engineering Mechanics II (Dynamics) covering Introduction to Thermodynamics, First Law of Thermodynamics: Introduction, General equation for steady flow systems, Steady flow engineering devices (nozzles, diffusers, turbines, compressors) equations and solved examples, Carnot Cycle, Air Standard Cycles: Otto or Constant Volume Cycle, and more.",
    "learn": [
      "Understand Introduction to Thermodynamics",
      "Understand First Law of Thermodynamics: Introduction, General equation for steady flow systems, Steady flow engineering devices (nozzles, diffusers, turbines, compressors) equations and solved examples",
      "Understand Carnot Cycle",
      "Understand Air Standard Cycles: Otto or Constant Volume Cycle"
    ],
    "topics": [
      {
        "title": "Course Topics",
        "subs": [
          {
            "id": "1.1",
            "title": "Introduction to Thermodynamics",
            "mins": 20,
            "videos": [
              "https://www.youtube.com/watch?v=LMVIVwD6s2s"
            ],
            "notes": [
              "Watch the embedded lecture video above and take notes on the key concepts for Introduction to Thermodynamics."
            ],
            "key": [
              "Core principles and worked examples for Introduction to Thermodynamics"
            ]
          },
          {
            "id": "1.2",
            "title": "First Law of Thermodynamics: Introduction, General equation for steady flow systems, Steady flow engineering devices (nozzles, diffusers, turbines, compressors) equations and solved examples",
            "mins": 20,
            "videos": [
              "https://www.youtube.com/watch?v=fzMHerH2Ws4",
              "https://www.youtube.com/watch?v=9ah2OmoDQq0",
              "https://www.youtube.com/watch?v=u5ysyw0mc1g",
              "https://www.youtube.com/watch?v=SABgz1NRa3E"
            ],
            "notes": [
              "Watch the embedded lecture videos above and take notes on the key concepts for First Law of Thermodynamics: Introduction, General equation for steady flow systems, Steady flow engineering devices (nozzles, diffusers, turbines, compressors) equations and solved examples."
            ],
            "key": [
              "Core principles and worked examples for First Law of Thermodynamics: Introduction, General equation for steady flow systems, Steady flow engineering devices (nozzles, diffusers, turbines, compressors) equations and solved examples"
            ]
          },
          {
            "id": "1.3",
            "title": "Carnot Cycle",
            "mins": 20,
            "videos": [
              "https://www.youtube.com/watch?v=fzMHerH2Ws4",
              "https://www.youtube.com/watch?v=9ah2OmoDQq0",
              "https://www.youtube.com/watch?v=u5ysyw0mc1g",
              "https://www.youtube.com/watch?v=SABgz1NRa3E"
            ],
            "notes": [
              "Watch the embedded lecture videos above and take notes on the key concepts for Carnot Cycle."
            ],
            "key": [
              "Core principles and worked examples for Carnot Cycle"
            ]
          },
          {
            "id": "1.4",
            "title": "Air Standard Cycles: Otto or Constant Volume Cycle",
            "mins": 20,
            "videos": [
              "https://www.youtube.com/watch?v=PoLNN0PmVNs",
              "https://www.youtube.com/watch?v=vAeMmSRdQYY"
            ],
            "notes": [
              "Watch the embedded lecture videos above and take notes on the key concepts for Air Standard Cycles: Otto or Constant Volume Cycle."
            ],
            "key": [
              "Core principles and worked examples for Air Standard Cycles: Otto or Constant Volume Cycle"
            ]
          },
          {
            "id": "1.5",
            "title": "Diesel or Constant Pressure Cycle",
            "mins": 20,
            "videos": [
              "https://www.youtube.com/watch?v=xk2s9eE7jJ8"
            ],
            "notes": [
              "Watch the embedded lecture video above and take notes on the key concepts for Diesel or Constant Pressure Cycle."
            ],
            "key": [
              "Core principles and worked examples for Diesel or Constant Pressure Cycle"
            ]
          },
          {
            "id": "1.6",
            "title": "Dual Combustion Cycle",
            "mins": 20,
            "videos": [
              "https://www.youtube.com/watch?v=ciGiUGOBbgI"
            ],
            "notes": [
              "Watch the embedded lecture video above and take notes on the key concepts for Dual Combustion Cycle."
            ],
            "key": [
              "Core principles and worked examples for Dual Combustion Cycle"
            ]
          },
          {
            "id": "1.7",
            "title": "Gas Turbine or Brayton Cycle",
            "mins": 20,
            "videos": [
              "https://www.youtube.com/watch?v=fZ80tkxWa-4"
            ],
            "notes": [
              "Watch the embedded lecture video above and take notes on the key concepts for Gas Turbine or Brayton Cycle."
            ],
            "key": [
              "Core principles and worked examples for Gas Turbine or Brayton Cycle"
            ]
          }
        ]
      }
    ]
  },
  "MEE 207": {
    "title": "Engineering Drawing II",
    "thumbnail": "",
    "about": "Engineering Drawing II course materials and syllabus.",
    "learn": [
      "Master core concepts in Engineering Drawing II"
    ],
    "topics": []
  },
  "MTH 102": {
    "title": "Elementary Mathematics II",
    "thumbnail": "https://i.ytimg.com/vi/kvGsIo1TmsM/hqdefault.jpg",
    "about": "Elementary Mathematics II covering Functions of Real Variables, Graphs of Real Functions, Limits and Continuity, The Derivative as Limit of Rate of Change, and more.",
    "learn": [
      "Understand Functions of Real Variables",
      "Understand Graphs of Real Functions",
      "Understand Limits and Continuity",
      "Understand The Derivative as Limit of Rate of Change"
    ],
    "topics": [
      {
        "title": "Course Topics",
        "subs": [
          {
            "id": "1.1",
            "title": "Functions of Real Variables",
            "mins": 20,
            "videos": [
              "https://www.youtube.com/watch?v=kvGsIo1TmsM",
              "https://www.youtube.com/watch?v=1EGFSefe5II"
            ],
            "notes": [
              "Watch the embedded lecture videos above and take notes on the key concepts for Functions of Real Variables."
            ],
            "key": [
              "Core principles and worked examples for Functions of Real Variables"
            ]
          },
          {
            "id": "1.2",
            "title": "Graphs of Real Functions",
            "mins": 20,
            "videos": [
              "https://www.youtube.com/watch?v=nGCW5teACC0",
              "https://www.youtube.com/watch?v=8u6woY05aL0"
            ],
            "notes": [
              "Watch the embedded lecture videos above and take notes on the key concepts for Graphs of Real Functions."
            ],
            "key": [
              "Core principles and worked examples for Graphs of Real Functions"
            ]
          },
          {
            "id": "1.3",
            "title": "Limits and Continuity",
            "mins": 20,
            "videos": [
              "https://www.youtube.com/watch?v=YNstP0ESndU",
              "https://www.youtube.com/watch?v=0sCttufU-jQ",
              "https://www.youtube.com/watch?v=1tn0vd2835k",
              "https://www.youtube.com/watch?v=2XQH-J5KeHI",
              "https://www.youtube.com/watch?v=3KMqU5j7irw",
              "https://www.youtube.com/watch?v=5_zxtSyTfOY",
              "https://www.youtube.com/watch?v=5f1-Rg3MmKs",
              "https://www.youtube.com/watch?v=5i8HLmVTcRQ",
              "https://www.youtube.com/watch?v=5xitzTutKqM",
              "https://www.youtube.com/watch?v=6BwDYdfw9NQ",
              "https://www.youtube.com/watch?v=AI3aOkafYFw",
              "https://www.youtube.com/watch?v=DCWeH62w-NA",
              "https://www.youtube.com/watch?v=EAa3J_nDkoI",
              "https://www.youtube.com/watch?v=ENIQiqxFpBc",
              "https://www.youtube.com/watch?v=H_Nm3qGE65s",
              "https://www.youtube.com/watch?v=JlOyb_RTejo",
              "https://www.youtube.com/watch?v=KcqO1fX9b_I",
              "https://www.youtube.com/watch?v=LVqv8PBR1is",
              "https://www.youtube.com/watch?v=NVGBq_V-F6U",
              "https://www.youtube.com/watch?v=P1DJxuG7U9A",
              "https://www.youtube.com/watch?v=RgfKNIkpFWc",
              "https://www.youtube.com/watch?v=TdVDqWOR3dU",
              "https://www.youtube.com/watch?v=Tx-AtZOJYfE",
              "https://www.youtube.com/watch?v=WvxKwRcHGHg",
              "https://www.youtube.com/watch?v=X51CaI4tfQg",
              "https://www.youtube.com/watch?v=YLbMvvwYCcg",
              "https://www.youtube.com/watch?v=ZaLw1cunN3s",
              "https://www.youtube.com/watch?v=_3VKtPGbSzk",
              "https://www.youtube.com/watch?v=_ZGHGDKWpp8",
              "https://www.youtube.com/watch?v=a2Ia_ZlUCaQ",
              "https://www.youtube.com/watch?v=cfOcOgr0E7U",
              "https://www.youtube.com/watch?v=d8qtbGMB2gI",
              "https://www.youtube.com/watch?v=9geXUOXTJJQ",
              "https://www.youtube.com/watch?v=gv9ogppphso",
              "https://www.youtube.com/watch?v=jzn4rTPajT0",
              "https://www.youtube.com/watch?v=l6FX_r_Tkls",
              "https://www.youtube.com/watch?v=lSwsAFgWqR8",
              "https://www.youtube.com/watch?v=lXShNH1G6Pk",
              "https://www.youtube.com/watch?v=ljzn4SADuZc",
              "https://www.youtube.com/watch?v=mols6pMKrto",
              "https://www.youtube.com/watch?v=nOnd3SiYZqM",
              "https://www.youtube.com/watch?v=oAQnDsmu41E",
              "https://www.youtube.com/watch?v=oUgDaEwMbiU",
              "https://www.youtube.com/watch?v=riXcZT2ICjA",
              "https://www.youtube.com/watch?v=t4GfuftHH5c",
              "https://www.youtube.com/watch?v=uPksX_O9ARo",
              "https://www.youtube.com/watch?v=w70af5Ou70M",
              "https://www.youtube.com/watch?v=waWYIKAfkWw",
              "https://www.youtube.com/watch?v=xks4cETlN58",
              "https://www.youtube.com/watch?v=yVWxxQ7SMOw",
              "https://www.youtube.com/watch?v=zX49LocrXbg",
              "https://www.youtube.com/watch?v=54_XRjHhZzI",
              "https://www.youtube.com/watch?v=VSqOZNULRjQ"
            ],
            "notes": [
              "Watch the embedded lecture videos above and take notes on the key concepts for Limits and Continuity."
            ],
            "key": [
              "Core principles and worked examples for Limits and Continuity"
            ]
          },
          {
            "id": "1.4",
            "title": "The Derivative as Limit of Rate of Change",
            "mins": 20,
            "videos": [
              "https://www.youtube.com/watch?v=ANyVpMS3HL4",
              "https://www.youtube.com/watch?v=962lLfW-8Jo"
            ],
            "notes": [
              "Watch the embedded lecture videos above and take notes on the key concepts for The Derivative as Limit of Rate of Change."
            ],
            "key": [
              "Core principles and worked examples for The Derivative as Limit of Rate of Change"
            ]
          },
          {
            "id": "1.5",
            "title": "Techniques of Differentiation",
            "mins": 20,
            "videos": [
              "https://www.youtube.com/watch?v=IvLpN1G1Ncg",
              "https://www.youtube.com/watch?v=TrcCbdWwCBc",
              "https://www.youtube.com/watch?v=iBgOoaeLUcM",
              "https://www.youtube.com/watch?v=2DRmfxkH_VI",
              "https://www.youtube.com/watch?v=E9bAwP7iK80",
              "https://www.youtube.com/watch?v=WsZj5Rb6do8",
              "https://www.youtube.com/watch?v=bb4bSCjlFAw",
              "https://www.youtube.com/watch?v=345SnWfahhY",
              "https://www.youtube.com/watch?v=5FWAVmwMXWg",
              "https://www.youtube.com/watch?v=VJ2ZDLQk3IQ",
              "https://www.youtube.com/watch?v=Go3UvzbsSGo",
              "https://www.youtube.com/watch?v=ZiMYRBtDB2M",
              "https://www.youtube.com/watch?v=roRR6A3TozM",
              "https://www.youtube.com/watch?v=Rkm0dLTYUuw",
              "https://www.youtube.com/watch?v=U2SQXHMqclc",
              "https://www.youtube.com/watch?v=AXqhWeUEtQU",
              "https://www.youtube.com/watch?v=dfvnCHqzK54",
              "https://www.youtube.com/watch?v=kdMep5GUOBw",
              "https://www.youtube.com/watch?v=J08-L2buigM",
              "https://www.youtube.com/watch?v=tIpKfDc295M",
              "https://www.youtube.com/watch?v=_-02ze7tf08",
              "https://www.youtube.com/watch?v=N_ZRcLheNv0",
              "https://www.youtube.com/watch?v=4RBkIJPG6Yo",
              "https://www.youtube.com/watch?v=4tdyIGIEtNU",
              "https://www.youtube.com/watch?v=TEB2z7ZlRAw",
              "https://www.youtube.com/watch?v=ZTbTYEMvo10",
              "https://www.youtube.com/watch?v=sBldw95xMD4",
              "https://www.youtube.com/watch?v=E9Q_Lc0g1xE",
              "https://www.youtube.com/watch?v=FYMn61HLw1k",
              "https://www.youtube.com/watch?v=vcwvzUVLPw0",
              "https://www.youtube.com/watch?v=NO3AqAaAE6o",
              "https://www.youtube.com/watch?v=hFvBZf-Jx28",
              "https://www.youtube.com/watch?v=qZlBjnC3iro",
              "https://www.youtube.com/watch?v=m2mW2FQJgEE",
              "https://www.youtube.com/watch?v=5mMLaK1ByZc",
              "https://www.youtube.com/watch?v=ugtUGhBSeE0",
              "https://www.youtube.com/watch?v=gspjhwSNMWs",
              "https://www.youtube.com/watch?v=Q-BxnC-uWQo",
              "https://www.youtube.com/watch?v=8V4_4M90RfA",
              "https://www.youtube.com/watch?v=WmdN_iPhxAI",
              "https://www.youtube.com/watch?v=8aHUrjgF6s0",
              "https://www.youtube.com/watch?v=AE8NVTyESd8",
              "https://www.youtube.com/watch?v=kjNgXVZ1aZ4",
              "https://www.youtube.com/watch?v=biK6_fWLDRc",
              "https://www.youtube.com/watch?v=ln43wOC3iC4",
              "https://www.youtube.com/watch?v=e7Nel0UoXR8",
              "https://www.youtube.com/watch?v=lz8L-0SoMo0",
              "https://www.youtube.com/watch?v=ar9SeJpbPI8",
              "https://www.youtube.com/watch?v=VhtFSSq3lXo",
              "https://www.youtube.com/watch?v=c0MR-vWiUPU",
              "https://www.youtube.com/watch?v=Yeie-aJT2eU",
              "https://www.youtube.com/watch?v=uOX7SijjH9w",
              "https://www.youtube.com/watch?v=TKlpZ0UUJTQ",
              "https://www.youtube.com/watch?v=AlXVrAOls-8",
              "https://www.youtube.com/watch?v=TyYlBXNETZE",
              "https://www.youtube.com/watch?v=eEwZeY51mT0",
              "https://www.youtube.com/watch?v=qF9Kz37Ksq0",
              "https://www.youtube.com/watch?v=cAAEMza4GvQ",
              "https://www.youtube.com/watch?v=szLkF7isbI0",
              "https://www.youtube.com/watch?v=h5BmWo5_sc8",
              "https://www.youtube.com/watch?v=erMopRd-MXg",
              "https://www.youtube.com/watch?v=4yzV8m8X3Kk",
              "https://www.youtube.com/watch?v=a_49iMi10kg",
              "https://www.youtube.com/watch?v=0k4tWeI3R0Y",
              "https://www.youtube.com/watch?v=GRuEOLcdWjo",
              "https://www.youtube.com/watch?v=EW08rD-GFh0",
              "https://www.youtube.com/watch?v=XbCvGRjjzgg",
              "https://www.youtube.com/watch?v=6cMn1F6bNPU",
              "https://www.youtube.com/watch?v=JQSC0lCPG24",
              "https://www.youtube.com/watch?v=VmfTXVG9S0U",
              "https://www.youtube.com/watch?v=Vnga_psnCAo",
              "https://www.youtube.com/watch?v=bohL918kXQk",
              "https://www.youtube.com/watch?v=CGbBbH1e7Yw",
              "https://www.youtube.com/watch?v=p46QWyHQE6M",
              "https://www.youtube.com/watch?v=cHNT7_F8m1Y",
              "https://www.youtube.com/watch?v=H2hOwKszKRo",
              "https://www.youtube.com/watch?v=QL6qb1h65hg",
              "https://www.youtube.com/watch?v=o7_zS7Bx2VA",
              "https://www.youtube.com/watch?v=80bJA_tSbo4",
              "https://www.youtube.com/watch?v=UV5yj5A3QIM",
              "https://www.youtube.com/watch?v=szHMvVXxp-g",
              "https://www.youtube.com/watch?v=fW3snxnCPEY",
              "https://www.youtube.com/watch?v=LbBcuZukCAw",
              "https://www.youtube.com/watch?v=0yEiCV-xEWQ",
              "https://www.youtube.com/watch?v=ClFrIg0PpnM",
              "https://www.youtube.com/watch?v=ux7EQ3ip2DU",
              "https://www.youtube.com/watch?v=8aAU4r_pUUU",
              "https://www.youtube.com/watch?v=nRJM4mY-Pq0",
              "https://www.youtube.com/watch?v=m1FhUjMMv30",
              "https://www.youtube.com/watch?v=sJo7D74PAak",
              "https://www.youtube.com/watch?v=shWXeUn5BHk",
              "https://www.youtube.com/watch?v=TqslX-bUTD8",
              "https://www.youtube.com/watch?v=vwUV2IDLP8Q",
              "https://www.youtube.com/watch?v=yuqB-d5MjZA",
              "https://www.youtube.com/watch?v=aep6lwPqm6I",
              "https://www.youtube.com/watch?v=BSKtQcLQLWU",
              "https://www.youtube.com/watch?v=5gCx5YCmXbI",
              "https://www.youtube.com/watch?v=hQ4UNu1P2kw",
              "https://www.youtube.com/watch?v=m-G3K2GPmEQ",
              "https://www.youtube.com/watch?v=b9B2FZ5cqbM",
              "https://www.youtube.com/watch?v=_60sKaoRmhU",
              "https://www.youtube.com/watch?v=uXjQ8yc9Pdg",
              "https://www.youtube.com/watch?v=wyTjyQMVvc4",
              "https://www.youtube.com/watch?v=Qqanbd3gLhw",
              "https://www.youtube.com/watch?v=t3cJYNdQLYg",
              "https://www.youtube.com/watch?v=AFF8FXxt5os",
              "https://www.youtube.com/watch?v=eGRZKkmI_fo",
              "https://www.youtube.com/watch?v=99pD1-6ZpuM",
              "https://www.youtube.com/watch?v=fuSOY9r1R6w",
              "https://www.youtube.com/watch?v=K_fgnCJOI8I",
              "https://www.youtube.com/watch?v=I2dbzp0zHuw",
              "https://www.youtube.com/watch?v=Q9t1LghwdGc",
              "https://www.youtube.com/watch?v=LpY8Qa3IP1w",
              "https://www.youtube.com/watch?v=85zGYB-34jQ",
              "https://www.youtube.com/watch?v=TdLD2Zh-nUQ",
              "https://www.youtube.com/watch?v=z8BM6cHifPA",
              "https://www.youtube.com/watch?v=twT-WZChfZ8",
              "https://www.youtube.com/watch?v=hrIPO8mQqtw",
              "https://www.youtube.com/watch?v=0pv0QtOi5l8",
              "https://www.youtube.com/watch?v=vr0sTKbV7lI",
              "https://www.youtube.com/watch?v=vxQvL_WhBGU",
              "https://www.youtube.com/watch?v=ZN2PfqZ4ihM",
              "https://www.youtube.com/watch?v=owKAHXf1y1A",
              "https://www.youtube.com/watch?v=bJ_09eoCmag",
              "https://www.youtube.com/watch?v=c7ByaI3T7Dc",
              "https://www.youtube.com/watch?v=9k97m8oWnaY",
              "https://www.youtube.com/watch?v=7sQCcGlK2bY",
              "https://www.youtube.com/watch?v=qQAhhithHa8",
              "https://www.youtube.com/watch?v=s2_NTiISZl4",
              "https://www.youtube.com/watch?v=E_Hwhp74Rhc",
              "https://www.youtube.com/watch?v=tyVCA_8MUV4",
              "https://www.youtube.com/watch?v=uzOXGgAgmPs",
              "https://www.youtube.com/watch?v=PpUWpxAb39w",
              "https://www.youtube.com/watch?v=ItW5CxLsLSo",
              "https://www.youtube.com/watch?v=EOpzN8ZHqpU",
              "https://www.youtube.com/watch?v=xGiILI906C4",
              "https://www.youtube.com/watch?v=wiVWafc3JBM",
              "https://www.youtube.com/watch?v=bhrmEy0wvD0",
              "https://www.youtube.com/watch?v=ivg3dLTarbs",
              "https://www.youtube.com/watch?v=usH9VUi2-Xg",
              "https://www.youtube.com/watch?v=NCwwfvPEVn8",
              "https://www.youtube.com/watch?v=l5zJvZKfMYE",
              "https://www.youtube.com/watch?v=qdFD-0OWBRo",
              "https://www.youtube.com/watch?v=gGXnILbrhsM",
              "https://www.youtube.com/watch?v=sSyPAAyL8nQ",
              "https://www.youtube.com/watch?v=_9x2cqO7-Ig",
              "https://www.youtube.com/watch?v=eoJGBr-tJXo",
              "https://www.youtube.com/watch?v=qs0hRHfnzTQ",
              "https://www.youtube.com/watch?v=9iaYNaENVH4",
              "https://www.youtube.com/watch?v=TPov_v9mLWc",
              "https://www.youtube.com/watch?v=84NkvxfMPtM",
              "https://www.youtube.com/watch?v=U6U4HhR3Fqc",
              "https://www.youtube.com/watch?v=yDB-191sa2M",
              "https://www.youtube.com/watch?v=E2MRMdaPKcc",
              "https://www.youtube.com/watch?v=9bwy85M1Zxg",
              "https://www.youtube.com/watch?v=VPz4bCQDGgk",
              "https://www.youtube.com/watch?v=clL2jLXtX4I",
              "https://www.youtube.com/watch?v=A57_63yP1UU",
              "https://www.youtube.com/watch?v=Jhu1M53AF0E",
              "https://www.youtube.com/watch?v=XyiQ2dwJHXE",
              "https://www.youtube.com/watch?v=asyIsn59Lnc",
              "https://www.youtube.com/watch?v=qIBqvr5_QqQ",
              "https://www.youtube.com/watch?v=apWQoMKVmW4",
              "https://www.youtube.com/watch?v=4o4P7KrkzXg",
              "https://www.youtube.com/watch?v=1og25U-d3_8",
              "https://www.youtube.com/watch?v=a29qZSRDBdE",
              "https://www.youtube.com/watch?v=02gVmoObrjM",
              "https://www.youtube.com/watch?v=YT6XwkcPcsw",
              "https://www.youtube.com/watch?v=A11AfJ2-3rE",
              "https://www.youtube.com/watch?v=pZ_2bATPi2I",
              "https://www.youtube.com/watch?v=bxGnbVOtRYo",
              "https://www.youtube.com/watch?v=vCAFlt4pQSQ",
              "https://www.youtube.com/watch?v=OM3e-J3euXo",
              "https://www.youtube.com/watch?v=3_W6bGuTfzU",
              "https://www.youtube.com/watch?v=lUD7ti47IQc",
              "https://www.youtube.com/watch?v=DrRsXhln4S8",
              "https://www.youtube.com/watch?v=EY6FHX6asU0"
            ],
            "notes": [
              "Watch the embedded lecture videos above and take notes on the key concepts for Techniques of Differentiation."
            ],
            "key": [
              "Core principles and worked examples for Techniques of Differentiation"
            ]
          },
          {
            "id": "1.6",
            "title": "Extreme Curve Sketching",
            "mins": 20,
            "videos": [
              "https://www.youtube.com/watch?v=BoVxc7dpj_o"
            ],
            "notes": [
              "Watch the embedded lecture video above and take notes on the key concepts for Extreme Curve Sketching."
            ],
            "key": [
              "Core principles and worked examples for Extreme Curve Sketching"
            ]
          },
          {
            "id": "1.7",
            "title": "Applications of Differentiation",
            "mins": 20,
            "videos": [
              "https://www.youtube.com/watch?v=RUS4mKo9tBk"
            ],
            "notes": [
              "Watch the embedded lecture video above and take notes on the key concepts for Applications of Differentiation."
            ],
            "key": [
              "Core principles and worked examples for Applications of Differentiation"
            ]
          },
          {
            "id": "1.8",
            "title": "Integration as an Inverse of Differentiation",
            "mins": 20,
            "videos": [
              "https://www.youtube.com/watch?v=o75AqTInKDU",
              "https://www.youtube.com/watch?v=xRspb-iev-g",
              "https://www.youtube.com/watch?v=b2ZFpE_yrLg"
            ],
            "notes": [
              "Watch the embedded lecture videos above and take notes on the key concepts for Integration as an Inverse of Differentiation."
            ],
            "key": [
              "Core principles and worked examples for Integration as an Inverse of Differentiation"
            ]
          },
          {
            "id": "1.9",
            "title": "Methods of Integration",
            "mins": 20,
            "videos": [
              "https://www.youtube.com/watch?v=sdYdnpYn-1o",
              "https://www.youtube.com/watch?v=gAJXvHKlN2k"
            ],
            "notes": [
              "Watch the embedded lecture videos above and take notes on the key concepts for Methods of Integration."
            ],
            "key": [
              "Core principles and worked examples for Methods of Integration"
            ]
          },
          {
            "id": "1.10",
            "title": "Definite Integral",
            "mins": 20,
            "videos": [
              "https://www.youtube.com/watch?v=1p0NHR5w0Lc",
              "https://www.youtube.com/watch?v=K0ORDCt5Ig0"
            ],
            "notes": [
              "Watch the embedded lecture videos above and take notes on the key concepts for Definite Integral."
            ],
            "key": [
              "Core principles and worked examples for Definite Integral"
            ]
          },
          {
            "id": "1.11",
            "title": "Applications of Integration (Area, Volumes)",
            "mins": 20,
            "videos": [
              "https://www.youtube.com/watch?v=F0uuW-I6icY",
              "https://www.youtube.com/watch?v=WvVrS64XcvQ"
            ],
            "notes": [
              "Watch the embedded lecture videos above and take notes on the key concepts for Applications of Integration (Area, Volumes)."
            ],
            "key": [
              "Core principles and worked examples for Applications of Integration (Area, Volumes)"
            ]
          }
        ]
      }
    ]
  },
  "MTH 104": {
    "title": "Elementary Mathematics IV",
    "thumbnail": "https://i.ytimg.com/vi/bZLhTFg0p7s/hqdefault.jpg",
    "about": "Elementary Mathematics IV covering Addition, Scalar Multiplication of Vectors, Two-Dimensional Coordinate Geometry: Straight Lines, Tangent & Normal, Kinematics of a Particle, and more.",
    "learn": [
      "Understand Addition, Scalar Multiplication of Vectors",
      "Understand Two-Dimensional Coordinate Geometry: Straight Lines",
      "Understand Tangent & Normal",
      "Understand Kinematics of a Particle"
    ],
    "topics": [
      {
        "title": "Course Topics",
        "subs": [
          {
            "id": "1.1",
            "title": "Addition, Scalar Multiplication of Vectors",
            "mins": 20,
            "videos": [
              "https://www.youtube.com/watch?v=bZLhTFg0p7s"
            ],
            "notes": [
              "Watch the embedded lecture video above and take notes on the key concepts for Addition, Scalar Multiplication of Vectors."
            ],
            "key": [
              "Core principles and worked examples for Addition, Scalar Multiplication of Vectors"
            ]
          },
          {
            "id": "1.2",
            "title": "Two-Dimensional Coordinate Geometry: Straight Lines",
            "mins": 20,
            "videos": [
              "https://www.youtube.com/watch?v=l9ioZA9brtc"
            ],
            "notes": [
              "Watch the embedded lecture video above and take notes on the key concepts for Two-Dimensional Coordinate Geometry: Straight Lines."
            ],
            "key": [
              "Core principles and worked examples for Two-Dimensional Coordinate Geometry: Straight Lines"
            ]
          },
          {
            "id": "1.3",
            "title": "Tangent & Normal",
            "mins": 20,
            "videos": [
              "https://www.youtube.com/watch?v=7EFYoQ6H7Tw"
            ],
            "notes": [
              "Watch the embedded lecture video above and take notes on the key concepts for Tangent & Normal."
            ],
            "key": [
              "Core principles and worked examples for Tangent & Normal"
            ]
          },
          {
            "id": "1.4",
            "title": "Kinematics of a Particle",
            "mins": 20,
            "videos": [
              "https://www.youtube.com/watch?v=dHjWVlfNraM",
              "https://www.youtube.com/watch?v=ZyyoPIyNGHg",
              "https://www.youtube.com/watch?v=QYKHEXIk-no"
            ],
            "notes": [
              "Watch the embedded lecture videos above and take notes on the key concepts for Kinematics of a Particle."
            ],
            "key": [
              "Core principles and worked examples for Kinematics of a Particle"
            ]
          },
          {
            "id": "1.5",
            "title": "Resisted Vertical Motion",
            "mins": 20,
            "videos": [
              "https://www.youtube.com/watch?v=198u1x8TBTo",
              "https://www.youtube.com/watch?v=QKMgoZso_kA",
              "https://www.youtube.com/watch?v=8LhvSHoDAzE",
              "https://www.youtube.com/watch?v=m3C8ix33cuA",
              "https://www.youtube.com/watch?v=tiw2K3_3d5Q",
              "https://www.youtube.com/watch?v=nR27TNHgKGw",
              "https://www.youtube.com/watch?v=eVDx9XerlGc",
              "https://www.youtube.com/watch?v=oZeukKzaDMg",
              "https://www.youtube.com/watch?v=rjnj2HnjCYM",
              "https://www.youtube.com/watch?v=hk0NlkMMVaQ",
              "https://www.youtube.com/watch?v=mXhg0WWzNZ8",
              "https://www.youtube.com/watch?v=8M1XzcJcB-E",
              "https://www.youtube.com/watch?v=TNCaH586jSc",
              "https://www.youtube.com/watch?v=qNKKnt7b1FM"
            ],
            "notes": [
              "Watch the embedded lecture videos above and take notes on the key concepts for Resisted Vertical Motion."
            ],
            "key": [
              "Core principles and worked examples for Resisted Vertical Motion"
            ]
          },
          {
            "id": "1.6",
            "title": "Elastic String",
            "mins": 20,
            "videos": [
              "https://www.youtube.com/watch?v=nIlk-CcWh3U",
              "https://www.youtube.com/watch?v=xarIVDrSOlI",
              "https://www.youtube.com/watch?v=ZVhAIe5xpmM",
              "https://www.youtube.com/watch?v=wxChozRdFa8"
            ],
            "notes": [
              "Watch the embedded lecture videos above and take notes on the key concepts for Elastic String."
            ],
            "key": [
              "Core principles and worked examples for Elastic String"
            ]
          },
          {
            "id": "1.7",
            "title": "Simple Pendulum",
            "mins": 20,
            "videos": [
              "https://www.youtube.com/watch?v=fnvGVsxPuLs"
            ],
            "notes": [
              "Watch the embedded lecture video above and take notes on the key concepts for Simple Pendulum."
            ],
            "key": [
              "Core principles and worked examples for Simple Pendulum"
            ]
          },
          {
            "id": "1.8",
            "title": "Impulse",
            "mins": 20,
            "videos": [
              "https://www.youtube.com/watch?v=yNF06ibYY8M",
              "https://www.youtube.com/watch?v=bl2gEps8pEk"
            ],
            "notes": [
              "Watch the embedded lecture videos above and take notes on the key concepts for Impulse."
            ],
            "key": [
              "Core principles and worked examples for Impulse"
            ]
          },
          {
            "id": "1.9",
            "title": "Impact of Two Smooth Sphere and of a Sphere on a Smooth Sphere",
            "mins": 20,
            "videos": [
              "https://www.youtube.com/watch?v=uzfeib3MkF8"
            ],
            "notes": [
              "Watch the embedded lecture video above and take notes on the key concepts for Impact of Two Smooth Sphere and of a Sphere on a Smooth Sphere."
            ],
            "key": [
              "Core principles and worked examples for Impact of Two Smooth Sphere and of a Sphere on a Smooth Sphere"
            ]
          }
        ]
      }
    ]
  },
  "MTH 315": {
    "title": "Engineering Mathematics I",
    "thumbnail": "https://i.ytimg.com/vi/FrF1QBP8ejo/hqdefault.jpg",
    "about": "Ordinary differential equations, Bernoulli equations, Laplace transforms, method of undetermined coefficients, and variation of parameters.",
    "learn": [
      "Form and solve first-order ordinary differential equations and Bernoulli equations",
      "Compute Laplace transforms and apply them to differential equations",
      "Solve higher-order ODEs using undetermined coefficients and variation of parameters"
    ],
    "topics": [
      {
        "title": "First-Order Differential Equations",
        "subs": [
          {
            "id": "1.1",
            "title": "Introduction to Differential Equations",
            "mins": 20,
            "videos": [
              "https://youtu.be/FrF1QBP8ejo?si=Gw95vWiI90PJyWn2"
            ],
            "notes": [
              "Watch the embedded lecture video above and take notes on the key concepts for Introduction to Differential Equations."
            ],
            "key": [
              "Core principles and worked examples for Introduction to Differential Equations"
            ]
          },
          {
            "id": "1.2",
            "title": "Formation of Differential Equations",
            "mins": 18,
            "videos": [
              "https://youtu.be/m_1vmE7CCfE?si=6s3rN3DYH4nPzizC"
            ],
            "notes": [
              "Watch the embedded lecture video above and take notes on the key concepts for Formation of Differential Equations."
            ],
            "key": [
              "Core principles and worked examples for Formation of Differential Equations"
            ]
          },
          {
            "id": "1.3",
            "title": "Solution to First Order Differential Equations",
            "mins": 22,
            "videos": [
              "https://youtu.be/IFpT-Ptmkyg?si=1EhEBJcvUYEPuRzk"
            ],
            "notes": [
              "Watch the embedded lecture video above and take notes on the key concepts for Solution to First Order Differential Equations."
            ],
            "key": [
              "Core principles and worked examples for Solution to First Order Differential Equations"
            ]
          },
          {
            "id": "1.4",
            "title": "Bernoulli Equation",
            "mins": 20,
            "videos": [
              "https://youtu.be/BoI_ej-T0V4?si=NSd_ENYuNY4Kjct1"
            ],
            "notes": [
              "Watch the embedded lecture video above and take notes on the key concepts for Bernoulli Equation."
            ],
            "key": [
              "Core principles and worked examples for Bernoulli Equation"
            ]
          }
        ]
      },
      {
        "title": "Laplace Transforms & Higher-Order Methods",
        "subs": [
          {
            "id": "2.1",
            "title": "Laplace Transformation",
            "mins": 22,
            "videos": [
              "https://youtu.be/MppvruSD868?si=dSJMYI0kwVI6-sjI"
            ],
            "notes": [
              "Watch the embedded lecture video above and take notes on the key concepts for Laplace Transformation."
            ],
            "key": [
              "Core principles and worked examples for Laplace Transformation"
            ]
          },
          {
            "id": "2.2",
            "title": "Solving D.E by Laplace Transform",
            "mins": 24,
            "videos": [
              "https://youtu.be/gS0hSbGI9Dg?si=aY3HVSFpExZv8L4r"
            ],
            "notes": [
              "Watch the embedded lecture video above and take notes on the key concepts for Solving D.E by Laplace Transform."
            ],
            "key": [
              "Core principles and worked examples for Solving D.E by Laplace Transform"
            ]
          },
          {
            "id": "2.3",
            "title": "Method of Undetermined Coefficient",
            "mins": 22,
            "videos": [
              "https://youtu.be/P3fc6v191mA?si=uvIlULz-GOhYUEqP"
            ],
            "notes": [
              "Watch the embedded lecture video above and take notes on the key concepts for Method of Undetermined Coefficient."
            ],
            "key": [
              "Core principles and worked examples for Method of Undetermined Coefficient"
            ]
          },
          {
            "id": "2.4",
            "title": "Method of Variation of Parameters",
            "mins": 24,
            "videos": [
              "https://youtu.be/Ik3YW1JGr_A?si=nO5b2KycMoSSxEKV"
            ],
            "notes": [
              "Watch the embedded lecture video above and take notes on the key concepts for Method of Variation of Parameters."
            ],
            "key": [
              "Core principles and worked examples for Method of Variation of Parameters"
            ]
          }
        ]
      }
    ]
  }
};
})();

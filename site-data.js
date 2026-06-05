// Edit this file whenever you want to change the text on the website.
// Tip: use backticks (`...`) for longer text blocks so you can safely write
// multiple sentences without worrying about quote marks on each line.
// The most useful fields are:
// - profile.summary
// - customMessage.heading
// - customMessage.body
// - about
// - news
// - researchHighlights
window.siteContent = {
  profile: {
    name: "Moon Bakaya Hazarika",
    tagline: "Computational aerosciences • Multiphysics • Scientific computing",
    role: "Ph.D. candidate in Aerospace Engineering and Scientific Computing, University of Michigan",
    summary:
      `I am pursuing a Ph.D. under the guidance of Prof. Karthik Duraisamy at the Computational Aerosciences Lab, University of Michigan. My work focuses on developing novel numerical and computational methods for hydrodynamics coupled with multiphysics, with particular emphasis on radiation hydrodynamics.`,
//    currentFocus:
//      "Developing active flux and coarse-grained radiation modeling approaches for large-scale, high-fidelity multiphysics simulation.",
    location: "Ann Arbor, Michigan, USA",
    email: "moonbh@umich.edu",
    github: "https://github.com/MoonBH-UoM",
    linkedin: "https://www.linkedin.com/in/moon-bakaya-hazarika",
    cv: "Moon_Bakaya_Hazarika_Resume_Long.pdf"
  },

//  heroPills: [
//    "University of Michigan",
//    "Hydrodynamics + multiphysics",
//    "Radiation transport",
//    "Hypersonic flow modeling"
//  ],

  about: [
    `My research sits at the intersection of computational fluid dynamics, scientific computing, and multiphysics modeling. I am particularly interested in numerical methods that remain reliable in extreme flow regimes while still scaling to practical, high-performance simulations. My current work includes the development of Active Flux methods for hydrodynamics coupled with multiphysics.`,
    `I earned my B.Tech. in Aerospace Engineering from the Indian Institute of Space Science and Technology (IIST), Thiruvananthapuram, India. After that, I worked as an engineer in India's space industry, focusing on heat flux estimation and thermal response analysis for launch vehicles, space vehicles, hypersonic engine components, and electronic packages. I later completed my M.S.E. in Aerospace Engineering at the University of Michigan and continued there for my Ph.D.`,
//    "I enjoy problems that require both physical insight and careful numerical implementation, whether that means building transport solvers, improving stability properties of flux schemes, or making multiphysics workflows tractable at scale."
  ],

  customMessage: {
    heading: "Apart from Research",
    body:
      `When I am not doing research, you can usually find me baking, swimming, reading, learning languages, taking long walks or hikes, or exploring cuisines from around the world. I also enjoy community engagement, especially around STEM education in schools and environmental preservation. I served as Secretary of the Michigan Gamma Chapter of Tau Beta Pi, the engineering honor society, during the Fall 2025 and Winter 2026 terms.`
  },

  interests: [
    "Finite volume methods",
    "Radiation hydrodynamics",
    "Multiphysics simulation",
    "Scientific computing"
  ],

  // NEWS ITEMS
  // Copy one block, paste it below, and change:
  // - date: short date label shown on the card
  // - text: one short update sentence
  news: [
    {
      date: "Apr 2026, Nov 2025",
      text: "Co-authored work on radiation hydrodynamic instabilities was presented at the Salishan Conference on High Speed Computing and at SC25."
    },
    {
      date: "Jan 2026",
      text: "Presented coarse-grained modeling of radiation processes in non-equilibrium laser-induced plasma at AIAA SciTech 2026."
    },
    {
      date: "Jun-Aug 2025",
      text: "Completed the Co-Design Summer School at Los Alamos National Laboratory, working on FleCSI-HARD and radiating hydrodynamic instabilities."
    },
    {
      date: "Jan-May 2025",
      text: "Served as Graduate Student Instructor for AEROSP 525: Introduction to Turbulent Flows."
    }
  ],

  // RESEARCH HIGHLIGHTS
  // - title: card heading
  // - text: 1-3 sentences describing the project
  researchHighlights: [
    {
      title: "Active flux methods for hydrodynamics coupled with multiphysics",
      text:
        `Exploring numerical schemes that preserve accuracy and robustness while extending hydrodynamic solvers toward richer multiphysics settings.`
    },
    {
      title: "Coarse-grained modeling of radiation processes",
      text:
        `Implemented homogenization-based approaches for multi-group radiation transport to reduce computational complexity without losing key physics.`
    },
    {
      title: "Radiation hydrodynamics for laser-plasma interaction",
      text:
        `Built Lagrangian and Eulerian formulations with electron and ion heat diffusion, multi-group radiation transport, laser deposition, and single-group thermonuclear burning.`
    },
    {
      title: "Entropy-stable flux schemes for reacting hypersonic flows",
      text:
        `Implemented entropy-stable numerical fluxes with chemically reacting source terms, including forward and backward reaction rates and Gibbs free energy effects.`
    },
    {
      title: "Radiating instabilities at scale with FleCSI-HARD",
      text:
        `At Los Alamos National Laboratory, implemented adaptive flux-limited diffusion and benchmarked Kelvin-Helmholtz, Rayleigh-Taylor, Gaussian pulse, and linear wave cases.`
    }
  ],

  // EXPERIENCE ITEMS
  // Copy one block, paste it below, and change:
  // - title: role name
  // - place: university / lab / company
  // - date: date range shown on the right
  // - details: 1-2 sentences about the work
  experience: [
    {
      title: "Research Associate",
      place: "University of Michigan",
      date: "May 2023 - Present",
      details:
        "Working with Prof. Karthik Duraisamy on numerical and computational methods for hydrodynamics coupled with multiphysics."
    },
    {
      title: "Graduate Student Instructor, AEROSP 525",
      place: "University of Michigan",
      date: "Jan 2025 - May 2025",
      details:
        "Led office hours and tutorial support for Introduction to Turbulent Flows."
    },
    {
      title: "Research Intern, Co-Design Summer School",
      place: "Los Alamos National Laboratory",
      date: "Jun 2025 - Aug 2025",
      details:
        "Worked with Dr. Julien Loiseau and Dr. Hyun Lim on radiation transport and hydrodynamic instabilities using FleCSI-HARD."
    },
//    {
//      title: "Scientist/Engineer SC",
//      place: "Indian Space Research Organization (VSSC)",
//      date: "Sep 2019 - Aug 2022",
//      details:
//        "Performed thermal analysis and heat flux estimation for launch vehicles, hypersonic engine components, space systems, and electronics packages across missions including Gaganyaan, SSLV, NISAR, and RLV."
//    },
    {
      title: "Researcher, Martian rotorcraft system design",
      place: "University of Michigan",
      date: "Jan 2023 - Dec 2023",
      details:
        "Contributed to the design and development of a multi-rotor drone for hovering in Martian atmospheric conditions under Prof. Mirko Gamba."
    },
    {
      title: "Research Intern",
      place: "Indian Institute of Technology Delhi",
      date: "Dec 2018 - Aug 2019",
      details:
        "Studied film cooling over a flat plate and designed propellers for specified thrust levels in single- and contra-rotating aircraft engines."
    }
  ],

  education: [
    {
      degree: "Ph.D., Aerospace Engineering and Scientific Computing",
      school: "University of Michigan",
      date: "2024 - Present"
    },
    {
      degree: "M.S.E., Aerospace Engineering",
      school: "University of Michigan",
      date: "2022 - 2024",
      extra: "GPA: 4.0/4.0"
    },
    {
      degree: "B.Tech., Aerospace Engineering",
      school: "Indian Institute of Space Science and Technology",
      date: "2015 - 2019",
      extra: "GPA: 8.67/10"
    }
  ],

//  skills: [
//    {
//      label: "Methods",
//      items: [
//        "Finite volume methods",
//        "Implicit and explicit time integration",
//        "Mesh refinement",
//        "Heat transfer simulation",
//        "Aerothermal design",
//        "Code optimization"
//      ]
//    },
//    {
//      label: "Programming",
//      items: [
//        "Fortran",
//        "C/C++",
//        "Python",
//        "MATLAB",
//        "MPI",
//        "OpenMP",
//        "PETSc",
//        "NumPy / SciPy"
//      ]
//    },
//    {
//      label: "Engineering Tools",
//      items: [
//        "ANSYS Fluent",
//        "ICEM CFD",
//        "Siemens NX",
//        "CATIA",
//        "AutoCAD",
//        "LaTeX",
//        "Git",
//        "Slurm"
//      ]
//    }
//  ],

  // PUBLICATIONS
  // Each item below is one full citation line.
  // For long citations, prefer backticks instead of quotes:
  // `Author 1, Author 2. Title. Venue, Year.`
  publications: [
    "Andersson, Bannerman, Hazarika, Jariwala, Mathurin, Quashie, Loiseau, and Lim. Numerical Investigation of Radiation Hydrodynamic Instabilities at Scale with FleCSI-HARD. Salishan Conference on High Speed Computing, 2026; SC25, 2025.",
    "Hazarika, Duraisamy, Cambier, Munafo, Panesi, and Jo. Coarse-Grained Modeling of Radiation Processes in Non-Equilibrium Laser-Induced Plasma. AIAA SciTech Forum, 2026.",
    "Chen, Hazarika, Bates, and Gamba. Slip Effect Correction for Propeller Blades on Martian Rotorcraft at Rarefied Atmospheric Conditions. AIAA SciTech Forum, 2025.",
    "Hazarika, Wang, Gamba, and Santangelo. Development of a Preliminary Design Methodology for Rotorcrafts in Martian Atmospheric Conditions and Experimental Validation of the Method. ASCEND 2023.",
    "Hazarika, Pandey, Vanitha, Prabhu, and Anoop. Studies on Ambient Temperature Variation in Launch Vehicle Compartments during Depressurization. IHMTC-2021.",
    "Pillai, Hazarika, Goel, Gupta, Bharat, and Sreenivas. Comparative Evaluation of Thermal and Hydraulic Performances of Series and Parallel Space Radiators. International Journal of Energy for a Clean Environment."
  ],

  contact: [
    {
      label: "Email",
      value: "moonbh@umich.edu",
      href: "mailto:moonbh@umich.edu"
    },
    {
      label: "GitHub",
      value: "github.com/MoonBH-UoM",
      href: "https://github.com/MoonBH-UoM"
    },
    {
      label: "LinkedIn",
      value: "linkedin.com/in/moon-bakaya-hazarika",
      href: "https://www.linkedin.com/in/moon-bakaya-hazarika"
    },
    {
      label: "Location",
      value: "Ann Arbor, Michigan, USA"
    }
  ]
};

/*
STARTER TEMPLATES

Copy any block below into the matching section above and edit the values.

NEWS ITEM
{
  date: "Jun 2026",
  text: "Started a new project on ..."
}

RESEARCH HIGHLIGHT
{
  title: "Project title",
  text: `1-3 sentences describing the project.`
}

EXPERIENCE ITEM
{
  title: "Role name",
  place: "University / Lab / Company",
  date: "Jan 2026 - Present",
  details: `One or two sentences about the work.`
}

PUBLICATION
`Author 1, Author 2. Paper title. Venue, Year.`

ABOUT PARAGRAPH
`Write one paragraph about your background, current work, or interests.`

CUSTOM MESSAGE
customMessage: {
  heading: "Section title",
  body: `Write a more personal note here.`
}
*/

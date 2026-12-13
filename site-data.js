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
    tagline: "Numerical methods • Radiation hydrodynamics",
    role: "Ph.D. candidate in Aerospace Engineering and Scientific Computing, University of Michigan",
    summary:
      `I develop numerical methods for hydrodynamics and multiphysics flows, with a focus on semi-discrete Active Flux schemes and radiation hydrodynamics.`,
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
    `I work with Prof. Karthik Duraisamy in Michigan's Computational Aerosciences Lab on numerical methods for coupled flows. My interests include reconstruction, general equations of state, radiation transport, and time integration. My background also includes aerospace thermal analysis and parallel scientific computing.`,
//    "I enjoy problems that require both physical insight and careful numerical implementation, whether that means building transport solvers, improving stability properties of flux schemes, or making multiphysics workflows tractable at scale."
  ],

  customMessage: {
    heading: "Apart from Research",
    body:
      `Outside research, I enjoy baking, swimming, reading, learning languages, long walks and hikes, and exploring world cuisines. I also care about STEM outreach and environmental preservation. I served as Secretary of Tau Beta Pi's Michigan Gamma Chapter in Fall 2025 and Winter 2026.`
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
      date: "Nov 2026",
      text: "Presented work on turbulence-radiation coupling in linearized homogeneous shear at APS DFD 2026."
    },
    {
      date: "Apr 2026",
      text: "Co-authored FleCSI-HARD work was presented at Salishan, following our SC25 poster."
    },
    {
      date: "Jan 2026",
      text: "Presented coarse-grained radiation modeling for non-equilibrium laser-induced plasma at AIAA SciTech 2026."
    }
  ],

  // RESEARCH HIGHLIGHTS
  // - title: card heading
  // - text: 1-3 sentences describing the project
  researchHighlights: [
    {
      title: "Semi-discrete Active Flux",
      text:
        `Developing a Python solver for single-material hydrodynamics, studying reconstruction and low- and high-Mach behavior, and adding a Mie-Gruneisen equation of state.`
    },
    {
      title: "Radiation transport and hydrodynamics",
      text:
        `Using homogenization to obtain effective multigroup opacities and studying the coupling of two-moment radiation transport with hydrodynamics.`
    },
    {
      title: "Turbulence-radiation coupling",
      text:
        `Modeling radiation coupling in linearized homogeneous shear using the Eddington approximation and flux-limited diffusion.`
    },
    {
      title: "Entropy-stable schemes",
      text:
        `Implemented numerical fluxes for chemically reacting hypersonic flows and assessed their ability to capture discontinuities.`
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
        "Developing numerical methods for hydrodynamics and radiation transport with Prof. Karthik Duraisamy."
    },
    {
      title: "Research Intern, Co-Design Summer School",
      place: "Los Alamos National Laboratory",
      date: "Jun 2025 - Aug 2025",
      details:
        "Implemented adaptive flux-limited diffusion, including variable Eddington tensor capability, and benchmarked radiating instabilities in FleCSI-HARD with Dr. Julien Loiseau and Dr. Hyun Lim."
    },
    {
      title: "Graduate Student Instructor, AEROSP 525",
      place: "University of Michigan",
      date: "Jan 2025 - May 2025",
      details:
        "Led office hours and tutorials for Introduction to Turbulent Flows."
    },
//    {
//      title: "Scientist/Engineer SC",
//      place: "Indian Space Research Organization (VSSC)",
//      date: "Sep 2019 - Aug 2022",
//      details:
//        "Performed thermal analysis and heat flux estimation for launch vehicles, hypersonic engine components, space systems, and electronics packages across missions including Gaganyaan, SSLV, NISAR, and RLV."
//    },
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
      date: "2022 - 2024"
    },
    {
      degree: "B.Tech., Aerospace Engineering",
      school: "Indian Institute of Space Science and Technology",
      date: "2015 - 2019"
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
    "Zambrano, Hazarika, Sanchis-Agudo, and Duraisamy. Modeling Turbulence-Radiation Coupling in Linearized Homogeneous Shear. APS Division of Fluid Dynamics Annual Meeting, November 2026.",
    "Andersson, Bannerman, Hazarika, Jariwala, Mathurin, Quashie, Loiseau, and Lim. Numerical Investigation of Radiation Hydrodynamic Instabilities at Scale with FleCSI-HARD. Salishan Conference on High Speed Computing, 2026; SC25, 2025.",
    "Hazarika, Duraisamy, Cambier, Munafo, Panesi, and Jo. Coarse-Grained Modeling of Radiation Processes in Non-Equilibrium Laser-Induced Plasma. AIAA SciTech Forum, 2026.",
    "Chen, Hazarika, Bates, and Gamba. Slip Effect Correction for Propeller Blades on Martian Rotorcraft at Rarefied Atmospheric Conditions. AIAA SciTech Forum, 2025.",
    "Hazarika, Wang, Gamba, and Santangelo. Development of a Preliminary Design Methodology for Rotorcrafts in Martian Atmospheric Conditions and Experimental Validation of the Method. ASCEND 2023."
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

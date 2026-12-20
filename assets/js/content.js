/* =====================================================================
   SITE CONTENT: the only file you need to edit to update the website.
   ---------------------------------------------------------------------
   Every tab of the site is drawn from the lists below. To update:
     * add a photo:     put the file in assets/img/gallery/ and list it
                        under the photos of that place in `gallery`
     * add a student:   put a photo in assets/img/people/ and fill in a
                        `group.phd` or `group.ug` entry
     * add news:        add an entry at the TOP of `news`
     * add a paper:     add it at the TOP of `publications.journals`
                        once it is accepted; numbering updates itself
     * add a video:     add an entry to `videos` (YouTube id or an
                        .mp4 file placed in assets/videos/)
   Keep the commas between entries. Text in "quotes" can contain any
   characters except a plain double quote; use ' or “ ” instead.
   ===================================================================== */

window.SITE = {

  /* ---------------------------------------------------------------- */
  profile: {
    // Private visitor counter. After signing up at goatcounter.com, write your code here,
    // for example  goatcounter: "nandapoddar",  and the counter starts on every page.
    goatcounter: "nandapoddar",
    name: "Nanda Poddar",
    title: "Dr.",
    role: "Research Assistant Professor",
    dept: "Department of Mathematics, College of Engineering and Technology",
    inst: "SRM Institute of Science and Technology",
    place: "Kattankulathur, Chennai 603203, Tamil Nadu, India",
    office: "Room 510 B, CRC Block",
    photo: "assets/img/people/nanda-poddar.jpg",
    // When the updated CV is ready, upload it to the files folder and write its path here,
    // for example  cv: "files/Nanda_Poddar_CV.pdf",
    cv: "",
    tagline: "I study how solutes, particles and microorganisms are carried, spread out and taken up by the flows around them.",
    group: {
      name: "Poddar Complex Flows Group",
      subtitle: "Transport, Active Matter and Instability",
      topics: "Solute dispersion, particle transport, microswimmers and gravity currents",
      intro: "The Poddar Complex Flows Group studies how things move, spread and change inside flowing fluids. We follow dissolved substances and drugs as they disperse and react, particles and microplastics as they settle, tumble and are caught at walls, and microswimmers as they steer through shear, and we ask how gravity currents spread and why their fronts break into fingers. We combine exact and asymptotic analysis with careful computation and physics-informed machine learning, in the hope that the mathematics we build is useful for environmental and biomedical problems."
    },
    visiting: [
      "Visiting Faculty, School of Mechanics and Engineering Science, Peking University, Beijing, China",
      "Visiting Faculty, Macao Environmental Research Institute, Macau University of Science and Technology, Macao SAR, China",
      "Invited Visiting Professor, Centre National de la Recherche Scientifique (CNRS), France"
    ],
    editorial: [
      "Editor, The European Physical Journal Plus (Springer Nature)",
      "Associate Editor, Journal of Vibration Testing and System Dynamics (L&H Scientific)"
    ],
    emails: ["nandap@srmist.edu.in", "nandapoddarcr7@gmail.com"],
    bio: [
      "I am an applied mathematician working in fluid mechanics, and most of my research asks a simple question in many different settings: when something is released into a moving fluid, where does it go, how quickly does it spread, and how much of it survives the journey? The ‘something’ may be a dissolved drug in a narrowed artery, a pollutant in a wetland, a settling grain of sediment, a swimming alga or an elongated piece of microplastic tumbling towards a filter.",
      "My doctoral work at Cooch Behar Panchanan Barma University, completed in January 2023, dealt with Taylor dispersion and reactive solute transport in channels and tubes. Since then the work has grown through research positions at the University of Warwick, Tsinghua University, Ben-Gurion University of the Negev and the University of Galway, where I held a Government of Ireland Postdoctoral Fellowship, and through visits to Cambridge, Oxford, Manchester, York and UCL. Today it takes in non-Gaussian dispersion in stenosed viscoplastic flows, transport between sorptive and retentive walls, settling particles in turbulent open channels, gyrotactic swimmers that switch between straight and helical swimming, elongated particles that vault and pin at permeable walls, and lubricated gravity currents of power-law fluids.",
      "I like to look at each problem from more than one side, so I pair classical multiscale, moment and similarity methods with careful numerics on layer-adapted meshes, finite-volume and finite-element schemes, stochastic Lagrangian simulation and, more recently, physics-informed neural networks. Since December 2025 I have been a Research Assistant Professor at SRM Institute of Science and Technology in Chennai, and I hold visiting appointments at Peking University, at Macau University of Science and Technology and with CNRS in France. I also serve as an Editor of The European Physical Journal Plus.",
      "I lead the Poddar Complex Flows Group, which works on transport, active matter and instability in fluid flows. My aim is to build a friendly and ambitious group whose mathematics speaks directly to environmental monitoring and biomedical engineering, and I am always glad to hear from students and colleagues who share that curiosity."
    ]
  },

  /* Profile links shown in the header, home page and contact page ---- */
  links: [
    { label: "Google Scholar", short: "Google Scholar", url: "https://scholar.google.com/citations?user=ShM43h8AAAAJ" },
    { label: "Scopus ID 57222198286", short: "Scopus", url: "https://www.scopus.com/authid/detail.uri?authorId=57222198286" },
    { label: "Web of Science ACY-5746-2022", short: "Web of Science", url: "https://www.webofscience.com/wos/author/record/ACY-5746-2022" },
    { label: "ResearchGate", short: "ResearchGate", url: "https://www.researchgate.net/profile/Nanda-Poddar-2" },
    { label: "LinkedIn", short: "LinkedIn", url: "https://www.linkedin.com/in/nandapoddar/" },
    { label: "Faculty page", short: "Faculty page", url: "https://www.srmist.edu.in/faculty/dr-nanda-poddar/" }
  ],

  /* ---------------------------------------------------------------- */
  /* Pinned notices at the top of the News tab and on the home page.  */
  announcements: [
    {
      title: "Prospective Ph.D. students, undergraduate researchers and postdoctoral fellows",
      text: "I welcome enquiries from motivated students with a background in mathematics, physics or engineering who would like to work on fluid mechanics, transport phenomena, active matter or scientific machine learning. Please write with a short CV and a paragraph on the problems that interest you.",
      action: { label: "Write to me", url: "mailto:nandap@srmist.edu.in" }
    }
  ],

  /* News: newest first. tag is one of: Paper, Talk, Visit, Appointment, Award, Event, Teaching, Group */
  news: [
    { date: "2026", tag: "Paper", text: "Accepted in Proceedings of the Royal Society A (article in press): “Catheter-modulated transient solute dispersion in micropolar annular flow with a retentive and absorptive arterial wall”." },
    { date: "2026", tag: "Paper", text: "Published in the Journal of Contaminant Hydrology: “Transport of settling particles from a periodic source in turbulent open-channel flow: implications for intermittent particulate discharge”." },
    { date: "Jul 2026", tag: "Talk", text: "Invited talk and organised the minisymposium “Reactive Transport in Complex Flows: Theoretical and Computational Perspectives” at RAAM 2026, IIT Hyderabad." },
    { date: "Dec 2025", tag: "Appointment", text: "Joined the Department of Mathematics, SRM Institute of Science and Technology, Chennai, as Research Assistant Professor." },
    { date: "Nov 2025", tag: "Talk", text: "Presented work on gyrotactic microorganisms in oscillatory channel flow with reactive boundaries at the APS Division of Fluid Dynamics Annual Meeting, Houston." },
    { date: "Aug 2025", tag: "Talk", text: "Spoke on time- and space-dependent boundary absorption at the 2nd European Fluid Dynamics Conference (EFDC2), University College Dublin." },
    { date: "Jun 2025", tag: "Visit", text: "Invited seminars at the University of Manchester (Physical and Applied Mathematics) and the University of York (Mathematical Biology)." },
    { date: "May 2025", tag: "Visit", text: "Research visits to DAMTP Cambridge, the Mathematical Institute in Oxford (invited seminar) and University College London." },
    { date: "May 2025", tag: "Talk", text: "Distinguished Speaker at the workshop on Physics-Driven Machine Learning for Fluid Dynamics (PDMF-WP 2025), ABV-IIITM Gwalior." },
    { date: "Apr 2025", tag: "Event", text: "Organised the 21st Workshop on Numerical Methods for Problems with Layer Phenomena at the University of Galway." },
    { date: "Oct 2024", tag: "Award", text: "Began a Government of Ireland Postdoctoral Fellowship (Irish Research Council) at the University of Galway." }
  ],

  /* ---------------------------------------------------------------- */
  /* Research themes. `sim` picks the live animation drawn beside it. */
  themes: [
    {
      id: "taylor", sim: "reactive",
      title: "Shear dispersion and reactive transport",
      short: "How shear and diffusion together spread a solute, and how reactions in the fluid and at the walls remove it.",
      text: "When a drop of dye is released into a pipe, the fast centre stretches it while diffusion smears it across the stream, and together they spread it far faster than diffusion alone. This is Taylor dispersion. I extend it to oscillatory and multifrequency flows, magnetohydrodynamic and electro-osmotic channels, and to walls that absorb, retain or exchange solute independently. Beyond the mean and the spread, I compute the skewness and kurtosis of the cloud to capture the non-Gaussian stage that matters for peak concentrations.",
      points: ["Oscillatory, multifrequency and pulsatile flows", "Sorptive, retentive and absorbing boundaries", "Higher-order moments and non-Gaussian transport", "MHD and electrokinetic microchannels"]
    },
    {
      id: "stenosis", sim: "stenosis",
      title: "Transport in arteries and complex fluids",
      short: "Drug and solute transport in narrowed and catheterised arteries filled with non-Newtonian fluids.",
      text: "Blood behaves like a viscoplastic, thixotropic fluid in narrow vessels: it can move as an unsheared plug in the core while it shears near the wall. I study how a stenosis or a catheter, and wall retention and absorption, change the way a drug or tracer is carried along, using Casson, Herschel–Bulkley, micropolar, couple-stress and viscoelastic models.",
      points: ["Stenosed and catheterised arteries", "Viscoplastic and thixotropic rheology", "Micropolar and couple-stress fluids", "Wall retention and absorption"]
    },
    {
      id: "particles", sim: "jeffery",
      title: "Particles at walls and filtration",
      short: "How elongated particles such as microplastic fibres tumble, vault and get pinned at permeable walls.",
      text: "An elongated particle in a shear flow rotates on a Jeffery orbit, spending long times aligned with the flow and then flipping quickly. Close to a permeable wall, such as a filter or a porous bed, a flip can make it vault over the surface or pin it against a pore, and which of the two happens depends on its history. I model this orientation dynamics to understand how shape controls the capture of microplastics and fibres.",
      points: ["Jeffery orbits of non-spherical particles", "Vaulting, pinning and hysteresis", "Microplastic transport", "Fibre bridging and threading at filter pores"]
    },
    {
      id: "swimmers", sim: "swimmers",
      title: "Active matter and microswimmers",
      short: "Gyrotactic swimmers that switch between straight and helical swimming in vertical shear flows.",
      text: "Many algae swim upwards because they are bottom-heavy, while the shear of the surrounding flow tries to rotate them. This competition, called gyrotaxis, focuses or scatters populations. I study how switching between straight and helical swimming controls their drift and dispersion in vertical shear, and how reactive boundaries change their transport in oscillatory channel flow, using dual Lagrangian and Eulerian models.",
      points: ["Gyrotaxis in vertical shear", "Straight and helical swimming", "Drift and dispersion of populations", "Dual Lagrangian–Eulerian modelling"]
    },
    {
      id: "gravity", sim: "gravity",
      title: "Lubricated gravity currents",
      short: "Viscous currents that spread over a thin lubricating layer, as glaciers do over meltwater.",
      text: "A viscous fluid released on a slippery layer spreads as a gravity current whose front can run ahead of, or lock with, the lubricating layer beneath. Starting from my postdoctoral work at Ben-Gurion University of the Negev, I look for global similarity solutions for power-law fluids and study when the two fronts lock together, with applications to ice sheets and industrial coating.",
      points: ["Power-law and non-Newtonian layers", "Global similarity solutions", "Front locking", "Glacial and industrial applications"]
    },
    {
      id: "instability", sim: "fingering",
      title: "Flow instability and viscous fingering",
      short: "How a smooth front between two fluids breaks into fingers when a runny fluid pushes into a thicker one.",
      text: "When a runny fluid pushes into a thicker one, as meltwater does beneath a glacier or water does when it displaces oil in rock, the smooth front between them is unstable: tiny ripples grow into long fingers. During my postdoctoral work at Ben-Gurion University of the Negev I studied the instability of lubricated gravity currents with linear stability theory and numerical simulation. I continue to ask which wavelengths grow fastest, how rheology and lubrication change them, and how the fingers alter the spreading and mixing that follow.",
      points: ["Linear stability analysis", "Saffman–Taylor viscous fingering", "Instability of lubricated gravity currents", "Numerical simulation of interfacial patterns"]
    },
    {
      id: "settling", sim: "settling",
      title: "Sediment and environmental transport",
      short: "Settling particles and pollutants in turbulent open channels, wetlands, tidal and ice-covered flows.",
      text: "Grains of sediment and particulate pollutants sink while turbulence keeps lifting them, and vegetation, wind shear or a bed that absorbs material all change what reaches downstream. I model the vertical distribution and longitudinal dispersion of settling particles in turbulent open-channel, wetland, tidal and ice-covered flows, including intermittent sources such as periodic discharges.",
      points: ["Turbulent open-channel flow", "Wetland and tidal flows", "Bed absorption and vegetation", "Periodic and intermittent sources"]
    },
    {
      id: "methods", sim: "moments",
      title: "Methods: analysis, computation and learning",
      short: "Moment methods, multiscale analysis, layer-adapted numerics, stochastic simulation and physics-informed neural networks.",
      text: "I combine exact and asymptotic analysis with computation. Analytical tools include the method of moments, multiscale homogenisation, Gill's generalised dispersion method, a generalised auxiliary-time extension method for transient multifrequency problems and similarity solutions. Numerical tools include finite differences on layer-adapted meshes, fitted-operator schemes, finite-volume and finite-element methods, stochastic differential equations solved by Lagrangian random walks, and physics-informed neural networks for wall-reactive dispersion.",
      points: ["Moments, homogenisation and Gill's method", "Layer-adapted meshes and fitted operators", "Finite-volume and finite-element methods", "Stochastic simulation and PINNs"]
    }
  ],

  /* ---------------------------------------------------------------- */
  /* Publications. Write authors as in the paper; "N. Poddar" is set  */
  /* in bold automatically and † marks the corresponding author.      */
  /* tags link a paper to research themes (ids above).                */
  publications: {
    /* Manuscripts under review are not shown on the website. They are kept
       here so that you can move one into `journals` (with year, details
       and doi) once it is accepted.
      { authors: "N. Poddar†, S. Ahmed, K. K. Mondal & G. Chen", title: "Higher moment statistics for non-Gaussian solute transport in stenosed thixotropic viscoplastic flows", venue: "Journal of Fluid Mechanics", status: "Under review", tags: ["stenosis", "taylor"] },
      { authors: "N. Poddar†", title: "Vaulting, pinning and hysteresis of elongated particles at a permeable wall", venue: "Journal of Fluid Mechanics", status: "Under review", tags: ["particles"] },
      { authors: "N. Poddar†", title: "Switching between straight and helical swimming controls: gyrotactic drift and dispersion in vertical shear", venue: "Journal of Fluid Mechanics", status: "Under review", tags: ["swimmers"] },
      { authors: "N. Poddar†, W. Jiang & G. Chen", title: "Transient reactive dispersion in multifrequency oscillatory Couette flow: solution by generalized auxiliary-time extension method", venue: "Journal of Fluid Mechanics", status: "Under review", tags: ["taylor", "methods"] },
      { authors: "Q. Yu, W. Jiang, N. Poddar†, H. Tang & G. Chen", title: "Full transient reactive shear dispersion between independently sorptive channel walls", venue: "Journal of Fluid Mechanics", status: "Under review", tags: ["taylor"] },
      { authors: "N. Poddar† & N. Madden", title: "A dual stochastic–deterministic framework for transient solute transport in oscillatory channel flow with reactive boundaries", venue: "Journal of Fluid Mechanics", status: "Under review", tags: ["taylor", "methods"] },
      { authors: "S. Ahmed, N. Poddar†, J. Rana, K. K. Mondal & N. Madden", title: "Solute dispersion in magnetically influenced multiphase flow through a porous tube: axial transport and microrotational effects", venue: "Royal Society Open Science", status: "Under review", tags: ["stenosis", "taylor"] },
      { authors: "N. Poddar†, D. Das & S. Chakraborty", title: "Yielding-dependent Taylor dispersion in electrokinetic–magnetohydrodynamic Casson microflows", venue: "Journal of Non-Newtonian Fluid Mechanics", status: "Under review", tags: ["stenosis", "taylor"] },
      { authors: "N. Poddar† & S. Dhar", title: "Physics-informed neural networks for two-dimensional wall-reactive solute dispersion in canonical shear flows", venue: "Physics of Fluids", status: "Under review; preprint on arXiv", tags: ["methods", "taylor"] }
    
    */
    underReview: [],
    journals: [
      { year: 2026, authors: "S. Ahmed, N. Poddar†, K. K. Mondal & S. Dhar", title: "Catheter-modulated transient solute dispersion in micropolar annular flow with a retentive and absorptive arterial wall", venue: "Proceedings of the Royal Society A", details: "482, 20261060", doi: "10.1098/rspa.2026.1060", status: "Article in press", tags: ["stenosis"] },
      { year: 2026, authors: "J. Narjinary, S. Dhar, N. Poddar†, K. K. Mondal & N. Madden", title: "Transport of settling particles from a periodic source in turbulent open-channel flow: implications for intermittent particulate discharge", venue: "Journal of Contaminant Hydrology", details: "105195", doi: "10.1016/j.jconhyd.2026.105195", tags: ["settling"] },
      { year: 2025, authors: "S. Hossain, S. Dhar, N. Poddar & S. Barik", title: "Electroosmotic effect on solute dispersion in viscoelastic fluid through a microchannel with reactive boundaries", venue: "Physics of Fluids", details: "37 (5)", doi: "10.1063/5.0266288", tags: ["taylor", "stenosis"] },
      { year: 2025, authors: "S. Dutta, S. Dhar, N. Poddar†, K. K. Mondal & P. Chatterjee", title: "Coupled effects of wind shear and bed absorption on sediment transport in wetland", venue: "Physics of Fluids", details: "37 (4)", doi: "10.1063/5.0260107", tags: ["settling"] },
      { year: 2025, authors: "S. Radha, S. Barik & N. Poddar", title: "Effects of bulk and wall chemical reactions on hydrodynamic dispersion of a solute in a couple stress fluid", venue: "Physical Review Fluids", details: "10 (1), 014502", doi: "10.1103/PhysRevFluids.10.014502", tags: ["taylor", "stenosis"] },
      { year: 2024, authors: "A. Aruna, S. Barik & N. Poddar†", title: "Transport of a solute in primary and secondary flows through a rotating channel with an absorbing wall", venue: "Physics of Fluids", details: "36 (12)", doi: "10.1063/5.0243098", tags: ["taylor"] },
      { year: 2024, authors: "S. Dhar, N. Poddar & K. K. Mondal", title: "Vertical concentration distribution of fine settling particles in a pulsatile laminar open channel flow", venue: "European Journal of Mechanics – B/Fluids", details: "109, 309–323", doi: "10.1016/j.euromechflu.2024.10.015", tags: ["settling"] },
      { year: 2024, authors: "D. Das, N. Poddar† & R. R. Kairi", title: "Modulating solute transport in MHD pulsatile electroosmotic micro-channel flow: role of symmetric and asymmetric wall zeta potentials", venue: "Physics of Fluids", details: "36 (9)", doi: "10.1063/5.0223624", tags: ["taylor"] },
      { year: 2024, authors: "N. Poddar† & P. Wang", title: "Transport of reactive contaminant in a wetland flow with the effects of reversible and irreversible reactions on the bed surface", venue: "International Communications in Heat and Mass Transfer", details: "157, 107709", doi: "10.1016/j.icheatmasstransfer.2024.107709", tags: ["settling", "taylor"] },
      { year: 2024, authors: "G. Saha, N. Poddar†, K. K. Mondal & P. Wang", title: "Evolution of concentration distribution and removal of a solute in MHD channel flow: effects of buoyancy-driven force and induced magnetic field", venue: "Proceedings of the Royal Society A", details: "480 (2300), 20240091", doi: "10.1098/rspa.2024.0091", tags: ["taylor"] },
      { year: 2024, authors: "N. Poddar†, G. Saha, S. Dhar, B. S. Mazumder & K. K. Mondal", title: "Effect of phase exchange kinetics on Taylor dispersion of chemically reactive solutes in an oscillatory magnetohydrodynamics flow between two parallel plates", venue: "Physics of Fluids", details: "36 (5)", doi: "10.1063/5.0203246", tags: ["taylor"] },
      { year: 2024, authors: "D. Das, S. Dhar, N. Poddar†, R. R. Kairi & K. K. Mondal", title: "Analysis of environmental transport of suspended sediment particles in a tidal wetland flow under the effect of floating vegetation absorption", venue: "Communications in Nonlinear Science and Numerical Simulation", details: "132, 107888", doi: "10.1016/j.cnsns.2024.107888", tags: ["settling"] },
      { year: 2024, authors: "S. Radha, S. Barik & N. Poddar†", title: "Transport of pollutant in a channel flow under the influence of homogeneous and inhomogeneous reactions", venue: "Communications in Nonlinear Science and Numerical Simulation", details: "132, 107892", doi: "10.1016/j.cnsns.2024.107892", tags: ["taylor"] },
      { year: 2024, authors: "D. Das, K. K. Mondal, N. Poddar† & P. Wang", title: "Transient dispersion of a reactive solute in an oscillatory Couette flow through an anisotropic porous medium", venue: "Physics of Fluids", details: "36 (2)", doi: "10.1063/5.0184921", tags: ["taylor"] },
      { year: 2023, authors: "N. Poddar, D. Das, S. Dhar & K. K. Mondal", title: "On scalar transport in an oscillatory Couette–Poiseuille flow under the effects of heterogeneous and bulk chemical reactions: a multi-scale approach", venue: "Physics of Fluids", details: "35 (4)", doi: "10.1063/5.0146281", tags: ["taylor", "methods"] },
      { year: 2023, authors: "G. Saha, N. Poddar†, S. Dhar, B. S. Mazumder & K. K. Mondal", title: "Solute dispersion phenomena in a free and forced convective flow with boundary reactions", venue: "European Journal of Mechanics – B/Fluids", details: "100, 101–123", doi: "10.1016/j.euromechflu.2023.03.005", tags: ["taylor"] },
      { year: 2023, authors: "G. Saha, N. Poddar†, S. Dhar, B. S. Mazumder & K. K. Mondal", title: "Effect of Rayleigh number on transport of solute in a hydromagnetic natural convective flow through a vertical channel with chemical reaction", venue: "International Communications in Heat and Mass Transfer", details: "143, 106733", doi: "10.1016/j.icheatmasstransfer.2023.106733", tags: ["taylor"] },
      { year: 2022, authors: "S. Dhar, D. Das, N. Poddar†, R. R. Kairi & K. K. Mondal", title: "Dispersion of fine settling particles in a tidal wetland flow", venue: "Journal of Hydrology", details: "615, 128701", doi: "10.1016/j.jhydrol.2022.128701", tags: ["settling"] },
      { year: 2022, authors: "S. Dhar, N. Poddar, B. S. Mazumder & K. K. Mondal", title: "Multi-scale analysis for transport of fine settling particles through an ice-covered channel in a laminar flow condition", venue: "International Journal of Sediment Research", details: "37 (6), 794–808", doi: "10.1016/j.ijsrc.2022.06.001", tags: ["settling", "methods"] },
      { year: 2022, authors: "N. Poddar, G. Saha, S. Dhar & K. K. Mondal", title: "On solute dispersion in an oscillatory magneto-hydrodynamics porous medium flow under the effect of heterogeneous and bulk chemical reaction", venue: "Physics of Fluids", details: "34 (9)", doi: "10.1063/5.0101603", tags: ["taylor"] },
      { year: 2021, authors: "D. Das, N. Poddar†, S. Dhar, R. R. Kairi & K. K. Mondal", title: "Multi-scale approach to analyze the dispersion of solute under the influence of homogeneous and inhomogeneous reactions through a channel", venue: "International Communications in Heat and Mass Transfer", details: "129, 105709", doi: "10.1016/j.icheatmasstransfer.2021.105709", tags: ["taylor", "methods"] },
      { year: 2021, authors: "N. Poddar, S. Dhar, B. S. Mazumder, R. R. Kairi & K. K. Mondal", title: "Effects of bulk degradation and boundary absorption on dispersion of contaminant in wetland flow", venue: "International Journal of Heat and Mass Transfer", details: "179, 121669", doi: "10.1016/j.ijheatmasstransfer.2021.121669", tags: ["settling", "taylor"] },
      { year: 2021, authors: "N. Poddar, S. Das, S. Dhar & K. K. Mondal", title: "Semi-analytical study on environmental dispersion of settling particles in a width-independent wetland flow", venue: "Environmental Fluid Mechanics", details: "21 (5), 1069–1090", doi: "10.1007/s10652-021-09809-2", tags: ["settling"] },
      { year: 2021, authors: "S. Dhar, N. Poddar, K. K. Mondal & B. S. Mazumder", title: "On dispersion of solute in a hydromagnetic flow between two parallel plates with boundary absorption", venue: "Physics of Fluids", details: "33 (8)", doi: "10.1063/5.0060404", tags: ["taylor"] },
      { year: 2021, authors: "N. Poddar, S. Dhar, B. S. Mazumder & K. K. Mondal", title: "An exact analysis of scalar transport in hydromagnetic flow between two parallel plates: a multi-scale approach", venue: "Proceedings of the Royal Society A", details: "477 (2248), 20200830", doi: "10.1098/rspa.2020.0830", tags: ["taylor", "methods"] },
      { year: 2021, authors: "S. Dhar, N. Poddar†, R. R. Kairi, K. K. Mondal & B. S. Mazumder", title: "Numerical study on dispersion of fine settling particles in a depth dominated wetland flow", venue: "Communications in Nonlinear Science and Numerical Simulation", details: "96, 105707", doi: "10.1016/j.cnsns.2021.105707", tags: ["settling", "methods"] },
      { year: 2021, authors: "N. Poddar, K. K. Mondal & N. Madden", title: "Layer-adapted meshes for solute dispersion in a steady flow through an annulus with wall absorption: application to a catheterized artery", venue: "Korea–Australia Rheology Journal", details: "33 (1), 11–24", doi: "10.1007/s13367-021-0002-4", tags: ["stenosis", "methods"] }
    ],
    proceedings: [
      { year: 2024, authors: "G. Saha, N. Poddar†, K. K. Mondal & N. Madden", title: "Hydrodynamic dispersion of volatile contaminant in an open channel flow using a fitted operator approach", venue: "Springer Proceedings in Physics", details: "pp. 674–687", doi: "10.1007/978-3-031-69134-8_47", tags: ["settling", "methods"] },
      { year: 2024, authors: "S. Ahmed, N. Poddar†, J. Rana & K. K. Mondal", title: "Mixing of a solute in a micropolar blood flow model through a capillary tube with an absorptive wall", venue: "Springer Proceedings in Physics", details: "pp. 436–451", doi: "10.1007/978-3-031-69134-8_31", tags: ["stenosis"] },
      { year: 2024, authors: "N. M. Chadha, N. Poddar, N. Madden & K. K. Mondal", title: "Numerical modelling of dispersion of suspended particles in a turbulent open channel flow: a fitted operator approach", venue: "Nova Science Publishers", details: "", doi: "10.52305/vttp1252", tags: ["settling", "methods"] },
      { year: 2022, authors: "G. Saha, N. Poddar, S. Dhar & K. K. Mondal", title: "Analysis of solute dispersion through an open channel under the influence of suction or injection", venue: "Springer Proceedings in Complexity", details: "pp. 493–508", doi: "10.1007/978-3-030-99792-2_40", tags: ["taylor"] },
      { year: 2022, authors: "D. Das, S. Dhar, N. Poddar, R. R. Kairi & K. K. Mondal", title: "Effects of slip velocity and bed absorption on transport coefficient in a wetland flow", venue: "Springer Proceedings in Complexity", details: "pp. 443–455", doi: "10.1007/978-3-030-99792-2_37", tags: ["settling"] },
      { year: 2022, authors: "S. Dhar, N. Poddar & K. K. Mondal", title: "An analytical approach to study the environmental transport of fine settling particles in a wetland flow", venue: "Springer Proceedings in Complexity", details: "pp. 339–349", doi: "10.1007/978-3-030-99792-2_29", tags: ["settling"] },
      { year: 2022, authors: "N. Poddar, S. Dhar & K. K. Mondal", title: "Effect of reversible reaction on concentration distribution of solute in a Couette flow", venue: "Springer Proceedings in Complexity", details: "pp. 393–406", doi: "10.1007/978-3-030-99792-2_33", tags: ["taylor"] }
    ]
  },

  /* ---------------------------------------------------------------- */
  /* Group. Leave photo "" to show initials. Fill in names, topics,   */
  /* years and photos as students join; add more entries freely.      */
  group: {
    phd: [
      { name: "Ankita Biswas", role: "Ph.D. scholar under my supervision", topic: "", since: "", photo: "assets/img/people/ankita-biswas.jpg", link: "" },
      { name: "James Dinakaran Narjinary", role: "Ph.D. scholar under my co-supervision", topic: "", since: "", photo: "assets/img/people/james-narjinary.jpg" }
    ],
    ug: [
      { project: "Can Mathematics Predict How a Drug Spreads Through the Body? Modeling Transport and Targeted Uptake", topic: "", students: [{ name: "Sanjana Krishnan A", photo: "assets/img/people/sanjana-krishnan.jpg" }, { name: "Akshithaa V", photo: "assets/img/people/akshithaa-v.jpg" }] },
      { project: "Life in Motion: Exploring the Dynamics of Cells and Microswimmers in Flows", topic: "", students: [{ name: "Pranjal Biswas", photo: "assets/img/people/pranjal-biswas.jpg" }, { name: "K. P. Madhu Bala", photo: "assets/img/people/madhu-bala.jpg" }] }
    ],
    alumni: [],
    collaborators: [
      { name: "Prof. Timothy J. Pedley FRS", inst: "DAMTP, University of Cambridge, UK" },
      { name: "Prof. Ian Griffiths", inst: "Mathematical Institute, University of Oxford, UK" },
      { name: "Dr. Thomas Salez", inst: "CNRS, Laboratoire Ondes et Matière d'Aquitaine, University of Bordeaux, France" },
      { name: "Prof. Guoqian Chen", inst: "Peking University, China" },
      { name: "Dr. Weiquan Jiang", inst: "Macau University of Science and Technology, China" },
      { name: "Dr. Niall Madden", inst: "University of Galway, Ireland" },
      { name: "Dr. Roiy Sayag", inst: "Ben-Gurion University of the Negev, Israel" },
      { name: "Prof. Suman Chakraborty", inst: "IIT Kharagpur, India" },
      { name: "Prof. Bijoy Singha Mazumder", inst: "Indian Statistical Institute, Kolkata, India" },
      { name: "Prof. Kajal Kumar Mondal", inst: "Cooch Behar Panchanan Barma University, India" },
      { name: "Prof. Ping Wang", inst: "Beijing Forestry University, China" },
      { name: "Dr. Jyotirmoy Rana", inst: "IIT Hyderabad, India" }
    ]
  },

  /* ---------------------------------------------------------------- */
  /* Gallery: one album per place. Put photos in assets/img/gallery/   */
  /* (a sub-folder per place is tidy, e.g. gallery/oxford/) and list    */
  /* them under that place's photos. A place with photos gets its own   */
  /* photo wall; places without photos show as small cards. Albums with */
  /* photos appear first, in the order written here.                    */
  gallery: [
    {
      place: "Hyderabad, India", when: "July 2026",
      text: "RAAM 2026, the 4th International Conference on Recent Advances in Applied Mathematics at IIT Hyderabad, where I was glad to give an invited talk and to organise a minisymposium on reactive transport in complex flows",
      photos: [
        { src: "assets/img/gallery/hyderabad/hyderabad-01-raam-banner.jpg", caption: "At RAAM 2026, the 4th International Conference on Recent Advances in Applied Mathematics" },
        { src: "assets/img/gallery/hyderabad/hyderabad-02-talk.jpg", caption: "Presenting my invited talk at RAAM 2026" },
        { src: "assets/img/gallery/hyderabad/hyderabad-03-opening.jpg", caption: "The opening session of RAAM 2026" },
        { src: "assets/img/gallery/hyderabad/hyderabad-04-colleague.jpg", caption: "With a colleague at RAAM 2026" },
        { src: "assets/img/gallery/hyderabad/hyderabad-05-group.jpg", caption: "With fellow mathematicians at RAAM 2026" },
        { src: "assets/img/gallery/hyderabad/hyderabad-06-group-selfie.jpg", caption: "With friends and colleagues at RAAM 2026" },
        { src: "assets/img/gallery/hyderabad/hyderabad-07-iith-night.jpg", caption: "An evening at the I \u2665 IITH sign on the IIT Hyderabad campus" }
      ]
    },
    {
      place: "Cambridge, UK", when: "2025",
      text: "A research visit to DAMTP, University of Cambridge, made memorable by the kindness of everyone I met",
      photos: [
        { src: "assets/img/gallery/cambridge/cambridge-01-station.jpg", caption: "Professor Timothy J. Pedley FRS very kindly came to receive me at Cambridge railway station" },
        { src: "assets/img/gallery/cambridge/cambridge-02-pedley-office.jpg", caption: "Honoured to spend time with Professor Timothy J. Pedley FRS at DAMTP", home: true },
        { src: "assets/img/gallery/cambridge/cambridge-03-goldstein.jpg", caption: "Grateful for an inspiring conversation with Professor Raymond E. Goldstein FRS", link: "https://en.wikipedia.org/wiki/Raymond_E._Goldstein" },
        { src: "assets/img/gallery/cambridge/cambridge-04-worster.jpg", caption: "Thankful to Professor M. G. Worster for his time and generous advice" },
        { src: "assets/img/gallery/cambridge/cambridge-05-kriaa.jpg", caption: "With Dr. Quentin Kriaa at DAMTP" },
        { src: "assets/img/gallery/cambridge/cambridge-06-dinner-1.jpg", caption: "A memorable dinner with Professor Pedley and his family, with heartfelt thanks for their warmth" },
        { src: "assets/img/gallery/cambridge/cambridge-07-dinner-2.jpg", caption: "Dinner with Professor Pedley and his family" },
        { src: "assets/img/gallery/cambridge/cambridge-08-evening-walk.jpg", caption: "An evening walk with Professor Pedley and his family after dinner" },
        { src: "assets/img/gallery/cambridge/cambridge-09-kings.jpg", caption: "King's College, Cambridge", home: true },
        { src: "assets/img/gallery/cambridge/cambridge-10-cms.jpg", caption: "The Centre for Mathematical Sciences, University of Cambridge" },
        { src: "assets/img/gallery/cambridge/cambridge-11-cms-entrance.jpg", caption: "At the entrance of the Centre for Mathematical Sciences" },
        { src: "assets/img/gallery/cambridge/cambridge-12-newton-institute.jpg", caption: "At the Isaac Newton Institute for Mathematical Sciences" },
        { src: "assets/img/gallery/cambridge/cambridge-13-corfield.jpg", caption: "At the Corfield Institute for Applied Mathematics" }
      ]
    },
    {
      place: "Oxford, UK", when: "2025",
      text: "A research visit to the Mathematical Institute, University of Oxford, made special by the warm hospitality of Professor Ian M. Griffiths",
      photos: [
        { src: "assets/img/gallery/oxford/oxford-01-office.jpg", caption: "Grateful for the time Professor Ian M. Griffiths so generously gave me in his office" },
        { src: "assets/img/gallery/oxford/oxford-02-entrance.jpg", caption: "With Professor Ian M. Griffiths at the Mathematical Institute, University of Oxford", home: true },
        { src: "assets/img/gallery/oxford/oxford-03-penrose-paving.jpg", caption: "With Professor Ian M. Griffiths on the Penrose paving outside the Andrew Wiles Building" },
        { src: "assets/img/gallery/oxford/oxford-04-common-room.jpg", caption: "Coffee and conversation with Professor Ian M. Griffiths in the common room" },
        { src: "assets/img/gallery/oxford/oxford-05-lunch.jpg", caption: "Lunch with Professor Ian M. Griffiths and friends at the Mathematical Institute" },
        { src: "assets/img/gallery/oxford/oxford-06-lunch-group.jpg", caption: "Thankful to everyone for a warm and friendly lunch together" },
        { src: "assets/img/gallery/oxford/oxford-07-farewell.jpg", caption: "Professor Ian M. Griffiths very kindly came to see me off when I left Oxford" },
        { src: "assets/img/gallery/oxford/oxford-08-andrew-wiles.jpg", caption: "At the Andrew Wiles Building, home of the Mathematical Institute" },
        { src: "assets/img/gallery/oxford/oxford-09-sign.jpg", caption: "The Andrew Wiles Building, Mathematical Institute, University of Oxford" },
        { src: "assets/img/gallery/oxford/oxford-10-roq.jpg", caption: "The Mathematical Institute in the Radcliffe Observatory Quarter" },
        { src: "assets/img/gallery/oxford/oxford-11-radcliffe-camera.jpg", caption: "At the Radcliffe Camera in the heart of Oxford", home: true }
      ]
    },
    {
      place: "London, UK", when: "2025",
      text: "A research visit to the Department of Mathematics, University College London, with the kind hospitality of Professor Philip Pearce and Dr. Benjamin J. Walker",
      photos: [
        { src: "assets/img/gallery/london/london-01-pearce.jpg", caption: "Grateful for the warm welcome of Professor Philip Pearce at the Department of Mathematics, UCL" },
        { src: "assets/img/gallery/london/london-02-walker.jpg", caption: "With Dr. Benjamin J. Walker at the Department of Mathematics, UCL" },
        { src: "assets/img/gallery/london/london-03-portico.jpg", caption: "In front of the UCL Portico and the Wilkins Building" },
        { src: "assets/img/gallery/london/london-04-ucl-sign.jpg", caption: "At UCL, London's Global University" },
        { src: "assets/img/gallery/london/london-05-ucl-sign-wide.jpg", caption: "A sunny day at University College London" },
        { src: "assets/img/gallery/london/london-06-ucl-sign-side.jpg", caption: "Grateful for the chance to visit University College London" },
        { src: "assets/img/gallery/london/london-07-red-brick.jpg", caption: "Among the red-brick buildings of University College London" },
        { src: "assets/img/gallery/london/london-08-student-centre.jpg", caption: "The UCL Student Centre on Gordon Square" },
        { src: "assets/img/gallery/london/london-09-euston-road.jpg", caption: "Near University College Hospital on Euston Road" }
      ]
    },
    {
      place: "Galway, Ireland", when: "2024–2025",
      text: "Two years as a Government of Ireland Postdoctoral Fellow at the University of Galway",
      photos: [
        { src: "assets/img/gallery/galway/galway-01-quadrangle.jpg", caption: "At the Quadrangle, University of Galway", home: true },
        { src: "assets/img/gallery/galway/galway-02-long-walk.jpg", caption: "The Long Walk on the River Corrib" },
        { src: "assets/img/gallery/galway/galway-03-cathedral.jpg", caption: "Galway Cathedral at sunset over the River Corrib" },
        { src: "assets/img/gallery/galway/galway-04-colleagues.jpg", caption: "With colleagues at the University of Galway" },
        { src: "assets/img/gallery/galway/galway-05-campus.jpg", caption: "With my mentor, Dr. Niall Madden, on campus" },
        { src: "assets/img/gallery/galway/galway-06-quadrangle-autumn.jpg", caption: "The Quadrangle in autumn" },
        { src: "assets/img/gallery/galway/galway-07-corrib.jpg", caption: "The Corrib Princess on the River Corrib" },
        { src: "assets/img/gallery/galway/galway-08-snow.jpg", caption: "A snowy morning in Galway" },
        { src: "assets/img/gallery/galway/galway-09-winter-street.jpg", caption: "Winter in the neighbourhood" },
        { src: "assets/img/gallery/galway/galway-10-coach.jpg", caption: "Dr. Niall Madden, my mentor, came to meet me when I first arrived in Galway" }
      ]
    },
    {
      /* General album for photos that do not belong to one place:
         conferences, seminars, group meetings, awards and other moments.
         Upload photos to assets/img/gallery/moments/ and list them below.
         Each photo can carry its own place and date, for example:
         { src: "assets/img/gallery/moments/raam-2026.jpg", caption: "Speaking at a workshop", where: "Chennai", date: "March 2027" },
         This album stays hidden until it has at least one photo. */
      place: "Academic and research moments", when: "", general: true,
      text: "Conferences, seminars, group meetings and other moments from academic life",
      photos: []
    },
    { place: "Chennai, India", when: "2025–present", text: "SRM Institute of Science and Technology", photos: [] },
    { place: "Houston, USA", when: "2025", text: "Houston, Texas", photos: [] },
    { place: "Dublin, Ireland", when: "2025", text: "University College Dublin", photos: [] },
    { place: "York, UK", when: "2025", text: "University of York", photos: [] },
    { place: "Manchester, UK", when: "2025", text: "University of Manchester", photos: [] },
    { place: "Gwalior, India", when: "2025", text: "ABV-Indian Institute of Information Technology and Management", photos: [] },
    { place: "Israel", when: "2023–2024", text: "Ben-Gurion University of the Negev", photos: [] },
    { place: "Coventry, UK", when: "2022", text: "University of Warwick", photos: [] },
    { place: "Cooch Behar, India", when: "2015–2023", text: "Cooch Behar Panchanan Barma University", photos: [] }
  ],

  /* ---------------------------------------------------------------- */
  /* Videos of talks or simulations. Two kinds of entry:              */
  /*   { title: "...", youtube: "VIDEO_ID", date: "...", text: "..." } */
  /*   { title: "...", file: "assets/videos/my-film.mp4", poster: "assets/img/gallery/still.jpg", date: "...", text: "..." } */
  /* The Videos tab also shows the built-in animations of the physics.*/
  videos: [],

  /* ---------------------------------------------------------------- */
  talks: {
    invited: [
      { date: "Jul 2026", event: "Invited talk, 4th International Conference on Recent Advances in Applied Mathematics (RAAM 2026)", where: "IIT Hyderabad, India", title: "From constant to dynamic boundary absorption: understanding reactive solute transport in oscillatory flows" },
      { date: "Jun 2025", event: "Invited seminar, Mathematical Biology Seminar Series", where: "Department of Mathematics, University of York, UK", title: "A generalised dual modeling framework for reactive solute transport in oscillatory flow: towards applications in biological and environmental systems" },
      { date: "Jun 2025", event: "Invited seminar, Physical and Applied Mathematics Seminar Series", where: "Department of Mathematics, University of Manchester, UK", title: "A dual framework for solute transport in oscillatory flow with uniform and dynamic boundary absorption" },
      { date: "May 2025", event: "Invited seminar", where: "Mathematical Institute, University of Oxford, UK", title: "Modeling reactive solute transport in oscillatory flow with dynamic boundary absorption: a dual deterministic–stochastic approach" },
      { date: "May 2025", event: "Distinguished Speaker, Workshop on Physics-Driven Machine Learning for Fluid Dynamics (PDMF-WP 2025)", where: "ABV-IIITM Gwalior, India", title: "Reactive solute transport in oscillatory flow: bridging CFD with dual modeling approaches" },
      { date: "Sep 2024", event: "Invited talk, Special Lecture Session", where: "Department of Mathematics, Cooch Behar Panchanan Barma University, India", title: "From equations to innovation: exploring solute transport in fluid flows via differential equations" }
    ],
    conferences: [
      { date: "Nov 2025", event: "APS Division of Fluid Dynamics Annual Meeting", where: "Houston, Texas, USA", title: "How do reactive boundaries affect the transport of gyrotactic microorganisms in oscillatory channel flow? Insights from dual Lagrangian–Eulerian modelling" },
      { date: "Aug 2025", event: "2nd European Fluid Dynamics Conference (EFDC2)", where: "University College Dublin, Ireland", title: "How does boundary absorption depend on time and space? Unraveling its role in reactive solute transport" },
      { date: "Apr 2025", event: "21st Workshop on Numerical Methods for Problems with Layer Phenomena", where: "University of Galway, Ireland", title: "Interplay of dynamic boundary absorption and layer-like phenomena in reactive solute transport: a dual numerical approach" }
    ],
    visits: [
      { date: "Jun 2025", where: "Department of Mathematics, University of York, UK", what: "Invited seminar and collaborative research discussions" },
      { date: "Jun 2025", where: "Department of Mathematics, University of Manchester, UK", what: "Invited seminar and collaborative research discussions" },
      { date: "May 2025", where: "Department of Mathematics, University College London, UK", what: "Collaborative research discussions and ongoing project work" },
      { date: "May 2025", where: "Mathematical Institute, University of Oxford, UK", what: "Invited seminar and collaborative research discussions" },
      { date: "May 2025", where: "DAMTP, University of Cambridge, UK", what: "Research discussions, collaboration and the DAMTP Fluid Mechanics Seminar" }
    ],
    organised: [
      { date: "Jul 2026", what: "Organiser and session chair, minisymposium “Reactive Transport in Complex Flows: Theoretical and Computational Perspectives”", where: "RAAM 2026, IIT Hyderabad, India" },
      { date: "Apr 2025", what: "Organiser and session chair, 21st Workshop on Numerical Methods for Problems with Layer Phenomena", where: "University of Galway, Ireland" }
    ]
  },

  /* ---------------------------------------------------------------- */
  teaching: [
    { when: "2026–27, odd semester", course: "Biostatistics for Biotechnologists (21MAB303T)", level: "B.Tech., SRM Institute of Science and Technology" },
    { when: "2025–26, even semester", course: "Probability and Stochastic Processes (21MAB203T)", level: "B.Tech., SRM Institute of Science and Technology" }
  ],

  /* ---------------------------------------------------------------- */
  service: {
    editorial: [
      { role: "Editor", journal: "The European Physical Journal Plus", publisher: "Springer Nature", url: "https://epjplus.epj.org/epjplus-editorial-board" },
      { role: "Associate Editor", journal: "Journal of Vibration Testing and System Dynamics", publisher: "L&H Scientific Publishing", url: "https://lhscientificpublishing.com/index.php/jvtsd/about/editorialMasthead" }
    ],
    reviewer: [
      ["Journal of Fluid Mechanics", "Cambridge University Press"],
      ["Physics of Fluids", "AIP Publishing"],
      ["European Journal of Mechanics – B/Fluids", "Elsevier"],
      ["Zeitschrift für angewandte Mathematik und Physik (ZAMP)", "Springer"],
      ["Journal of Applied Physics", "AIP Publishing"],
      ["Physica D: Nonlinear Phenomena", "Elsevier"],
      ["Journal of Hydrology", "Elsevier"],
      ["Journal of Environmental Chemical Engineering", "Elsevier"],
      ["Scientific Reports", "Nature Portfolio"],
      ["The European Physical Journal Plus", "Springer"],
      ["Journal of Engineering Mathematics", "Springer"],
      ["Transport Phenomena", "De Gruyter Brill"],
      ["Computer Methods in Biomechanics and Biomedical Engineering", "Taylor & Francis"],
      ["Discover Applied Sciences", "Springer"],
      ["Chinese Journal of Physics", "Elsevier"]
    ],
    memberships: [
      ["Life Member", "Indian Society of Theoretical and Applied Mechanics (ISTAM)"],
      ["Member", "American Physical Society (APS)"],
      ["Member", "European Mechanics Society (EUROMECH)"]
    ]
  },

  /* ---------------------------------------------------------------- */
  appointments: [
    { when: "Dec 2025 – present", what: "Research Assistant Professor", where: "Department of Mathematics, SRM Institute of Science and Technology, Chennai, India" },
    { when: "Current", what: "Visiting Faculty", where: "School of Mechanics and Engineering Science, Peking University, Beijing, China" },
    { when: "Current", what: "Visiting Faculty", where: "National Observation and Research Station of Coastal Ecological Environments in Macao, Macao Environmental Research Institute, Faculty of Innovation Engineering, Macau University of Science and Technology, Macao SAR, China" },
    { when: "Current", what: "Invited Visiting Professor", where: "Centre National de la Recherche Scientifique (CNRS), France" },
    { when: "Oct 2024 – Dec 2025", what: "Government of Ireland Postdoctoral Researcher", where: "School of Mathematical and Statistical Sciences, University of Galway, Ireland" },
    { when: "Jan 2023 – Sep 2024", what: "Postdoctoral Fellow", where: "Department of Environmental Physics, Ben-Gurion University of the Negev, Israel" },
    { when: "Nov 2022 – Jan 2023", what: "Research Associate", where: "Department of Hydraulic Engineering, Tsinghua University, Beijing, China" },
    { when: "Jun 2022 – Sep 2022", what: "Academic Visitor", where: "Department of Civil Engineering, University of Warwick, UK" }
  ],
  education: [
    { when: "2018 – 2023", what: "Ph.D. in Mathematics", where: "Cooch Behar Panchanan Barma University, West Bengal, India", note: "Thesis: On some dispersion phenomena of solute through different flow geometry" },
    { when: "2017", what: "M.Sc. in Mathematics", where: "Cooch Behar Panchanan Barma University, West Bengal, India", note: "First Class First and University Gold Medallist, CGPA 9.31" }
  ],
  awards: [
    { when: "2024–25", what: "Government of Ireland Postdoctoral Fellowship", who: "Irish Research Council (now Research Ireland)" },
    { when: "2023–24", what: "Postdoctoral Fellowship", who: "Ben-Gurion University of the Negev, Israel" },
    { when: "2022–23", what: "Research Associateship", who: "Tsinghua University, China" },
    { when: "2018–23", what: "Junior and Senior Research Fellowships", who: "University Grants Commission, Government of India" },
    { when: "2020", what: "Best Paper Presentation Award", who: "International Conference" },
    { when: "2019", what: "Outstanding Paper Award", who: "Department of Science and Technology, West Bengal" },
    { when: "2017", what: "University Gold Medal, First Class First in M.Sc. Mathematics", who: "Cooch Behar Panchanan Barma University" },
    { when: "2017", what: "CSIR–UGC NET Junior Research Fellowship", who: "Government of India" }
  ],

  /* The academic journey strip on the home page (oldest first) */
  journey: [
    { year: "2017", place: "Cooch Behar", what: "M.Sc., Gold Medal" },
    { year: "2018–23", place: "Cooch Behar", what: "Ph.D. in Mathematics" },
    { year: "2022", place: "Warwick", what: "Academic Visitor" },
    { year: "2022–23", place: "Tsinghua", what: "Research Associate" },
    { year: "2023–24", place: "Ben-Gurion", what: "Postdoctoral Fellow" },
    { year: "2024–25", place: "Galway", what: "Government of Ireland Fellow" },
    { year: "2025–", place: "SRMIST, Chennai", what: "Research Assistant Professor" }
  ]
};

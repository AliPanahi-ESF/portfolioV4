// projects-data.js — Ali Panahi Portfolio
// To add a new project, append one object to the PROJECTS array.
// The portfolio automatically renders it everywhere — cards, filters, drawer.

const PROJECTS = [
  {
    id: 'forsee',
    category: ['ux-ui'],
    categoryLabel: 'Healthcare UX &middot; Clinical Dashboard',
    title: 'FORSEE: a Nurse Dashboard for Contactless Patient Monitoring',
    hook: 'A camera measures heart rate and breathing without wires. I built the measuring software first, and now I&rsquo;m designing the screen nurses use between rounds.',
    role: 'UX/UI Designer &amp; Developer (Graduation Project)',
    period: 'Feb 2026 &ndash; Present',
    client: 'Catharina Ziekenhuis &middot; Eindhoven',
    isConfidential: false,
    tools: ['UX Research', 'Interaction Design', 'UI Design', 'Front-End'],
    cardImage: 'assets/images/opt/forsee-card-scene.webp',
    heroImage: 'assets/images/opt/forsee-hero.webp',
    stats: [
      { value: '6&ndash;10h', label: 'Unchecked Gap Between Rounds', direction: 'neutral' },
      { value: '72&ndash;99%', label: 'Monitor Alarms That Need No Action', direction: 'neutral' },
    ],
    summary: 'FORSEE is a camera system that measures a patient&rsquo;s heart rate and breathing rate without anything touching them. It&rsquo;s being built for the cardiothoracic surgery ward at Catharina Ziekenhuis, where patients recover after heart surgery. I started on the engineering side, turning a research prototype into a hospital-ready service. Now I design the nurse dashboard: what nurses see, when they see it, and what they do with it.<br><br><strong>This project is still running. This page covers everything up to December 2026, and I&rsquo;ll add the prototype test and results after January.</strong>',
    sections: [
      {
        title: 'The problem: a patient can go 6 to 10 hours without a check',
        content: 'After heart surgery, patients on the ward have their vital signs measured on fixed rounds, three times a day. Between rounds nobody is looking, and at night one nurse can be responsible for up to 15 beds. Wired monitors would close that gap, but they tie patients to the bed and cause a lot of false alarms: studies put 72&ndash;99% of monitor alarms as not needing action.',
        type: 'text',
        highlight: 'The brief wasn&rsquo;t &ldquo;show the camera data&rdquo;. It was &ldquo;help nurses see the right patient at the right moment, without one more beeping device&rdquo;.',
      },
      {
        title: 'My approach: learn the ward, then design with the nurses',
        content: 'I built the case on evidence from the ward, not assumptions:<ul><li><strong>Observed:</strong> 4 hours shadowing 5 nurses on a morning shift.</li><li><strong>Asked:</strong> a PhD researcher, the hospital IT engineer, a nurse practitioner and a care-path designer.</li><li><strong>Mapped:</strong> the care path as a metro map and a service blueprint.</li><li><strong>Co-designed:</strong> two workshops with four nurses each, ranking what they need and building the screen from paper parts.</li></ul>',
        type: 'text',
      },
      {
        title: 'Starting point: the engine behind the screen',
        content: 'The project began as a MATLAB script that worked on a researcher&rsquo;s laptop. In my first semester I rebuilt it as a Python service that runs inside the hospital network, so no patient video leaves the building. On a public benchmark clip it measured heart rate within 3.8 BPM of a finger sensor. That is one clip, so it shows the approach works, not that it is clinically proven. Then I handed it to the hospital&rsquo;s IT engineer to deploy.',
        type: 'text',
        highlight: 'Building the engine first showed me where the numbers can go wrong. That&rsquo;s what the dashboard has to be honest about.',
      },
      {
        title: 'Discovery: stakeholders first, then the ward',
        content: 'From September I talked to the people around the project: the PhD researcher who leads the next phase of FORSEE, the hospital&rsquo;s IT engineer, my coach, and a nurse practitioner on the ward. A company visit in October changed the scope. We dropped continuous heart-rate graphs and moved to a glanceable overview that supports the spot checks nurses already do. I then read earlier Dutch nursing research, interviewed a care-path designer, and in November shadowed five nurses for a morning shift.',
        type: 'image',
        image: { src: 'assets/images/opt/forsee-metro.webp', caption: 'The nurse&rsquo;s day today as a metro map, drawn from the shadowing and interviews' },
        highlight: 'The ward already has a spot-check monitor that sends all vital signs into the patient record. FORSEE shouldn&rsquo;t replace the rounds. It should cover the hours between them.',
      },
      {
        title: 'Architecture: where FORSEE fits next to the tools nurses already use',
        content: 'Before any screens, I mapped the care path and the nurses&rsquo; tools in a service blueprint. It shows what nurses do at each point of the day, what they see, and what happens behind the scenes. The camera data sits beside the spot-check monitor and the patient record, and it only reads from them.',
        type: 'image',
        image: { src: 'assets/images/opt/forsee-blueprint.webp', caption: 'Service blueprint: the care path with FORSEE, from the station overview to the medication round' },
        highlight: 'Hospital stakeholders asked for numbers that prove the value for nurses, like fewer tab switches and fewer unnecessary night wake-ups. That shaped what I&rsquo;ll measure in the test.',
      },
      {
        title: 'Co-design workshop 1: ranking a 24-hour shift',
        content: 'Four nurses walked through a full shift on an A2 board, split into four moments: handover, scheduled rounds, the hours between rounds, and the night. For each one they ranked what they need to see, how it should look, and which screen they would look at first. All four agreed on the top choices for the first two moments.',
        type: 'image',
        image: { src: 'assets/images/opt/forsee-workshop-board.webp', caption: 'Workshop 1 board, anonymised: nurses ranked what they need in each part of the shift' },
        highlight: 'One line from a nurse shaped the night view: if you show it, we feel we have to act on it. So at night the screen stays quiet unless a patient is truly unsafe.',
      },
      {
        title: 'Co-design workshop 2: building the screen from paper parts',
        content: 'In the second workshop, four nurses built the bed tile and the overviews themselves from real-size paper parts, then answered scenario questions. Nine out of ten recaps of workshop 1 were right. New things I learned:<ul><li>A ward map only helps when values deviate.</li><li>Show the clock time of a measurement, not &ldquo;4 minutes ago&rdquo;.</li><li>A value that is 30 minutes old counts as too old.</li><li>If a patient is away from the bed, show status only, no numbers.</li><li>A new request: a camera view for delirious patients. That needs a privacy check first.</li></ul>The colour thresholds they suggested are their own guesses, so I&rsquo;ll test them with clinicians before I use them.',
        type: 'text',
        highlight: 'Nurses changed things freely because everything was on paper and nothing looked final.',
      },
      {
        title: 'Design: one app, two modes',
        content: 'I turned the findings into a storyboard of one day on the ward. One web app works in two modes: a ward overview on the nursing-station screen, and a narrow panel next to the patient record on the medication cart. The rules came directly from the workshops:<ul><li><strong>Latest value first.</strong> A big number with the time it was measured, and a trend only when something changes.</li><li><strong>Honest pauses.</strong> When a patient is eating, talking or out of bed, the value turns grey with the reason, instead of showing a wrong number.</li><li><strong>No sound.</strong> Visual cues only. The certified monitors stay the alarm devices.</li></ul>',
        type: 'image',
        image: { src: 'assets/images/opt/forsee-storyboard.webp', caption: 'Storyboard: the ward with FORSEE, from the morning round to the night shift' },
      },
      {
        title: 'Next: build it and test it with nurses (January 2027)',
        content: 'I&rsquo;m building an interactive prototype that reads from the hospital&rsquo;s live data service, and I&rsquo;ll test it with the same nurses who helped design it. The test will check whether the screen is glanceable and whether the pause states are understood. I&rsquo;ll add the results here.',
        type: 'text',
      },
    ],
    outcome: [],
    lessonsLearned: [
      { title: 'Start with the engine, finish with the human', body: 'Building the backend first showed me where the numbers can fail. Now the dashboard can say &ldquo;paused, patient moving&rdquo; instead of showing a wrong value.' },
      { title: 'Less on screen can be safer', body: 'Nurses told me that everything they see becomes something they must act on. Leaving things out was a design decision, not a shortcut.' },
      { title: 'Shadow before you sketch', body: 'Four hours on the ward showed me the gap was between rounds, not during them. That moved the whole scope.' },
      { title: 'Let users build it', body: 'Paper parts at real size gave me better answers than showing finished screens.' },
    ],
    links: {},
  },

  {
    id: 'matcha-society',
    category: ['brand-web'],
    categoryLabel: 'E-Commerce · Brand',
    title: 'The Matcha Society: Shopify Store Redesign',
    hook: 'I redesigned their Shopify store to feel like the café itself. Online sales went up 10% in the first 3 months.',
    role: 'UX/UI Designer &middot; Methodila (Self-Employed)',
    period: 'Feb 2025 &ndash; Present',
    client: 'The Matcha Society &middot; Maastricht',
    isConfidential: false,
    tools: ['UI Design', 'Front-End', 'E-commerce'],
    cardImage: 'assets/images/opt/matcha-matcha-card.webp',
    heroImage: 'assets/images/opt/matcha-matcha-card.webp',
    stats: [
      { value: '+10%', label: 'Online Sales in 3 Months', direction: 'up' },
      { value: '80+', label: 'Hardcoded Colors Removed From the Theme', direction: 'neutral' },
    ],
    summary: 'The Matcha Society&rsquo;s café in Maastricht feels calm and premium. Their web shop felt like a cheap template. Everything the brand stands for (calm, purity, ritual) was missing online.',
    sections: [
      {
        title: 'The problem: a café people love, a web shop that felt like a template',
        content: 'The Matcha Society&rsquo;s café in Maastricht feels calm and premium. Their Shopify store had harsh contrasts, crowded product grids and a checkout that felt rushed. On top of that, the owners couldn&rsquo;t change anything without breaking the layout. Everything the brand stands for (calm, purity, ritual) was missing online.',
        type: 'text',
        highlight: 'The problem wasn&rsquo;t &ldquo;it looks bad&rdquo;. It was that the reason people love the café didn&rsquo;t come through online.',
      },
      {
        title: 'My approach: start from the café, not the template',
        content: 'I treated the café&rsquo;s atmosphere as the brief and built a visual language from it: colour, type and space. Then I rebuilt the store so the owners can keep it up themselves. The result: <strong>online sales went up 10% in the first 3 months</strong>.',
        type: 'text',
      },
      {
        title: 'Design: a Japandi look',
        content: 'I built the visual language around Japandi: deep forest greens, soft creams, an elegant serif and lots of breathing room. I dropped pure white (#FFFFFF) and made custom cream tokens, so every page feels warmer, more like the actual space.',
        type: 'image',
        image: { src: 'assets/images/opt/matcha-matcha-showcase.webp', caption: 'The new Shopify store with the Japandi style on every section' },
        highlight: 'Pure white felt too clinical. Softening every surface is what made the site feel like the café.',
      },
      {
        title: 'Architecture: a store the owners can edit themselves',
        content: 'I built custom drag-and-drop Liquid sections, removed 80+ hardcoded hex colors from the theme and connected everything to Shopify&rsquo;s Theme Editor. Now the owners change colors and fonts themselves, without touching code.',
        type: 'text',
        highlight: 'A nice design that breaks the moment the client edits it is a failure. How the code is built is part of the UX.',
      },
    ],
    outcome: [
      { value: '+10%', label: 'Online Sales in 3 Months' },
      { value: '80+', label: 'Hardcoded Colors Removed, Owners Now Edit Style Themselves' },
    ],
    lessonsLearned: [
      { title: 'The client is a user too', body: 'The people running the store use the site every day. Clean, modular code that lets them work on their own is part of what I deliver.' },
      { title: 'Atmosphere changes what people will pay', body: 'Swapping crowded grids for calm space and gentle motion changed how much people were willing to pay for the product.' },
    ],
    links: {
      live: 'https://www.the-matcha-society.com/',
    },
  },


  {
    id: 'asml',
    category: ['ux-ui', 'design-systems'],
    categoryLabel: 'UX/UI &middot; Design Systems &middot; Industrial Software',
    title: 'ASML: a New User Interface and Design System for Machine Software',
    hook: 'I designed a new interface and built the design system behind it for 5+ internal tools. Teams now ship new screens 30% faster.',
    role: 'UX/UI Engineer (Graduation Internship)',
    period: 'Sep 2024 &ndash; Feb 2025',
    client: 'ASML &middot; Eindhoven / Veldhoven',
    isConfidential: true,
    tools: ['UX Research', 'UI Design', 'Design Systems', 'Front-End'],
    cardImage: 'assets/images/opt/asml-mockup.webp',
    heroImage: 'assets/images/opt/asml-mockup.webp',
    stats: [
      { value: '30%', label: 'Time-to-Market Reduction', direction: 'up' },
      { value: '5+', label: 'Internal Apps Unified', direction: 'up' },
      { value: '15+', label: 'Stakeholder Interviews', direction: 'neutral' },
    ],
    summary: 'ASML builds the machines that make computer chips. The internal software that operators and engineers use to run and troubleshoot those machines had grown separately over the years. I designed a new user interface and a design system so the tools finally work as one product.',
    sections: [
      {
        title: 'The problem: 10+ browser tabs to run one machine',
        content: 'To run and troubleshoot a single machine, people kept 10+ browser tabs open. Each tab was a different tool with its own controls, and critical errors were hidden behind menus that worked differently in every one. Many operators wear thick gloves, so small controls were easy to miss. To understand an error, they kept separate PDF diagrams open next to the screen. Five tools, five UI patterns: it looked like a styling problem, but the real issue was the information architecture.',
        type: 'text',
        highlight: 'I changed the brief from &ldquo;make it consistent&rdquo; to &ldquo;rethink how people see and act on the machine&rsquo;s status&rdquo;.',
      },
      {
        title: 'My approach: people first, then structure, then screens',
        content: 'I didn&rsquo;t start in Figma. Each step came with its own evidence:<ul><li><strong>Research:</strong> interviews from machine operators to engineering leads, sorted into an affinity map.</li><li><strong>Structure:</strong> full workflows for operators, who follow sequences, and engineers, who troubleshoot.</li><li><strong>Interface and system:</strong> three rounds of prototypes tested on site, then a design system and a working React proof of concept.</li></ul>',
        type: 'text',
      },
      {
        title: 'Discovery: 15+ stakeholder interviews',
        content: 'I did 30+ in-depth interviews across departments, from machine operators to engineering leads, and sorted everything into an affinity map. The pattern was clear: operators were carrying all the context in their heads, because none of the tools shared it.',
        type: 'image-pair',
        images: [
          { src: 'assets/images/asml/affinity-map.png', caption: 'Affinity map of operator pain points from the interviews' },
          { src: 'assets/images/asml/persona.png', caption: 'Three personas based on what I heard' },
        ],
        highlight: 'The biggest shift for me was spending more time on what the problem was than on how to solve it. It wasn&rsquo;t visual, it was structural.',
      },
      {
        title: 'Architecture: mapping the new workflows',
        content: 'Before any pixels, I mapped the full workflows of the two main groups: operators, who follow sequences, and engineers, who troubleshoot. Then I designed a modular framework where error details show up right where the error happens.',
        type: 'image',
        image: { src: 'assets/images/asml/user-flow.png', caption: 'The new user journey for operators and engineers' },
        highlight: 'Mapping the flows showed that operators kept separate PDF diagrams open just to understand errors. We put that information inside the UI.',
      },
      {
        title: 'Prototyping: 3 rounds, tested on site',
        content: 'I tested high-fidelity prototypes with operators on site. We checked collapsible panels, keyboard-first navigation, dual-monitor layouts and a 4-level error severity system.',
        type: 'video-pair',
        media: [
          { src: 'assets/videos/ui-demo.webp', caption: 'UI demo: collapsible, resizable panels' },
          { src: 'assets/videos/design-system.webp', caption: 'The component library in Figma' },
        ],
        highlight: 'Testing in the real environment proved that collapsible panels and keyboard navigation weren&rsquo;t nice-to-haves. With gloves on, they were essential.',
      },
      {
        title: 'The design system, built in Figma and Zeroheight',
        content: 'I built a token-based design system from scratch using Atomic Design and documented it in Zeroheight. Engineers can now put together WCAG-compliant screens from the library without waiting for a designer.',
        type: 'image',
        image: { src: 'assets/images/asml/layout-design.png', caption: 'Token structure and layout grid' },
        highlight: 'A design system without rules is just decoration. Documentation that engineers actually use is the real deliverable.',
      },
      {
        title: 'React proof of concept',
        content: 'To make the handoff less risky, I built a working React proof of concept that separated the new UI from the old LabVIEW system using gRPC. It showed the architecture could work and got the developers on board faster.',
        type: 'text',
        highlight: 'The POC answered the biggest engineering objection before the real build started. Building the proof yourself changes the conversation.',
      },
    ],
    outcome: [
      { value: '↓ 40%', label: 'Frontend Inconsistencies' },
      { value: '5+', label: 'Tools Unified Under One System' },
    ],
    lessonsLearned: [
      { title: 'Find the right problem first', body: 'The brief was &ldquo;UI consistency&rdquo;. The real problem was the IA. Figuring that out before designing saved months.' },
      { title: 'Talk to engineers in their language', body: 'In a big company, design decisions get accepted when you explain them in terms of developer speed and technical limits, not looks.' },
      { title: 'A design system is a product', body: 'What counts is documentation engineers actually use. Nice components nobody uses are just design debt.' },
    ],
    links: {},
  },

  {
    id: 'edorado',
    category: ['ux-ui', 'design-systems'],
    categoryLabel: 'UX/UI &middot; Marine HMI &middot; Design Systems',
    title: 'Edorado 8S: an Electric Boat Dashboard',
    hook: 'I redesigned the helm screens of an electric boat and built its design system, so pilots can read it in direct sunlight at speed.',
    role: 'UX/UI Designer (Internship)',
    period: 'Sep 2023 &ndash; Feb 2024',
    client: 'Edorado Electric Boats &middot; Dordrecht',
    isConfidential: false,
    tools: ['UX Research', 'Usability Testing', 'UI Design', 'Design Systems'],
    cardImage: 'assets/images/opt/edorado-card.webp',
    heroImage: 'assets/images/opt/edorado-card.webp',
    stats: [
      { value: '8', label: 'Critical Usability Blockers Resolved', direction: 'down' },
      { value: '↓ 15%', label: 'User Navigation Errors', direction: 'down' },
    ],
    summary: 'The Edorado 8S is a premium electric boat, but its dashboard had real problems: you couldn&rsquo;t read it in direct sunlight, the controls didn&rsquo;t behave consistently, and the touch targets were too small for a moving boat. That&rsquo;s not just annoying, it&rsquo;s a safety issue. I built a design system for it from scratch so every screen follows the same rules.',
    sections: [
      {
        title: 'The problem: a dashboard you can&rsquo;t read when it matters',
        content: 'The Edorado 8S is a premium electric boat, but at speed in direct sunlight pilots couldn&rsquo;t read the dashboard. Controls behaved differently from screen to screen, and the touch targets were too small for a boat that is constantly moving. On the water that is a safety issue: alerts have to be impossible to miss without blocking the navigation.',
        type: 'text',
        highlight: 'Something that works fine on a desk can be dangerous on the water.',
      },
      {
        title: 'My approach: test on the water, fix the worst first',
        content: 'I tested with pilots on site and mapped the whole journey from onboarding to daily use. A heuristic evaluation then gave me a ranked list of <strong>8 critical usability blockers</strong>. I fixed those first and built a design system from scratch so every screen follows the same rules.',
        type: 'text',
      },
      {
        title: 'Discovery: out on the water',
        content: 'Out on the water I watched what pilots actually did, not what they said they did.',
        type: 'text',
        highlight: 'Watching real pilots on a real boat showed things no desk review would: glare angles, motor vibration and how often their attention was split.',
      },
      {
        title: 'Solution: high contrast, touch first',
        content: 'I built the design system, cleaned up the IA and made the critical controls single taps. I added Day and Night modes that switch automatically with the ambient light, and a 4-level alert system that stays visible without covering the main view.',
        type: 'image',
        image: { src: 'assets/images/opt/edorado-hero.webp', caption: 'Final UI, designed to stay readable in direct sunlight' },
        highlight: 'I made touch targets 40% bigger in the high-risk areas. That wasn&rsquo;t a style choice, it was a physical requirement.',
      },
    ],
    outcome: [
      { value: '8', label: 'Usability Blockers Eliminated' },
      { value: '↓ 15%', label: 'Navigation Error Rate' },
      { value: '↑ 30%', label: 'Battery Management Efficiency' },
    ],
    lessonsLearned: [
      { title: 'The environment is part of the brief', body: 'Designing for a boat at 40 knots in direct sunlight taught me to always ask where and how the screen will actually be used.' },
      { title: 'Safety screens can&rsquo;t be vague', body: 'Every decision had to pass one test: can a pilot act on this in under 2 seconds?' },
    ],
    links: {
      demo: 'https://youtu.be/xdAH9EEHEo0',
      figma: 'https://www.figma.com/design/aoytWMO1rO2tnA5SfIpUMG/Edorado-Dashboard-UI?node-id=13-11',
    },
  },

];

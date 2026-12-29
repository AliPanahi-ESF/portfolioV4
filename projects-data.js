// projects-data.js — Ali Panahi Portfolio
// To add a new project, append one object to the PROJECTS array.
// The portfolio automatically renders it everywhere — cards, filters, drawer.
// Pictures in /assets/locked/ need the password: see tools/lock-pictures.mjs
// After every change run: npm run pages   (it rewrites the pages in work/, the sitemap and llms.txt)

const PROJECTS = [
  {
    "id": "asml",
    "seo": {"title": "ASML case study: one interface for 5+ machine tools | Ali Panahi", "description": "How I designed a new user interface and design system for ASML's internal machine software: 15+ interviews, three rounds of testing on site and a React proof of concept."},
    "category": [
      "ux-ui",
      "design-systems"
    ],
    "categoryLabel": "UX/UI &middot; Design Systems &middot; Industrial Software",
    "title": "ASML: a New User Interface and Design System for Machine Software",
    "card": {"name": "ASML", "about": "software for chip machines", "head": "10+ browser tabs to run one machine", "text": "I interviewed operators and engineers, tested on site in three rounds, and designed one interface with a design system behind it.", "proof": [["5+", "internal tools, one design system"], ["React", "proof of concept with gRPC"], ["~30%", "faster time to market (estimate)"]]},
    "hook": "I designed a new user interface and the design system behind it for 5+ internal tools. I estimate that teams can ship new screens about 30% faster.",
    "role": "UX/UI Engineer (Graduation Internship)",
    "period": "Sep 2024 &ndash; Feb 2025",
    "client": "ASML &middot; Eindhoven / Veldhoven",
    "isConfidential": true,
    "tools": [
      "UX Research",
      "UI Design",
      "Design Systems",
      "Front-End"
    ],
    "cardImage": "/assets/locked/asml-mockup",
    "heroImage": "/assets/locked/asml-mockup",
    "stats": [
      {
        "value": "5+",
        "label": "Internal tools in one design system",
        "direction": "up"
      },
      {
        "value": "15+",
        "label": "User and stakeholder interviews",
        "direction": "neutral"
      },
      {
        "value": "~30%",
        "label": "Faster time to market (estimate)",
        "direction": "up"
      }
    ],
    "summary": "ASML builds the machines that make computer chips. Operators and engineers use internal software to run and troubleshoot those machines. Over the years, each tool was developed separately, with its own interface and interaction patterns. I designed a new user interface and a design system that bring the tools together into one consistent user experience.",
    "sections": [
      {
        "title": "The problem: 10+ browser tabs to run one machine",
        "content": "To complete one task, users had 10+ browser tabs open. Each tool had its own controls and navigation, and critical errors were hidden in menus. Many operators wear thick gloves, so small click targets were easy to miss. To understand an error, users had to look it up in separate PDF diagrams. The interviews showed that the main problem was the information architecture, not only the visual inconsistency.",
        "type": "text",
        "highlight": "I reframed the brief from &ldquo;make the UI consistent&rdquo; to &ldquo;help users understand the machine status and act on it&rdquo;."
      },
      {
        "title": "My approach: research, structure, then interface",
        "content": "I worked in three phases:<ul><li><strong>User research:</strong> interviews with machine operators and engineering leads, analysed in an affinity map.</li><li><strong>Information architecture:</strong> user flows for the two main user groups: operators, who follow sequences, and engineers, who troubleshoot.</li><li><strong>UI and design system:</strong> three rounds of prototyping and usability testing on site, then a design system and a React proof of concept.</li></ul>",
        "type": "text"
      },
      {
        "title": "User research: 15+ interviews",
        "content": "I interviewed users and stakeholders from different departments, from machine operators to engineering leads, and grouped the findings in an affinity map. The main pain point: operators had to remember information from one tool to use it in the next, because the tools didn&rsquo;t share any context.",
        "type": "image-pair",
        "images": [
          {
            "src": "/assets/locked/asml-affinity-map",
            "caption": "Affinity map of the operators&rsquo; pain points"
          },
          {
            "src": "/assets/locked/asml-persona",
            "caption": "One of the three personas, based on the interviews"
          }
        ],
        "highlight": "Key insight: the problem was structural. A new visual style alone wouldn&rsquo;t solve it."
      },
      {
        "title": "Information architecture: user flows for two user groups",
        "content": "Before the visual design, I mapped the user flows of operators and engineers. Based on these flows I designed a modular layout that shows error details in context, at the place where the error occurs.",
        "type": "image",
        "image": {
          "src": "/assets/locked/asml-user-flow",
          "caption": "The new user flow for operators and engineers"
        },
        "highlight": "The user flows showed that operators needed separate PDF diagrams to understand errors. I moved that information into the interface."
      },
      {
        "title": "Usability testing: three rounds on site",
        "content": "I tested high-fidelity prototypes with operators in their own work environment, in three iterations. We tested collapsible panels, keyboard navigation, dual-monitor layouts and four severity levels for errors.",
        "type": "text",
        "highlight": "Testing in context showed that collapsible panels and keyboard navigation are essential for users who wear gloves."
      },
      {
        "title": "Design system: components, tokens and guidelines",
        "content": "I built a design system in Figma with design tokens and reusable components, structured with Atomic Design. The guidelines are documented in Zeroheight. Engineers can now build WCAG-compliant screens from the component library without waiting for a designer.",
        "type": "text",
        "highlight": "I delivered the components together with usage guidelines, because engineers need both to keep the interface consistent."
      },
      {
        "title": "React proof of concept",
        "content": "To test the technical feasibility, I built a proof of concept in React. It uses gRPC to separate the new interface from the existing LabVIEW system. It showed developers that the design could be built, and made the design handoff easier.",
        "type": "text",
        "highlight": "The proof of concept answered the engineers&rsquo; biggest concern before development started."
      }
    ],
    "outcome": [
      {
        "value": "5+",
        "label": "Internal tools in one design system"
      }
    ],
    "lessonsLearned": [
      {
        "title": "Define the right problem first",
        "body": "The brief asked for UI consistency, but research showed the problem was the information architecture. That is why I started with the structure, not the visuals."
      },
      {
        "title": "Explain design in terms of impact",
        "body": "Stakeholders accept a design decision faster when I explain what it means for development time and technical constraints, not only how it looks."
      },
      {
        "title": "A design system is a product",
        "body": "Its users are engineers and designers. Without clear documentation, they won&rsquo;t adopt the components."
      }
    ],
    "links": {},
    "showcase": {
      "type": "slides",
      "label": "The new user interface",
      "steps": [
        {
          "src": "/assets/locked/asml-ui-demo",
          "alt": "Demo of the new ASML interface with collapsible panels",
          "title": "One workspace for the whole task",
          "text": "Steps, status and instructions are visible together. Users can collapse and resize panels, and navigate with the keyboard when they wear gloves."
        },
        {
          "src": "/assets/locked/asml-design-system",
          "alt": "The component library in Figma",
          "title": "Reusable components",
          "text": "The component library in Figma covers the interface patterns that all tools share."
        },
        {
          "src": "/assets/locked/asml-layout-design",
          "alt": "The layout every tool follows",
          "title": "A consistent layout",
          "text": "System status at the top, navigation on the left, and the main task in the centre of every tool."
        }
      ]
    }
  },
  {
    "id": "forsee",
    "seo": {"title": "FORSEE case study: a dashboard for nurses | Ali Panahi", "description": "A camera measures heart rate and breathing without wires. I built the backend, and now I'm designing the dashboard with nurses at Catharina Ziekenhuis in Eindhoven."},
    "category": [
      "ux-ui"
    ],
    "categoryLabel": "Healthcare UX &middot; Clinical Dashboard",
    "title": "FORSEE: a Nurse Dashboard for Contactless Patient Monitoring",
    "card": {"name": "FORSEE", "about": "patient monitoring in a hospital", "head": "Patients go 6 to 10 hours without a check", "text": "A camera can measure their heart rate and breathing without wires. I rebuilt the software behind it, and now I&rsquo;m designing the dashboard with the nurses who will use it.", "proof": [["5", "nurses shadowed on the ward"], ["2", "co-design workshops"], ["Python", "service inside the hospital network"]]},
    "hook": "A camera measures heart rate and breathing without wires. I built the backend first, and now I&rsquo;m designing the dashboard nurses use between rounds.",
    "role": "UX/UI Designer &amp; Developer (Graduation Project)",
    "period": "Feb 2026 &ndash; Present",
    "client": "Catharina Ziekenhuis &middot; Eindhoven",
    "isConfidential": false,
    "tools": [
      "UX Research",
      "Interaction Design",
      "UI Design",
      "Front-End"
    ],
    "cardImage": "/assets/images/opt/forsee-card-scene.webp",
    "heroImage": "/assets/images/opt/forsee-hero.webp",
    "stats": [
      {
        "value": "6&ndash;10h",
        "label": "Between two vital-sign checks",
        "direction": "neutral"
      },
      {
        "value": "72&ndash;99%",
        "label": "Non-actionable monitor alarms",
        "direction": "neutral"
      }
    ],
    "summary": "FORSEE is a camera that measures a patient&rsquo;s heart rate and breathing without contact. It&rsquo;s being developed for the heart surgery ward at Catharina Ziekenhuis. I first turned the research prototype into a service the hospital can run. Now I&rsquo;m designing the dashboard for its main users, the nurses: which information they need, when they need it, and what action follows. The project is still running. This page covers the work up to December 2026. Usability testing starts in January.",
    "sections": [
      {
        "title": "The problem: patients go 6 to 10 hours without a check",
        "content": "Nurses on the heart surgery ward measure vital signs three times a day. Between those rounds, changes in a patient&rsquo;s condition can go unnoticed. At night, one nurse can be responsible for up to 15 beds. Wired monitors could fill the gap, but they limit the patient&rsquo;s movement and cause alarm fatigue: studies show that 72&ndash;99% of monitor alarms are non-actionable.",
        "type": "text",
        "highlight": "The design challenge: show nurses which patient needs attention, without adding to alarm fatigue."
      },
      {
        "title": "My approach: user research on the ward, then co-design",
        "content": "I used four methods to understand the users and their context:<ul><li><strong>Shadowing:</strong> 4 hours with 5 nurses during a morning shift.</li><li><strong>Interviews:</strong> a PhD researcher, the hospital&rsquo;s IT engineer, a nurse practitioner and a care-path designer.</li><li><strong>Mapping:</strong> the current workflow as a journey map, and the new one as a service blueprint.</li><li><strong>Co-design:</strong> two workshops with four nurses each. They prioritised their information needs, then built the interface with paper prototypes.</li></ul>",
        "type": "text"
      },
      {
        "title": "Starting point: the backend behind the dashboard",
        "content": "FORSEE started as a MATLAB script on a researcher&rsquo;s laptop. In my first semester I rebuilt it as a Python service that runs inside the hospital network, so patient video never leaves the building. On a public benchmark clip it came within 3.8 BPM of a finger sensor. That is one clip, so it&rsquo;s a proof of concept and not a clinical validation. I then handed the service over to the hospital&rsquo;s IT engineer for deployment.",
        "type": "text",
        "highlight": "Building the backend showed me when the data is unreliable. The interface has to communicate that clearly."
      },
      {
        "title": "User research: stakeholder interviews and shadowing",
        "content": "I started with stakeholder interviews: the PhD researcher who leads the next phase, the hospital&rsquo;s IT engineer, my coach and a nurse practitioner. After a company visit in October we changed the scope. Instead of continuous heart-rate graphs, we chose a glanceable overview that supports the existing spot checks. Then I did desk research on earlier Dutch nursing studies, interviewed a care-path designer, and shadowed five nurses during a morning shift in November.",
        "type": "image",
        "image": {
          "src": "/assets/images/opt/forsee-metro.webp",
          "caption": "Journey map of a nurse&rsquo;s current shift, based on shadowing and interviews"
        },
        "highlight": "Key insight: the ward&rsquo;s spot-check monitor already sends vital signs to the patient record. FORSEE should support the hours between rounds, not replace the rounds."
      },
      {
        "title": "Service blueprint: how FORSEE fits the current workflow",
        "content": "Before designing any screens, I mapped the care path in a service blueprint: the nurses&rsquo; actions, the touchpoints they use, and the systems behind them. FORSEE sits next to the spot-check monitor and the patient record, and only reads data from them.",
        "type": "image",
        "image": {
          "src": "/assets/images/opt/forsee-blueprint.webp",
          "caption": "Service blueprint of the care path with FORSEE, from the station overview to the medication round"
        },
        "highlight": "Hospital stakeholders asked for measurable results. That gave me success metrics such as fewer tab switches and fewer unnecessary wake-ups at night."
      },
      {
        "title": "Workshop 1: prioritising information needs",
        "content": "Four nurses went through a 24-hour shift on an A2 board with four scenarios: handover, scheduled rounds, the hours between rounds, and the night. For each scenario they prioritised which information they need, how it should be presented, and which screen they would check first. For the first two scenarios, all four made the same choices.",
        "type": "image",
        "image": {
          "src": "/assets/images/opt/forsee-workshop-board.webp",
          "caption": "Workshop 1 board, anonymised: information needs prioritised per scenario"
        },
        "highlight": "One nurse said: if you show it, we feel we have to act on it. That&rsquo;s why the night view stays quiet unless a patient is at risk."
      },
      {
        "title": "Workshop 2: paper prototyping with nurses",
        "content": "In the second workshop, four nurses built the bed tile and the overviews from life-size paper components, then went through scenario questions. They confirmed nine out of ten findings from workshop 1. Key insights:<ul><li>A ward map is only useful when values deviate.</li><li>Show the time of a measurement, not &ldquo;4 minutes ago&rdquo;.</li><li>A value older than 30 minutes is outdated.</li><li>If the patient is away from the bed, show only the status, no values.</li><li>New user need: a camera view for delirious patients. That needs a privacy review first.</li></ul>The colour thresholds they suggested are assumptions. I&rsquo;ll validate them with clinicians first.",
        "type": "text",
        "highlight": "The low-fidelity paper prototype made it easy for nurses to give honest feedback and change the design themselves."
      },
      {
        "title": "Design: one web app, two layouts",
        "content": "I translated the insights into a storyboard of one day on the ward. The web app has two layouts: a ward overview for the nursing station, and a compact side panel next to the patient record on the medication cart. Three design principles came from the workshops:<ul><li><strong>Latest value first.</strong> A large value with the time of measurement. A trend only appears when something changes.</li><li><strong>Clear system status.</strong> When a patient is eating, talking or out of bed, the value turns grey and explains why, instead of showing an unreliable number.</li><li><strong>No sound.</strong> Only visual cues. The certified monitors remain the alarm devices.</li></ul>",
        "type": "text"
      },
      {
        "title": "Next step: usability testing with nurses (January 2027)",
        "content": "I&rsquo;m building an interactive prototype that uses the hospital&rsquo;s live data service. I&rsquo;ll run usability tests with the nurses from the co-design workshops and focus on two questions: can they understand a patient&rsquo;s status at a glance, and do they understand the paused states? I&rsquo;ll add the results here.",
        "type": "text"
      }
    ],
    "outcome": [],
    "lessonsLearned": [
      {
        "title": "Understand the data before the interface",
        "body": "Building the backend first showed me when measurements fail. That&rsquo;s why the dashboard has a &ldquo;paused, patient moving&rdquo; state instead of showing a wrong value."
      },
      {
        "title": "Less information can be safer",
        "body": "Nurses feel responsible for everything they see on a screen. So leaving information out was a design decision, to keep the cognitive load low."
      },
      {
        "title": "Observe users in context",
        "body": "Four hours of shadowing showed me that the gap is between the rounds, not during them. That insight changed the project scope."
      },
      {
        "title": "Co-design with low fidelity",
        "body": "Life-size paper components gave me more useful feedback than showing finished screens."
      }
    ],
    "links": {},
    "showcase": {
      "type": "walk",
      "label": "One day on the ward",
      "alt": "Storyboard of one day on the ward with FORSEE, in five scenes",
      "src": "/assets/images/opt/forsee-scenes.webp",
      "w": 2360,
      "h": 734,
      "steps": [
        {
          "title": "Start of the shift",
          "text": "The ward overview shows the nurse which patients have changed since the last round."
        },
        {
          "title": "Talking with a patient",
          "text": "The patient can talk and eat without wires. The measurement pauses and the interface explains why, without an alarm."
        },
        {
          "title": "The scheduled round",
          "text": "The nurse still uses the spot-check monitor for blood pressure and temperature. FORSEE adds the breathing rate."
        },
        {
          "title": "The medication round",
          "text": "On the medication cart, the app becomes a compact side panel next to the patient record. Nurses don&rsquo;t have to switch tabs."
        },
        {
          "title": "Night and morning visit",
          "text": "The patient sleeps undisturbed. In the morning, the nurse and doctor review the trend together. This is a storyboard; usability testing starts in January 2027."
        }
      ]
    }
  },
  {
    "id": "beterzorg",
    "seo": {"title": "BeterZorg: brand and website for a physio clinic | Ali Panahi", "description": "A new logo, brand and website for BeterZorg, a physiotherapy clinic in Eindhoven. The logo comes from one idea: a spine that becomes a person moving."},
    "category": ["brand-web", "ux-ui"],
    "categoryLabel": "Brand &middot; Web",
    "title": "BeterZorg: Brand identity and website for a physiotherapy clinic",
    "card": {"name": "BeterZorg", "about": "brand identity and website", "head": "A personal clinic that looked like any other", "text": "I designed a new logo from one idea: a spine that becomes a person moving. Then I built the rest around it, from the door sign to the website.", "proof": [["10", "print and sign designs"], ["NL + EN", "one brand in two languages"], ["Next.js", "website the clinic can edit"]]},
    "hook": "A new brand identity and website for a physiotherapy clinic in Eindhoven.",
    "role": "Brand and UX/UI Designer &middot; Methodila (Self-Employed)",
    "period": "Aug 2026 &ndash; Present",
    "client": "BeterZorg Fysiotherapie &middot; Eindhoven",
    "isConfidential": false,
    "tools": ["Brand Identity", "UI Design", "Front-End"],
    "cardImage": "/assets/images/beterzorg/street.webp",
    "heroImage": "/assets/images/beterzorg/street.webp",
    "stats": [], "summary": "",
    "film": {"src": "/assets/videos/beterzorg-film.mp4?v=2", "poster": "/assets/images/beterzorg/film-poster.webp", "alt": "Brand film: the spine in the logo becomes a moving person, followed by the colours, figures, print work, clinic and website"},
    "sections": [
      {"title": "Brand", "type": "tiles", "rows": "1.2fr 1fr", "tiles": [
        {"img": "/assets/images/beterzorg/board-logo.webp", "alt": "The logo and the icon: a spine that becomes a person moving", "wide": true, "col": 9},
        {"img": "/assets/images/beterzorg/poster.webp", "alt": "Poster, 50 by 70 cm", "bg": "#D86A46", "sheet": true, "col": 3, "tall": true},
        {"img": "/assets/images/beterzorg/board-colour.webp", "alt": "Colours, typography and pattern", "wide": true, "col": 5, "at": "0% 50%"},
        {"img": "/assets/images/beterzorg/card.webp", "alt": "Business card with the new logo (AI-generated mockup)", "col": 4, "at": "38% 50%"}]},
      {"title": "Clinic", "type": "tiles", "rows": "1fr 1fr", "tiles": [
        {"img": "/assets/images/beterzorg/street.webp", "alt": "The new sign on the front of the clinic (AI-generated mockup)", "wide": true, "col": 8, "tall": true, "at": "62% 50%", "tag": "AI-generated mockups"},
        {"img": "/assets/images/beterzorg/reception.webp", "alt": "Logo on the wall of the reception (AI-generated mockup)", "col": 4, "at": "84% 50%"},
        {"img": "/assets/images/beterzorg/uniform.webp", "alt": "Uniform with the white logo (AI-generated mockup)", "col": 4, "at": "50% 68%"}]},
      {"title": "Website", "type": "morph", "scroll": 2.6, "alt": "The current home page comes apart. Its line \"Herstel begint hier, samen met ons\" loses three words and becomes the headline of my redesign: \"Herstel begint samen.\"", "morph": {
        "old": ["/assets/images/beterzorg/morph-old.webp", 980, 625], "new": ["/assets/images/beterzorg/morph-new.webp", 1442, 394],
        "photos": ["/assets/images/beterzorg/morph-old-photo.webp", "/assets/images/beterzorg/morph-new-photo.webp"],
        "pieces": [["rise", 0.68, 0.2, [0, 878, 1440, 153, 0, 0], 170],
          ["fall", 0.05, 0.24, [40, 801, 324, 213, 326, 0], -9],
          ["fall", 0.09, 0.24, [385, 801, 324, 216, 0, 0], 6],
          ["fall", 0.07, 0.24, [731, 801, 324, 213, 652, 0], -5],
          ["fall", 0.11, 0.24, [1076, 801, 324, 213, 0, 218], 10],
          ["fall", 0.03, 0.24, [356, 265, 785, 137, 0, 433], 3],
          ["fall", 0.09, 0.24, [134, 5, 94, 28, 158, 572], -14],
          ["fall", 0.12, 0.24, [269, 12, 434, 16, 430, 572], 5],
          ["fall", 0.12, 0.24, [400, 79, 41, 12, 0, 613], -12],
          ["fall", 0.13999999999999999, 0.24, [482, 79, 69, 12, 43, 613], 8],
          ["fall", 0.16, 0.24, [592, 79, 91, 12, 114, 613], -6],
          ["fall", 0.18, 0.24, [723, 79, 68, 12, 207, 613], 10],
          ["fall", 0.2, 0.24, [831, 79, 164, 12, 277, 613], -9],
          ["fall", 0.25, 0.22, [691, 672, 40, 19, 388, 572], 18],
          ["fall", 0.27, 0.22, [807, 673, 81, 15, 866, 572], -14],
          ["rise", 0.4, 0.13, [50, 12, 567, 15, 647, 336], 28],
          ["rise", 0.43, 0.13, [799, 13, 592, 14, 79, 379], 28],
          ["turn", 0.27, 0.17, [125, 43, 116, 84, 787, 433], [50, 52, 124, 42, 1272, 261]],
          ["turn", 0.31, 0.17, [1150, 66, 156, 39, 0, 572], [1231, 43, 176, 73, 0, 261]],
          ["rise", 0.42, 0.13, [351, 68, 102, 15, 1216, 336], 28],
          ["rise", 0.44, 0.13, [477, 68, 101, 15, 1320, 336], 28],
          ["rise", 0.45999999999999996, 0.13, [602, 68, 58, 12, 673, 379], 28],
          ["rise", 0.48, 0.13, [684, 68, 77, 15, 0, 379], 28],
          ["rise", 0.5, 0.13, [786, 68, 60, 12, 733, 379], 28],
          ["rise", 0.52, 0.13, [1023, 56, 91, 35, 110, 336], 28],
          ["rise", 0.54, 0.13, [1126, 53, 108, 41, 0, 336], 28],
          ["rise", 0.62, 0.14, [50, 294, 422, 100, 642, 155], 44],
          ["turn", 0.41, 0.24, [553, 672, 132, 20, 254, 572], [51, 400, 313, 48, 413, 261]],
          ["turn", 0.43, 0.24, [737, 676, 63, 12, 443, 613], [372, 410, 163, 28, 203, 336]],
          ["rise", 0.64, 0.13, [48, 253, 277, 18, 368, 336], 28],
          ["rise", 0.68, 0.13, [49, 465, 542, 47, 728, 261], 28],
          ["rise", 0.73, 0.13, [33, 538, 236, 86, 1066, 155], 28],
          ["rise", 0.76, 0.13, [266, 548, 233, 54, 178, 261], 28],
          ["rise", 0.79, 0.13, [48, 634, 640, 104, 0, 155], 28]]}},
      {"title": "Motion", "type": "motion", "motion": {
        "spine": {"alt": "The ten treatments are the ten vertebrae of the logo. They drop into place, and the spine bends towards your mouse.", "rows": [
          ["Manuele therapie (MSc)", 69.5, 93.0, 16.5, 15.3, "M29172 10590 c-62 -50 -112 -96 -112 -103 1 -21 43 -63 85 -84 88 -44 173 -37 219 18 49 57 29 155 -46 226 l-34 33 -112 -90z"],
          ["Algemene fysiotherapie", 73.0, 116.4, 22.4, 16.1, "M29297 10161 c-27 -50 -69 -91 -91 -91 -7 0 -26 -15 -44 -33 -25 -26 -32 -41 -32 -73 0 -68 39 -87 135 -64 27 6 51 6 73 -1 46 -15 134 -3 174 24 44 30 72 87 64 133 -14 73 -98 136 -201 149 l-50 7 -28 -51z"],
          ["Sportfysiotherapie", 83.0, 137.6, 26.4, 20.1, "M29553 9758 c-17 -18 -45 -63 -61 -100 -17 -37 -40 -71 -52 -78 -13 -7 -42 -30 -66 -52 -74 -68 -53 -118 59 -138 30 -6 44 -3 71 15 18 12 63 28 99 34 86 15 143 36 185 67 140 107 64 262 -138 280 -64 6 -66 5 -97 -28z"],
          ["Revalidatie na operatie &amp; trauma", 101.6, 156.5, 26.9, 23.9, "M29888 9373 c-78 -83 -159 -235 -179 -336 -11 -51 -10 -59 6 -77 36 -40 108 -36 177 12 19 13 45 18 100 18 96 1 145 23 189 86 61 90 74 160 38 223 -38 68 -133 111 -244 111 -46 0 -55 -4 -87 -37z"],
          ["GLA:D®-therapie (heup &amp; knie)", 115.7, 176.5, 35.3, 27.2, "M30304 8975 c-64 -42 -79 -63 -104 -146 -26 -87 -47 -111 -124 -147 -74 -35 -100 -66 -90 -108 12 -53 43 -93 80 -103 41 -11 60 -6 129 38 55 35 78 37 149 16 107 -32 207 -6 278 73 49 55 68 102 68 172 0 68 -18 115 -62 166 -48 55 -98 74 -193 73 -74 0 -84 -3 -131 -34z"],
          ["Shockwavetherapie (ESWT)", 125.3, 206.5, 40.4, 26.5, "M30551 8364 c-28 -25 -67 -72 -87 -104 -35 -56 -38 -59 -87 -65 -103 -14 -147 -43 -183 -119 -21 -45 -22 -52 -8 -77 26 -52 64 -63 209 -60 121 1 135 -1 195 -25 38 -16 93 -29 132 -32 59 -4 74 -1 122 22 162 79 189 308 51 435 -53 49 -122 71 -221 71 -71 0 -72 0 -123 -46z"],
          ["Dry needling", 129.8, 240.5, 35.8, 24.0, "M30591 7700 c-50 -43 -95 -61 -174 -71 -120 -15 -168 -60 -147 -139 16 -59 55 -80 150 -80 l74 0 77 -80 76 -80 59 0 c78 0 125 14 176 53 141 107 129 321 -21 399 -47 25 -64 28 -145 28 -86 -1 -93 -2 -125 -30z"],
          ["Kinesiotaping &amp; medical taping", 127.7, 270.1, 28.6, 20.0, "M30258 7102 c-14 -21 -28 -51 -32 -68 -8 -37 16 -63 89 -95 74 -32 101 -54 145 -120 22 -32 50 -64 63 -71 32 -17 95 -11 149 13 41 19 51 30 85 97 47 92 51 147 14 186 -35 37 -87 48 -225 45 -114 -2 -124 -1 -173 24 -70 36 -86 34 -115 -11z"],
          ["Looptherapie bij etalagebenen (PAV)", 121.3, 292.6, 22.7, 18.9, "M30142 6659 c-18 -17 -38 -43 -43 -57 -22 -58 94 -213 197 -263 27 -12 74 -25 105 -27 54 -4 57 -3 87 34 37 45 62 94 62 122 0 28 -45 79 -89 101 -20 11 -81 36 -136 56 -55 20 -110 43 -122 51 -28 18 -22 19 -61 -17z"],
          ["ParkinsonNet &amp; valpreventie", 116.0, 314.9, 10.9, 16.3, "M30035 6158 c-53 -173 -60 -257 -19 -241 19 7 77 56 131 110 96 96 76 189 -44 208 l-42 7 -26 -84z"]]},
        "clips": [
          {"src": "/assets/videos/beterzorg-body.mp4", "img": "/assets/images/beterzorg/clip-body.webp", "name": "body map", "alt": "Pointing at a symptom draws a line to that place on the body", "bg": "#F1E5D9"},
          {"src": "/assets/videos/beterzorg-steps.mp4", "img": "/assets/images/beterzorg/clip-steps.webp?v=2", "name": "symptom check", "alt": "The four steps of the symptom check slide in one after the other, from the painful spot to safe advice", "bg": "#FFF8F0"}]}}
    ],
    "outcome": [], "lessonsLearned": [], "links": {}
  },
  {
    "id": "matcha-society",
    "seo": {"title": "The Matcha Society: Shopify store redesign | Ali Panahi", "description": "I redesigned the Shopify store of The Matcha Society, a café in Maastricht, so it feels like the café, and built it so the owners can change it without touching code."},
    "category": [
      "brand-web"
    ],
    "categoryLabel": "E-Commerce · Brand",
    "title": "The Matcha Society: Shopify Store Redesign",
    "card": {"name": "The Matcha Society", "about": "online store", "head": "A calm caf&eacute; with a crowded online store", "text": "I redesigned the Shopify store so it feels like the caf&eacute;, and built it so the owners can change it without touching code.", "proof": [["80+", "hardcoded colours replaced"], ["Liquid", "custom drag-and-drop sections"], ["~10%", "more online sales (estimate)"]]},
    "hook": "I redesigned their Shopify store to bring the café experience online. I estimate that online sales went up about 10% in the first 3 months.",
    "role": "UX/UI Designer &middot; Methodila (Self-Employed)",
    "period": "Feb 2025 &ndash; Present",
    "client": "The Matcha Society &middot; Maastricht",
    "isConfidential": false,
    "tools": [
      "UI Design",
      "Front-End",
      "E-commerce"
    ],
    "cardImage": "/assets/images/opt/matcha-matcha-card.webp",
    "heroImage": "/assets/images/opt/matcha-matcha-card.webp",
    "stats": [
      {
        "value": "80+",
        "label": "Hardcoded colours replaced by theme settings",
        "direction": "neutral"
      },
      {
        "value": "~10%",
        "label": "More online sales in 3 months (estimate)",
        "direction": "up"
      }
    ],
    "summary": "The Matcha Society is a caf&eacute; in Maastricht with a calm, premium brand experience. Their online store didn&rsquo;t match it: it looked like a standard template. I redesigned the store so customers get the same experience online as in the caf&eacute;.",
    "sections": [
      {
        "title": "The problem: the online store didn&rsquo;t match the brand",
        "content": "Customers know the caf&eacute; as a calm place. The Shopify store gave them a different experience: harsh contrast, crowded product grids and a checkout that felt rushed. The brand values, calm, purity and ritual, were missing. The owners also couldn&rsquo;t update the content without breaking the layout.",
        "type": "text",
        "highlight": "There was a gap between the brand experience in the caf&eacute; and the user experience online."
      },
      {
        "title": "My approach: translate the café into a visual language",
        "content": "I used the caf&eacute;&rsquo;s atmosphere as the starting point and translated it into a visual language: colour, typography and white space. Then I designed and built the store with flexible sections, so the owners can manage it themselves. I estimate that online sales went up about 10% in the first 3 months.",
        "type": "text"
      },
      {
        "title": "Visual design: a Japandi style",
        "content": "I chose a Japandi style that fits the brand: deep forest green, soft cream tones, an elegant serif typeface and generous white space. I replaced pure white (#FFFFFF) with a custom cream palette, so the interface feels warm and consistent with the caf&eacute;.",
        "type": "image",
        "image": {
          "src": "/assets/images/opt/matcha-products.webp",
          "caption": "The bestsellers section, with white space around each product"
        },
        "highlight": "Pure white felt clinical. The cream palette made the store feel like part of the same brand."
      },
      {
        "title": "Development: a store the owners can manage",
        "content": "I built custom drag-and-drop sections in Liquid, replaced 80+ hardcoded hex colours and connected the styles to Shopify&rsquo;s Theme Editor. The owners can now change colours, fonts and content without touching code.",
        "type": "text",
        "highlight": "The owners are users too. If they can&rsquo;t maintain the store, the design doesn&rsquo;t last."
      }
    ],
    "outcome": [
      {
        "value": "~10%",
        "label": "More online sales in 3 months (estimate)"
      },
      {
        "value": "80+",
        "label": "Hardcoded colours replaced by theme settings"
      }
    ],
    "lessonsLearned": [
      {
        "title": "Design for two user groups",
        "body": "Customers use the store to buy, and the owners use it to manage their products. Both need a good user experience."
      },
      {
        "title": "Look and feel is part of the UX",
        "body": "White space, a clear visual hierarchy and subtle motion made the store feel as premium as the products."
      }
    ],
    "links": {
      "live": "https://www.the-matcha-society.com/"
    },
    "showcase": {
      "type": "site",
      "label": "The redesigned store",
      "alt": "The full home page of The Matcha Society web shop",
      "address": "the-matcha-society.com",
      "src": "/assets/images/opt/matcha-matcha-showcase.webp",
      "w": 1800,
      "h": 8674,
      "steps": [
        {
          "from": 0,
          "title": "A warm first impression",
          "text": "A custom cream palette replaces pure white, so the store matches the look of the caf&eacute;."
        },
        {
          "from": 0.06,
          "title": "Clear product overview",
          "text": "The old product grids were crowded. White space now gives each product attention."
        },
        {
          "from": 0.26,
          "title": "Brand values",
          "text": "A separate section explains what the brand stands for, so the brand story is part of the shopping experience."
        },
        {
          "from": 0.44,
          "title": "The caf&eacute; experience online",
          "text": "Photos of the caf&eacute; and its community connect the online store to the physical place."
        },
        {
          "from": 0.76,
          "title": "Flexible sections",
          "text": "The owners can rearrange and edit each section in Shopify, without code."
        }
      ]
    }
  },
  {
    "id": "edorado",
    "seo": {"title": "Edorado 8S: electric boat dashboard design | Ali Panahi", "description": "I observed pilots on the water, then redesigned the dashboard of an electric boat for speed and direct sunlight: high contrast, larger touch targets, Day and Night mode."},
    "category": [
      "ux-ui",
      "design-systems"
    ],
    "categoryLabel": "UX/UI &middot; Marine HMI &middot; Design Systems",
    "title": "Edorado 8S: an Electric Boat Dashboard",
    "card": {"name": "Edorado 8S", "about": "electric boat dashboard", "head": "A boat dashboard that was hard to read in the sun", "text": "I observed pilots on the water, then redesigned the screens with high contrast, larger touch targets and a Day and Night mode.", "proof": [["8", "critical usability issues solved"], ["4", "severity levels for alerts"], ["~15%", "fewer navigation errors (estimate)"]]},
    "hook": "I redesigned the dashboard of an electric boat and built its design system, so pilots can read it at speed and in direct sunlight.",
    "role": "UX/UI Designer (Internship)",
    "period": "Sep 2023 &ndash; Feb 2024",
    "client": "Edorado Electric Boats &middot; Dordrecht",
    "isConfidential": false,
    "tools": [
      "UX Research",
      "Usability Testing",
      "UI Design",
      "Design Systems"
    ],
    "cardImage": "/assets/images/opt/edorado-card.webp",
    "heroImage": "/assets/images/opt/edorado-card.webp",
    "stats": [
      {
        "value": "8",
        "label": "Critical usability issues solved",
        "direction": "down"
      },
      {
        "value": "~15%",
        "label": "Fewer navigation errors (estimate)",
        "direction": "down"
      }
    ],
    "summary": "The Edorado 8S is a premium electric boat. Its dashboard had critical usability issues: low readability in direct sunlight, inconsistent interaction patterns, and touch targets that were too small for a moving boat. For pilots, that is a safety risk. I redesigned the interface and built a design system to keep every screen consistent.",
    "sections": [
      {
        "title": "The problem: low readability at speed",
        "content": "Pilots use the dashboard while they steer, often at high speed and in direct sunlight. In those conditions the contrast was too low, the controls were inconsistent between screens, and the touch targets were too small. This affects safety: critical alerts must be visible immediately, without blocking the navigation.",
        "type": "image",
        "highlight": "An interface that works well at a desk can fail in its real context of use.",
        "image": {
          "src": "/assets/images/opt/edorado-old-design.webp",
          "caption": "The old interface, with its main elements annotated"
        }
      },
      {
        "title": "My approach: test in context, then prioritise",
        "content": "I ran usability tests with pilots on site and mapped the user journey from onboarding to daily use. A heuristic evaluation gave me 8 critical usability issues, ranked by severity. I solved those first, then built a design system to keep the interface consistent.",
        "type": "image",
        "image": {
          "src": "/assets/images/opt/edorado-sketches.webp",
          "caption": "First sketches of the gauges, the light controls and the music player"
        }
      },
      {
        "title": "User research: observing pilots on the water",
        "content": "I observed pilots while they used the dashboard on the water. I focused on their actual behaviour, not only on what they told me.",
        "type": "text",
        "highlight": "Observing users in context showed me issues a desk review would miss: glare, motor vibration, and how often their attention is divided."
      },
      {
        "title": "Solution: high contrast and larger touch targets",
        "content": "I simplified the information architecture and made the critical controls accessible with a single tap. Day and Night modes adapt to the ambient light. Alerts have four severity levels and stay visible without covering the main information.",
        "type": "image-pair",
        "highlight": "I made the touch targets 40% larger for safety-critical controls, because small targets are easy to miss on a moving boat.",
        "images": [
          {
            "src": "/assets/images/opt/edorado-screen-cruise.webp",
            "caption": "Cruise mode, with the status of both engines"
          },
          {
            "src": "/assets/images/opt/edorado-screen-music.webp",
            "caption": "The music player, with the same layout and navigation"
          }
        ]
      }
    ],
    "outcome": [
      {
        "value": "8",
        "label": "Critical usability issues solved"
      },
      {
        "value": "~15%",
        "label": "Fewer navigation errors (estimate)"
      }
    ],
    "lessonsLearned": [
      {
        "title": "Context of use comes first",
        "body": "Designing for a boat at 40 knots in direct sunlight taught me to research where and how users will use the interface before I design it."
      },
      {
        "title": "Design for quick decisions",
        "body": "I checked each design decision with one question: can a pilot understand this and act on it within 2 seconds?"
      }
    ],
    "links": {
      "demo": "https://youtu.be/xdAH9EEHEo0",
      "figma": "https://www.figma.com/design/aoytWMO1rO2tnA5SfIpUMG/Edorado-Dashboard-UI?node-id=13-11"
    },
    "showcase": {
      "type": "slides",
      "label": "The new dashboard",
      "steps": [
        {
          "src": "/assets/images/opt/edorado-screen-speed.webp",
          "alt": "Speed and power screen",
          "title": "Clear visual hierarchy",
          "text": "Speed on the left, power on the right, battery at the edge. The large numbers make the key information glanceable."
        },
        {
          "src": "/assets/images/opt/edorado-screen-mode.webp",
          "alt": "Boat mode screen",
          "title": "Modes within one tap",
          "text": "Pilots switch between anchor, neutral, cruise and platform with a single tap."
        },
        {
          "src": "/assets/images/opt/edorado-screen-map.webp",
          "alt": "Map screen",
          "title": "An uncluttered map",
          "text": "Secondary information sits around the edges, so the map itself stays clear."
        },
        {
          "src": "/assets/images/opt/edorado-video-poster.webp",
          "youtube": "xdAH9EEHEo0",
          "title": "The interface in motion",
          "text": "A short demo of the transitions and how the screens work together."
        }
      ]
    }
  }
];

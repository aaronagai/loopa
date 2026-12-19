/**
 * Blog articles. Written for search: each post targets one phrase people
 * in Malaysia and Sarawak actually search for (see `keyword`). Rules:
 * - Public facts only, each backed by a link in `sources`.
 * - Never invent LOOPA clients, projects, results or metrics.
 * - One distinct cover photo per post (CC-licensed; credited on /credits).
 */

export type Block =
  | { type: "p"; text: string }
  | { type: "h2"; text: string }
  | { type: "ul"; items: string[] };

export type BlogPost = {
  slug: string;
  title: string;
  /** <title> override when the H1 is too long for search results (~60 chars). */
  seoTitle?: string;
  /** Meta description and card summary (~150 chars). */
  description: string;
  /** The search phrase this article is written to rank for. */
  keyword: string;
  tag: "Guide" | "Industry" | "Strategy";
  /** ISO date. */
  date: string;
  cover: { src: string; alt: string; credit: string; creditHref: string };
  body: Block[];
  sources: { label: string; href: string }[];
};

const posts: BlogPost[] = [
  {
    slug: "software-development-company-sarawak",
    title: "How to choose a software development company in Malaysia",
    seoTitle: "Choosing a Software Development Company in Malaysia",
    description:
      "What to look for in a Malaysian software partner: local context, systems thinking, data ownership and support after launch, with lessons from Kuching, Miri, Sibu and Bintulu.",
    keyword: "software development company Malaysia",
    tag: "Guide",
    date: "2026-12-09",
    cover: {
      src: "/blog/kuching-skyline.jpg",
      alt: "Kuching city skyline with Mount Santubong behind",
      credit: "Matthew A. Lockhart, CC BY-SA 3.0",
      creditHref: "https://commons.wikimedia.org/wiki/File:Skyline_of_Kuching.jpg",
    },
    body: [
      {
        type: "p",
        text: "Most businesses in Sarawak do not need another website. They need systems: software that captures what happens in the field, puts it in one place and helps people decide what to do next. Choosing the right partner for that work is different from hiring a web designer, and the wrong choice is expensive to undo.",
      },
      {
        type: "p",
        text: "This guide is for owners and managers in Kuching, Miri, Sibu, Bintulu and beyond who are weighing up a software development company in Sarawak. It covers what to ask, what to watch for and why local context matters more than it first appears.",
      },
      { type: "h2", text: "1. Start with the problem, not the app" },
      {
        type: "p",
        text: "A good partner will ask about your operations before they talk about technology. Where does information get lost today? Which decisions are made on gut feel because the data arrives too late? Who will use the system every day, and on what device? If the first meeting is about screens and colours, the project is starting in the wrong place.",
      },
      { type: "h2", text: "2. Look for systems thinking" },
      {
        type: "p",
        text: "Traditional and asset-intensive industries such as plantations, utilities, construction and energy rarely run on one tool. Data comes from sensors, field surveys, spreadsheets, drones and existing enterprise systems. The value is in connecting them. Ask any candidate how they would bring your existing data together, and how the new system will work with what you already have rather than replacing it on day one.",
      },
      { type: "h2", text: "3. Local context is a technical requirement" },
      {
        type: "p",
        text: "Sarawak is Malaysia's largest state, and much of the work happens far from the cities. Connectivity in rural areas is improving through state programmes led by the Sarawak Digital Economy Corporation (SDEC), but field teams still meet patchy signal. Software built for an office in Kuala Lumpur often breaks in an estate in Bintulu or on a site upriver. A Sarawak partner should design for offline use, simple mobile input and the languages your teams actually work in.",
      },
      { type: "h2", text: "4. Make sure you own your data" },
      {
        type: "ul",
        items: [
          "Your data should be exportable in standard formats at any time.",
          "Source code ownership and licensing should be written into the contract.",
          "Hosting location and access control should be clear, especially for government-linked work.",
          "There should be no lock-in that makes it costly to change vendors later.",
        ],
      },
      { type: "h2", text: "5. Ask what happens after launch" },
      {
        type: "p",
        text: "A system is only useful if people keep using it. Ask how the partner handles training, adoption and changes once the system is live. The best results come from teams that treat launch as the start: they watch how the system is used, fix friction quickly and add features as the operation learns what it needs.",
      },
      { type: "h2", text: "A short checklist" },
      {
        type: "ul",
        items: [
          "Do they understand your industry and how work is done on the ground?",
          "Can they connect your existing data sources instead of starting from zero?",
          "Will the system work offline and on the devices your teams use?",
          "Do you own the code and the data?",
          "Is there a clear plan for training, support and change after launch?",
        ],
      },
      {
        type: "p",
        text: "LOOPA is a Sarawak technology company building digital infrastructure, software platforms and operational systems for traditional and asset-intensive industries. If you are planning a system and want a second opinion on the approach, we are happy to talk it through.",
      },
    ],
    sources: [
      { label: "Sarawak Digital Economy Corporation (SDEC)", href: "https://sdec.com.my/" },
      {
        label: "GovInsider: Sarawak digitalisation efforts aim to bridge urban-rural divide",
        href: "https://govinsider.asia/intl-en/article/sarawak-digitalisation-efforts-aim-to-bridge-urban-rural-divide",
      },
    ],
  },
  {
    slug: "digital-transformation-sarawak-pcds-2030",
    title: "Digital transformation in Malaysia: what Sarawak's PCDS 2030 means for local businesses",
    seoTitle: "Digital Transformation in Malaysia: Sarawak's PCDS 2030",
    description:
      "How Sarawak's Post COVID-19 Development Strategy 2030 fits Malaysia's digital economy, and what it means for plantations, utilities, construction and local industries.",
    keyword: "digital transformation Malaysia",
    tag: "Strategy",
    date: "2026-12-09",
    cover: {
      src: "/blog/dun-sarawak.jpg",
      alt: "The Sarawak State Legislative Assembly building lit up at night on the Sarawak River",
      credit: "Damian Pankowiec, CC BY-SA 4.0",
      creditHref: "https://commons.wikimedia.org/wiki/File:Sarawak_New_Parliament_Building_at_night.jpg",
    },
    body: [
      {
        type: "p",
        text: "Sarawak has been unusually clear about where it wants its economy to go. The Post COVID-19 Development Strategy 2030 (PCDS 2030), launched in July 2021, sets out the state's plan to become a high-income, developed state by 2030, with digital transformation named as a key enabler across every sector.",
      },
      {
        type: "p",
        text: "For business owners the question is practical: what does this mean for a plantation company in Miri, a contractor in Sibu or a utility operator in Kuching? This article summarises the policy and turns it into decisions you can act on.",
      },
      { type: "h2", text: "The policy in brief" },
      {
        type: "ul",
        items: [
          "PCDS 2030 is built around economic, social and environmental goals, with the digital economy, green economy and circular economy as its drivers.",
          "The Sarawak Digital Economy Blueprint 2030 sits underneath it and describes a future where there is no distinction between the digital economy and the economy.",
          "The Sarawak Multimedia Authority (SMA), formed under a 2017 ordinance, sets policy. The Sarawak Digital Economy Corporation (SDEC), a state-owned company, leads implementation.",
          "State programmes are extending connectivity into rural Sarawak, which makes field data from remote operations far more practical than it was a few years ago.",
        ],
      },
      { type: "h2", text: "What it means for traditional industries" },
      {
        type: "p",
        text: "PCDS 2030 is not only about technology companies. Its biggest effect will be on the industries that already carry Sarawak's economy: agriculture and plantations, energy, timber, construction and infrastructure. These sectors produce enormous amounts of operational information, yet much of it still lives in paper forms, WhatsApp groups and spreadsheets that are rebuilt every month.",
      },
      {
        type: "p",
        text: "Digital transformation in this context means three concrete things: capturing data where the work happens, connecting it so that one version of the truth exists, and turning it into dashboards and decisions that managers trust.",
      },
      { type: "h2", text: "Where to start" },
      {
        type: "ul",
        items: [
          "Process digitisation: replace the paper forms and spreadsheets that slow your teams down most.",
          "Data integration: connect sensors, surveys, drones and existing systems into a single data layer.",
          "Operational dashboards: give managers a live view of assets, people and progress.",
          "Automation and AI: once the data is reliable, automate reporting and flag problems early.",
        ],
      },
      {
        type: "p",
        text: "The order matters. AI and automation only work on top of clean, connected data. Companies that skip straight to the newest tools usually end up with impressive demos and little day-to-day change.",
      },
      { type: "h2", text: "Adoption is the real milestone" },
      {
        type: "p",
        text: "The measure of digital transformation is not how much software is bought, but how much of the operation actually runs on it. That depends on systems designed for the people using them: supervisors in the field, clerks in the office and managers who need answers quickly. Training, support and steady improvement after launch matter as much as the build.",
      },
      {
        type: "p",
        text: "LOOPA was founded in Sarawak to help local and regional businesses make this shift, building the software, data infrastructure and operational systems that PCDS 2030 calls for.",
      },
    ],
    sources: [
      {
        label: "The Star: Data-driven prosperity goal for Sarawak by 2030",
        href: "https://www.thestar.com.my/news/nation/2022/02/08/data-driven-prosperity-goal-for-sarawak-by-2030",
      },
      {
        label: "Sarawak Digital Economy Blueprint 2030",
        href: "https://www.swinburne.edu.my/wp-content/uploads/2023/10/SDE-Blueprint-2030-Book.pdf",
      },
      { label: "Sarawak Digital Economy Corporation (SDEC)", href: "https://sdec.com.my/" },
      {
        label: "Malay Mail: Sarawak restructuring economy based on its strength",
        href: "https://www.malaymail.com/news/malaysia/2023/10/04/sarawak-restructuring-economy-based-on-its-strength-says-premier-abang-johari/94344",
      },
    ],
  },
  {
    slug: "plantation-management-system-sarawak",
    title: "Plantation management systems for Malaysian estates",
    description:
      "How Malaysian plantations connect field records, harvesting, yield and estate operations in one plantation management system, with lessons from Sarawak estates.",
    keyword: "plantation management system Malaysia",
    tag: "Industry",
    date: "2026-12-09",
    cover: {
      src: "/blog/oil-palm.jpg",
      alt: "Aerial view of oil palm plantation and rainforest in Borneo",
      credit: "T. R. Shankar Raman, CC BY-SA 4.0",
      creditHref: "https://commons.wikimedia.org/wiki/File:Oil_palm_and_rainforest_fragment_Borneo.JPG",
    },
    body: [
      {
        type: "p",
        text: "Sarawak has the largest oil palm planted area of any state in Malaysia, about 1.62 million hectares at the end of 2024 according to Malaysian Palm Oil Board data. Managing estates at that scale, often across remote and hilly terrain, depends on information moving quickly from the field to the people making decisions.",
      },
      {
        type: "p",
        text: "In many estates that information still travels on paper checkrolls, handwritten harvesting records and spreadsheets assembled at month end. A plantation management system replaces that chain with live, connected data.",
      },
      { type: "h2", text: "What a plantation management system does" },
      {
        type: "ul",
        items: [
          "Field records: digital checkrolls, task assignment and attendance captured on mobile, even offline.",
          "Harvesting and yield: crop records by block, bunch counts and yield trends over time.",
          "Upkeep and inputs: fertiliser, spraying and maintenance schedules tracked against plan.",
          "Mapping: blocks, roads and boundaries on a map, layered with drone and satellite imagery.",
          "Dashboards: one view of estate performance for managers and head office.",
        ],
      },
      { type: "h2", text: "Why Sarawak estates need a different approach" },
      {
        type: "p",
        text: "Off-the-shelf plantation software is often designed for flat, well-connected estates. Sarawak's conditions are different: long distances between divisions, river logistics, variable signal and a mix of large companies and smallholder schemes. Systems need to sync when a connection is available, work on low-cost phones and handle the reporting formats that buyers and certification bodies require.",
      },
      { type: "h2", text: "From records to decisions" },
      {
        type: "p",
        text: "Digitising forms is the first step. The bigger gain comes when harvesting, upkeep and mapping data sit together. Managers can see which blocks are underperforming, compare yields against inputs and spot problems weeks earlier than a monthly report would allow. Over time that history becomes the basis for better planning and, eventually, predictive tools.",
      },
      { type: "h2", text: "Traceability and sustainability" },
      {
        type: "p",
        text: "Buyers increasingly ask where palm oil comes from and how it was produced. Certification schemes such as MSPO rely on records that are complete and easy to audit. A connected system makes it far easier to show where each crop came from, when it was harvested and how the land is managed.",
      },
      {
        type: "p",
        text: "LOOPA builds estate management systems, field data collection tools, yield and harvest tracking and operational dashboards for plantations and agribusiness in Sarawak.",
      },
    ],
    sources: [
      {
        label: "MPOB: Oil palm planted area 2024",
        href: "https://bepi.mpob.gov.my/images/area/2024/Area_summary2024.pdf",
      },
      {
        label: "DayakDaily: Sarawak leads as largest planted area in Malaysia",
        href: "https://dayakdaily.com/swak-palm-oil-exports-rise-to-rm13-18b-from-jan-sept-2025-leads-as-largest-planted-area-in-msia",
      },
    ],
  },
  {
    slug: "drone-surveying-gis-mapping-sarawak",
    title: "Drone surveying and GIS mapping in Malaysia: from imagery to decisions",
    seoTitle: "Drone Surveying and GIS Mapping in Malaysia",
    description:
      "How drone surveys, satellite imagery and GIS platforms help Malaysian plantations, contractors and resource companies map land, track change and plan work across large areas.",
    keyword: "GIS mapping Malaysia",
    tag: "Industry",
    date: "2026-12-09",
    cover: {
      src: "/blog/sarawak-aster.jpg",
      alt: "Satellite image of the Brunei–Sarawak border showing forest, rivers and cleared land",
      credit: "NASA/METI/AIST/Japan Space Systems, public domain",
      creditHref: "https://commons.wikimedia.org/wiki/File:Brunei-Sarawak_Border_(ASTER).jpg",
    },
    body: [
      {
        type: "p",
        text: "Sarawak covers more than 124,000 square kilometres, much of it forest, peat and hill country cut by rivers. For anyone managing land here, whether plantations, timber concessions, infrastructure corridors or natural resources, knowing exactly what is on the ground is hard and expensive.",
      },
      {
        type: "p",
        text: "Drone surveys and satellite imagery have changed that. The harder part is turning images into information people can use. That is where GIS (geographic information system) platforms come in.",
      },
      { type: "h2", text: "What drones and satellites capture" },
      {
        type: "ul",
        items: [
          "High-resolution orthomosaic maps of estates, sites and corridors.",
          "Elevation models for drainage, earthworks and slope analysis.",
          "Plant counts and canopy health from multispectral imagery.",
          "Change over time: clearing, encroachment, flooding and construction progress.",
        ],
      },
      { type: "h2", text: "Imagery alone is not enough" },
      {
        type: "p",
        text: "Many organisations already commission drone surveys, but the results end up as large files on a hard drive, opened once and forgotten. The value comes when imagery is stored in one place, layered with boundaries, assets and field records, and made accessible to the people who need it, from the field supervisor to the board.",
      },
      { type: "h2", text: "What a GIS platform adds" },
      {
        type: "ul",
        items: [
          "One map that combines drone imagery, satellite data, survey points and asset records.",
          "Spatial queries: which blocks flooded, which slopes are unstable, which assets need inspection.",
          "Field apps that let teams record observations against exact locations.",
          "Dashboards and reports generated from spatial data instead of rebuilt by hand.",
        ],
      },
      { type: "h2", text: "Use cases in Sarawak" },
      {
        type: "p",
        text: "Plantations use GIS to plan replanting and monitor yield by block. Contractors use drone surveys to measure earthworks and report progress on road and infrastructure projects. Utility and energy operators map assets across wide service areas. Land and resource managers track change in forest cover and river systems over time.",
      },
      { type: "h2", text: "Getting started" },
      {
        type: "p",
        text: "Start with one recurring question that a map could answer better than a spreadsheet, such as progress on a site or the condition of a set of blocks. Build the data layer around that, then add more sources over time. The goal is a living map of your operation, not a one-off survey.",
      },
      {
        type: "p",
        text: "LOOPA builds geospatial platforms, drone-surveying interfaces, mapping systems and spatial data visualisation for land, resource and infrastructure operators in Sarawak.",
      },
    ],
    sources: [
      { label: "Sarawak Government: About Sarawak", href: "https://sarawak.gov.my/" },
      {
        label: "NASA/ASTER image of the Brunei–Sarawak border",
        href: "https://commons.wikimedia.org/wiki/File:Brunei-Sarawak_Border_(ASTER).jpg",
      },
    ],
  },
  {
    slug: "asset-monitoring-energy-utilities-sarawak",
    title: "Remote asset monitoring for Malaysia's energy and utilities",
    seoTitle: "Asset Monitoring for Energy and Utilities in Malaysia",
    description:
      "How Malaysian energy and utility operators use sensors, connected data and monitoring dashboards to maintain assets and respond faster across remote terrain.",
    keyword: "asset monitoring Malaysia",
    tag: "Industry",
    date: "2026-12-09",
    cover: {
      src: "/blog/bakun.jpg",
      alt: "Bakun hydroelectric dam and spillway in the Sarawak rainforest",
      credit: "TheHolySnail, CC BY-SA 4.0",
      creditHref: "https://commons.wikimedia.org/wiki/File:Bakun-HEP.jpg",
    },
    body: [
      {
        type: "p",
        text: "Sarawak's energy and utility infrastructure is spread over very large distances. Hydroelectric dams such as Bakun sit deep in the interior, transmission lines cross forest and river, and water treatment and distribution networks serve towns and longhouses far apart. Keeping these assets running depends on knowing their condition, ideally before something fails.",
      },
      { type: "h2", text: "The problem with periodic inspection" },
      {
        type: "p",
        text: "Many assets are still checked on a fixed schedule: a team travels out, inspects, writes a report and returns. In Sarawak that trip can take a day or more. Problems that start between inspections go unseen, and reports are often filed in formats that are hard to compare over time.",
      },
      { type: "h2", text: "What remote monitoring changes" },
      {
        type: "ul",
        items: [
          "Sensors report levels, flow, pressure, temperature and equipment status continuously.",
          "Alerts reach the right people when readings move outside normal ranges.",
          "Inspection teams are sent where they are needed, not on a fixed loop.",
          "Asset history builds up automatically, supporting maintenance planning and audits.",
        ],
      },
      { type: "h2", text: "Connectivity is improving" },
      {
        type: "p",
        text: "Remote monitoring used to be limited by connectivity. State programmes led by the Sarawak Digital Economy Corporation are extending telecommunications coverage into rural areas, and low-power IoT networks and satellite links fill the remaining gaps. Systems should still be designed to store data locally and sync when a link is available.",
      },
      { type: "h2", text: "From sensors to a single view" },
      {
        type: "p",
        text: "The goal is not more data but a clear picture. A good monitoring platform brings sensor feeds, maintenance records, maps and field inspections into one dashboard. Operators can see the state of the whole network at a glance, drill into a single asset and understand what changed and when.",
      },
      { type: "h2", text: "Where to begin" },
      {
        type: "ul",
        items: [
          "Pick the assets where failure is most costly or hardest to reach.",
          "Decide which few readings actually predict trouble.",
          "Connect those feeds to a dashboard your control room and field teams both use.",
          "Expand once the first set of assets is reliable and trusted.",
        ],
      },
      {
        type: "p",
        text: "LOOPA builds smart infrastructure interfaces, water and asset monitoring dashboards and connected utility systems for operators in Sarawak.",
      },
    ],
    sources: [
      { label: "Bakun Hydroelectric Plant (Wikipedia)", href: "https://en.wikipedia.org/wiki/Bakun_Dam" },
      { label: "Sarawak Digital Economy Corporation (SDEC)", href: "https://sdec.com.my/" },
    ],
  },
  {
    slug: "construction-project-dashboard-sarawak",
    title: "Construction project dashboards for Malaysian infrastructure",
    seoTitle: "Construction Project Dashboards for Malaysia",
    description:
      "How digital site reporting and construction project dashboards keep Malaysian contractors, owners and infrastructure teams aligned across remote sites.",
    keyword: "construction project management software Malaysia",
    tag: "Industry",
    date: "2026-12-09",
    cover: {
      src: "/blog/pan-borneo.jpg",
      alt: "Pan Borneo Highway under construction near Sebangkoi Park, Sarawak",
      credit: "Cerevisae, CC BY-SA 4.0",
      creditHref: "https://commons.wikimedia.org/wiki/File:Pan-Borneo_Highway_near_Sebangkoi_Park.jpg",
    },
    body: [
      {
        type: "p",
        text: "Sarawak is in the middle of a long build-out of roads, bridges, utilities and public facilities, with the Pan Borneo Highway the most visible example. Projects like these involve many contractors, long distances and sites that can be hours from the nearest office.",
      },
      {
        type: "p",
        text: "In that environment the hardest problem is often not the engineering but the information: knowing what was done today, what is blocked and whether the project is on track, without waiting for a weekly report.",
      },
      { type: "h2", text: "Where project information gets lost" },
      {
        type: "ul",
        items: [
          "Daily site diaries written on paper and typed up days later.",
          "Progress photos scattered across phones and chat groups.",
          "Material deliveries and plant usage tracked in separate spreadsheets.",
          "Owners and consultants receiving different versions of the same numbers.",
        ],
      },
      { type: "h2", text: "What a project dashboard does" },
      {
        type: "p",
        text: "A construction dashboard collects site data at the source and presents one shared view of the project. Supervisors record progress, issues and photos on mobile, tagged to a location and a work package. The office sees it the same day, and owners can follow progress without chasing updates.",
      },
      {
        type: "ul",
        items: [
          "Daily progress by work package against plan.",
          "Geotagged photos and drone imagery of each section.",
          "Issues, delays and approvals tracked to closure.",
          "Materials, plant and manpower in one record.",
          "Reports generated automatically for clients and authorities.",
        ],
      },
      { type: "h2", text: "Built for remote sites" },
      {
        type: "p",
        text: "Many Sarawak sites have weak or no signal. Field tools need to work offline, sync later and stay simple enough to use with gloves on in the rain. Drone surveys add a reliable, objective record of earthworks and progress that is hard to get any other way across long corridors.",
      },
      { type: "h2", text: "Better data, better handover" },
      {
        type: "p",
        text: "The record built during construction is valuable long after the contractor leaves. A complete digital history of what was built, where and when makes handover, maintenance and future upgrades much easier for the asset owner.",
      },
      {
        type: "p",
        text: "LOOPA builds project dashboards, field reporting tools and operational systems for construction and infrastructure teams in Sarawak.",
      },
    ],
    sources: [
      { label: "Pan Borneo Highway (Wikipedia)", href: "https://en.wikipedia.org/wiki/Pan_Borneo_Highway" },
    ],
  },
  {
    slug: "digital-transformation-malaysia-smes",
    title: "Digital transformation for Malaysian SMEs: where to start",
    seoTitle: "Digital Transformation for Malaysian SMEs: Where to Start",
    description:
      "A practical starting point for Malaysian SMEs: map the workflow, fix the data gaps and choose software that improves daily operations before adding more tools.",
    keyword: "digital transformation Malaysia SMEs",
    tag: "Strategy",
    date: "2026-11-12",
    cover: {
      src: "/work/harbourline.jpg",
      alt: "Harbourline maritime operations interface",
      credit: "LOOPA Systems Sdn. Bhd.",
      creditHref: "https://loopa.my/",
    },
    body: [
      { type: "p", text: "Digital transformation for a Malaysian SME does not have to begin with a large platform or a long technology programme. It should begin with one operational problem that costs time, creates errors or keeps managers waiting for answers." },
      { type: "p", text: "The best first project is usually close to the work: a field report, a stock movement, a maintenance request, a project update or a customer handover. When that workflow becomes clearer and more reliable, the business has a foundation for the next step." },
      { type: "h2", text: "1. Start with a workflow, not a wish list" },
      { type: "p", text: "Write down how the work happens today, including the handoffs between people, spreadsheets, WhatsApp messages and paper forms. Mark where information is copied, delayed or re-entered. That map is more useful than a list of features because it shows where software can remove friction." },
      { type: "h2", text: "2. Choose a decision that needs better data" },
      { type: "p", text: "A dashboard is only valuable when someone uses it to decide what to do. Pick a question the business asks repeatedly: which jobs are late, which assets need attention, which sites are underperforming or which stock movements need checking. Build the data flow around that question." },
      { type: "h2", text: "3. Connect what already exists" },
      { type: "p", text: "Most SMEs already have useful information in accounting software, spreadsheets, sensors, maps or existing databases. A practical transformation plan connects the important sources first. Replacing everything at once adds risk and makes adoption harder." },
      { type: "h2", text: "4. Make adoption part of the build" },
      {
        type: "ul",
        items: [
          "Keep the first workflow small enough to use every day.",
          "Design for the devices and connectivity people actually have.",
          "Give the team a clear owner for data quality and follow-up.",
          "Review what people skip or work around after launch.",
        ],
      },
      { type: "p", text: "MDEC's Malaysia Digital programme describes digital transformation as a whole-of-nation effort involving businesses, entrepreneurs and technology companies. For an SME, the practical version is simpler: make one important operation easier to see, manage and improve, then build from there." },
    ],
    sources: [{ label: "MDEC: Malaysia Digital", href: "https://www.mdec.my/malaysia-digital" }],
  },
  {
    slug: "offline-first-field-data-malaysia",
    title: "Offline-first field data collection for Malaysian operations",
    seoTitle: "Offline-First Field Data Collection for Malaysia",
    description:
      "Why Malaysian field teams need software that keeps working without a signal, stores reliable records locally and syncs cleanly when connectivity returns.",
    keyword: "offline field data collection Malaysia",
    tag: "Guide",
    date: "2026-10-06",
    cover: {
      src: "/work/ladangai.jpg",
      alt: "LadangAI field operations interface",
      credit: "LOOPA Systems Sdn. Bhd.",
      creditHref: "https://loopa.my/",
    },
    body: [
      { type: "p", text: "A field system that stops working when the signal drops is not a field system. Across plantations, construction sites, utilities and land operations, teams need to capture useful information where the work happens, even when the connection is weak or unavailable." },
      { type: "p", text: "Offline-first means the core workflow is designed to work locally. A worker can open the task, record the observation, attach a photo or location and continue. The system synchronises later when a connection is available, without asking the user to repeat the work." },
      { type: "h2", text: "What an offline-first workflow needs" },
      {
        type: "ul",
        items: [
          "A clear local state so the user knows what has been saved.",
          "Small, efficient forms that work on ordinary mobile devices.",
          "Conflict handling when two people update the same record.",
          "A sync history that makes failed or delayed uploads visible.",
          "A web view for supervisors who need to review the operation.",
        ],
      },
      { type: "h2", text: "Design the exception, not just the happy path" },
      { type: "p", text: "The difficult cases are where field software earns its value: a device loses power, a photo is too large, a boundary is unclear or two teams report the same issue. Decide how those cases should behave before the build. Hidden failure creates more administrative work later." },
      { type: "h2", text: "Offline does not mean disconnected" },
      { type: "p", text: "The goal is not to isolate field teams. It is to keep the work moving while preserving a trustworthy record. Once data syncs, managers should be able to see what changed, what needs review and which tasks are still waiting for action." },
      { type: "p", text: "Sarawak's Connecting Jepak programme is one example of the continuing effort to improve connectivity in rural communities. Software should benefit from better networks as they arrive, but it should not depend on perfect coverage today." },
    ],
    sources: [{ label: "SDEC: Connecting Jepak connectivity programme", href: "https://sdec.com.my/web/2026/09/07/connecting-jepak-tackles-longstanding-connectivity-challenges-across-74-villages/" }],
  },
  {
    slug: "operational-dashboard-malaysia",
    title: "Operational dashboards for Malaysian businesses: from spreadsheets to decisions",
    seoTitle: "Operational Dashboards for Malaysian Businesses",
    description:
      "How to design an operational dashboard that helps Malaysian teams act: choose the right questions, connect trusted data and keep the view focused.",
    keyword: "operational dashboard Malaysia",
    tag: "Guide",
    date: "2026-09-02",
    cover: {
      src: "/work/empanganai.jpg",
      alt: "EmpanganAI infrastructure monitoring interface",
      credit: "LOOPA Systems Sdn. Bhd.",
      creditHref: "https://loopa.my/",
    },
    body: [
      { type: "p", text: "An operational dashboard is not a wall of charts. It is a working view of the decisions a team needs to make: what is late, what is changing, what needs inspection and where attention should go next." },
      { type: "p", text: "For Malaysian businesses managing sites, assets, projects or field teams, the first challenge is usually not a lack of data. It is that the data is split across spreadsheets, messages, sensors and reports that describe the operation at different speeds." },
      { type: "h2", text: "1. Define the decisions first" },
      { type: "p", text: "Before choosing charts, list the decisions the dashboard should support. A maintenance manager may need to prioritise inspections. A plantation manager may need to compare blocks. A project owner may need to see which work packages are slipping. Each question needs a different view." },
      { type: "h2", text: "2. Separate signals from background data" },
      { type: "p", text: "The main screen should make exceptions visible. Use supporting detail behind the headline view, so a manager can move from an alert to the underlying record without searching through a separate report. More numbers do not automatically create more clarity." },
      { type: "h2", text: "3. Show where the data came from" },
      {
        type: "ul",
        items: [
          "Display the time of the latest update.",
          "Make missing or delayed data visible.",
          "Keep a path back to the source record.",
          "Record who changed an important status.",
        ],
      },
      { type: "h2", text: "4. Build the operating rhythm around it" },
      { type: "p", text: "A dashboard becomes useful when it changes a routine: the morning review, the weekly maintenance meeting or the site handover. Decide who checks it, what action follows and how the team records the outcome. Without that rhythm, even a well-built dashboard becomes another screen people ignore." },
      { type: "p", text: "The Department of Statistics Malaysia reports that management software was used by 52.0% of establishments in 2024. The next step is not simply more software; it is software that turns operational data into a view people can act on." },
    ],
    sources: [{ label: "DOSM: Malaysia Digital Economy 2026", href: "https://www.dosm.gov.my/site/downloadrelease?id=malaysia-digital-economy-2026&lang=English" }],
  },
  {
    slug: "geospatial-data-platform-malaysia",
    title: "Geospatial data platforms for Malaysian land and infrastructure teams",
    seoTitle: "Geospatial Data Platforms for Malaysia",
    description:
      "A practical guide to combining maps, boundaries, imagery and field records in one geospatial data platform for Malaysian land and infrastructure work.",
    keyword: "geospatial data platform Malaysia",
    tag: "Industry",
    date: "2026-08-11",
    cover: {
      src: "/work/lasisai.jpg",
      alt: "LasisAI land records and geospatial interface",
      credit: "LOOPA Systems Sdn. Bhd.",
      creditHref: "https://loopa.my/",
    },
    body: [
      { type: "p", text: "Maps are only the beginning of a geospatial system. Land and infrastructure teams need to connect boundaries, titles, assets, imagery, terrain and field observations so that a location becomes a useful operational record." },
      { type: "p", text: "A geospatial data platform gives different teams one place to work from. A surveyor can add an observation, a project manager can check progress against a corridor and an executive can understand the wider pattern without opening a collection of disconnected files." },
      { type: "h2", text: "The layers that matter" },
      {
        type: "ul",
        items: [
          "Authoritative boundaries and parcels.",
          "Terrain, drainage and elevation data.",
          "Satellite or drone imagery with a clear capture date.",
          "Assets, work packages and inspection records.",
          "A history of changes, decisions and approvals.",
        ],
      },
      { type: "h2", text: "Turn a map into a workflow" },
      { type: "p", text: "The strongest systems do more than display points. Selecting a location should reveal the record behind it: what the asset is, who owns the task, what happened last and what needs to happen next. That connection is what makes spatial data useful to operations." },
      { type: "h2", text: "Keep the source and the confidence visible" },
      { type: "p", text: "Every layer should carry enough context to be trusted: source, date, resolution and any known limitations. A beautiful map that hides uncertainty can create more risk than a plain map that explains what is known." },
      { type: "p", text: "For Malaysian land and infrastructure teams, a geospatial platform can bring large and changing places into one shared operating picture, while keeping the underlying records available for the people who need to verify them." },
    ],
    sources: [
      { label: "Sarawak Government: About Sarawak", href: "https://sarawak.gov.my/" },
      { label: "NASA ASTER image of the Brunei–Sarawak border", href: "https://commons.wikimedia.org/wiki/File:Brunei-Sarawak_Border_(ASTER).jpg" },
    ],
  },
];

export function getPost(slug: string) {
  return posts.find((p) => p.slug === slug);
}

export function postHref(post: BlogPost) {
  return `/blog/${post.slug}`;
}

/** ~220 words a minute. */
export function readTime(post: BlogPost) {
  const words = post.body
    .flatMap((b) => (b.type === "ul" ? b.items : [b.text]))
    .join(" ")
    .split(/\s+/).length;
  return `${Math.max(1, Math.round(words / 220))} min read`;
}

export function formatDate(iso: string) {
  return new Date(iso).toLocaleDateString("en-MY", { day: "numeric", month: "short", year: "numeric" });
}

export const blog = {
  heading: "Blog",
  intro:
    "Practical guides for Malaysian businesses on software development, digital transformation, GIS mapping, plantation management and asset monitoring—with a focus on Sarawak's traditional and asset-intensive industries.",
  cta: { label: "See all articles", href: "/blog" },
  posts,
};

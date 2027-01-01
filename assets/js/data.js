/* ==========================================================================
   MOONTASIR PORTFOLIO — CONTENT SYSTEM
   --------------------------------------------------------------------------
   Edit this file to update almost everything on the site:
   profile details, services, process, experience, case studies and videos.
   No build step needed — save, refresh, done.

   Video items: to add a video, copy a line in `videos`, give it a unique id,
   point `thumb` to a local image in assets/img/thumbs, and paste the Vimeo or
   YouTube EMBED url in `video`. `format` must be: vertical | square | longform.
   ========================================================================== */
window.SITE_DATA = {
  profile: {
    name: "Mohammad Moontasir",
    shortName: "Moontasir",
    role: "Video Content Strategist & Content Creator",
    tagline: "Content Creator · Social Media Manager · AI Creative",
    location: "Chattogram, Bangladesh",
    email: "mohmoontasir@gmail.com",
    phone: "+8801601706017",
    phoneDisplay: "+880 1601-706017",
    whatsapp: "8801601706017",
    site: "https://www.moontasir.com.bd/",
    cv: "assets/docs/Mohammad_Moontasir_CV_2027.pdf",
    now: "Video Content Creator & Social Media Manager @ Insights & Deen · Scriptwriter @ NDG",
    socials: [
      { label: "LinkedIn", handle: "/in/moontasir17", url: "https://www.linkedin.com/in/moontasir17/" },
      { label: "Instagram", handle: "@moontasir17", url: "https://www.instagram.com/moontasir17" },
      { label: "Facebook", handle: "/Moontasir017", url: "https://www.facebook.com/Moontasir017/" },
      { label: "Dribbble", handle: "@moontaorababil", url: "https://dribbble.com/moontaorababil" },
      { label: "Layers", handle: "/moontaorababil", url: "https://layers.to/moontaorababil" }
    ]
  },

  hero: {
    eyebrow: "Independent creative partner · Chattogram, Bangladesh",
    titleLine1: "From first idea",
    titleLine2: "to <em>final cut.</em>",
    roles: ["Content Creator", "Video Content Strategist", "Social Media Manager", "AI Creative"],
    lead: "I’m Mohammad Moontasir — a video content strategist and creator with 7+ years turning briefs into scripts, videos, social channels and AI-powered systems. I plan, write, create and manage content, and use AI to build smarter ways of doing it.",
    availability: "Open for freelance projects & full-time roles",
    // Clips on the hero timeline, in play order (4–7 works best)
    timeline: ["v32", "v07", "v33", "v14", "v34", "v21"],
    marquee: ["Content Strategy", "Scriptwriting", "Video Production", "Motion Graphics", "Social Media", "AI & Automation", "Design"]
  },

  stats: [
    { key: "years", value: 7, suffix: "+", label: "Years of professional experience" },
    { key: "videos", value: 35, suffix: "", label: "Selected videos in the archive", auto: "videos" },
    { key: "brands", value: 7, suffix: "", label: "Brands & teams collaborated with", auto: "experience" },
    { key: "disciplines", value: 6, suffix: "", label: "Content disciplines, one partner", auto: "services" }
  ],

  clients: [
    "Zatra 360°",
    "ShareTrip",
    "Youth Worldwide Foundation",
    "Somogro Bangladesh",
    "Aspirin Bangladesh",
    "V School Alternative",
    "Rajdhani Tea",
    "School Alternative",
    "Insights & Deen",
    "Nas Digital Growth"
  ],

  about: {
    lead: "I’m Mohammad Moontasir — a self-taught creative based in Chattogram with 7+ years of professional experience.",
    paragraphs: [
      "My work started in video and grew into something wider: scripts, design, social media and, more recently, AI and automation. Today I work as a content strategist and creator who can take an idea from the first conversation to the published piece.",
      "That range is deliberate. A strategy is only as good as the script; a script is only as good as the edit; a great video still needs a plan for where it lives. I connect those pieces so brands, educators and founders don’t have to coordinate five freelancers to get one coherent result.",
      "AI and automation are part of how I work every day — for research, visuals, faster workflows and custom tools. But the thinking, taste and responsibility stay human."
    ],
    mainImage: "assets/img/portraits/portrait-outdoor.webp",
    mainAlt: "Mohammad Moontasir on a studio set with a cinema camera and light",
    secondaryImage: "assets/img/portraits/library-standing.webp",
    secondaryAlt: "Mohammad Moontasir standing between library shelves",
    stickerTop: "7+",
    stickerBottom: "years of making",
    signature: "Moontasir",
    facts: [
      { label: "Based in", value: "Chattogram, Bangladesh" },
      { label: "Experience", value: "7+ years · self-taught" },
      { label: "Languages", value: "Bangla (native) · English (professional)" },
      { label: "Education", value: "Diploma, Mechanical Engineering (2019)" }
    ]
  },

  services: [
    {
      id: "strategy",
      image: "assets/img/portraits/library-table.webp",
      num: "01",
      title: "Content Strategy & Planning",
      tagline: "Get clear on what to make, why it matters and where it lives.",
      description: "Before making content, we get clear on who it’s for, what it should do and how it fits the bigger goal. I turn that into content pillars, formats, channel plans and a calendar your team can actually run.",
      deliverables: ["Content audit", "Positioning & content pillars", "Channel strategy", "Editorial calendar", "Reusable content briefs"],
      goodFor: "Brands, founders and teams who are publishing a lot but not seeing a clear throughline."
    },
    {
      id: "scripts",
      image: "assets/img/portraits/portrait-park.webp",
      num: "02",
      title: "Scripts & Copywriting",
      tagline: "Hooks, structure and words that respect the viewer’s time.",
      description: "From talking-head reels to explainers and brand films, I write scripts built for retention, clarity and one clear next step. Every script starts with the idea — not the word count.",
      deliverables: ["Hook & angle development", "Short-form scripts", "Long-form & explainer scripts", "Ad & brand copy", "Shot lists & storyboards"],
      goodFor: "Creators and brands who know what they want to say, but need it shaped so people actually watch."
    },
    {
      id: "video",
      image: "assets/img/portraits/portrait-shoot.webp",
      num: "03",
      title: "Video Production & Motion",
      tagline: "Where I started — and still one of my favourite ways to make an idea land.",
      description: "I plan, shoot, edit and finish videos with pacing, motion graphics, sound and colour that serve the story. From a 15-second vertical to a long-form documentary, the format changes; the standard doesn’t.",
      deliverables: ["Cinematography & directing", "Video editing", "Motion graphics & titles", "Colour grading & sound finishing", "9:16 / 1:1 / 16:9 delivery"],
      goodFor: "Campaigns, documentaries, talking-head series and social-first video that needs to feel crafted, not assembled."
    },
    {
      id: "social",
      image: "assets/img/thumbs/work-38.webp",
      num: "04",
      title: "Social Media Management",
      tagline: "A channel is a habit, not a post.",
      description: "I run the day-to-day content engine: planning, publishing, community and reporting. The goal is a brand that shows up consistently, sounds like itself and learns from what performs.",
      deliverables: ["Content calendar & scheduling", "Channel management", "Community engagement", "Captions & format adaptation", "Monthly performance reviews"],
      goodFor: "Brands that need an operator who understands both the content and the channel it lives on."
    },
    {
      id: "design",
      image: "assets/img/work/edit-shoe-triple.webp",
      num: "05",
      title: "Design & Creative Direction",
      tagline: "Visuals that make the idea legible before a word is read.",
      description: "I create campaign assets, thumbnails, posters and social graphics that feel like one brand — not ten separate posts. Direction, layout and typography are treated as part of the storytelling, not decoration.",
      deliverables: ["Thumbnails & cover art", "Social graphics & carousels", "Posters & campaign visuals", "Brand templates", "Motion-ready design systems"],
      goodFor: "Launching a new offer, refreshing a channel or making an existing brand look as good as it sounds."
    },
    {
      id: "ai",
      image: "assets/img/work/edit-honey.webp",
      num: "06",
      title: "AI & Automation",
      tagline: "Faster workflows. Same human judgement.",
      description: "AI is part of my daily workflow, not a shortcut around craft. I use it to research faster, visualise ideas, generate assets and automate the repetitive parts — while keeping strategy, accuracy and taste in human hands.",
      deliverables: ["AI visuals & image generation", "AI video & motion concepts", "Workflow automation", "Custom internal tools", "AI-assisted research & scripting"],
      goodFor: "Teams who want to use AI in production without losing their voice or their standards."
    }
  ],

  process: [
    {
      num: "01",
      title: "Discover",
      tagline: "Get clear before getting loud.",
      text: "We start with the goal, audience, offer and constraint. What should change after someone watches? What does success look like in numbers or in feeling? The answers shape every decision that follows.",
      outputs: ["Kickoff notes", "Content audit", "Clear creative brief"],
      question: "What needs to be different after someone sees this?"
    },
    {
      num: "02",
      title: "Plan",
      tagline: "A map, not a guess.",
      text: "I turn the brief into a plan: the big idea, content pillars, formats, channels and a realistic cadence. Every piece has a job in the journey — attract, explain, prove or convert.",
      outputs: ["Content pillars", "Channel & format plan", "Editorial calendar"],
      question: "What is the smallest set of content that can do the biggest job?"
    },
    {
      num: "03",
      title: "Script",
      tagline: "Win the first three seconds.",
      text: "The angle becomes a script, hook, outline or storyboard. I write for the ear and edit for the scroll: one idea at a time, tension before the answer, and a next step that feels natural.",
      outputs: ["Hooks & angles", "Script / outline", "Shot list or storyboard"],
      question: "Would a real person stop for this — and stay?"
    },
    {
      num: "04",
      title: "Produce",
      tagline: "Make the idea tangible.",
      text: "Cameras roll or pixels start moving. I direct and shoot, design motion graphics, generate or refine AI visuals and gather everything needed for the edit — with the story as the filter for every choice.",
      outputs: ["Footage / motion / AI visuals", "Graphics & B-roll", "Organised production files"],
      question: "Does every frame earn its place?"
    },
    {
      num: "05",
      title: "Deliver",
      tagline: "Finish it properly.",
      text: "Edit, sound, colour, captions, formats. I cut for rhythm, make the idea clear without sound if needed and deliver every aspect ratio the platform asks for — ready to publish, not almost ready.",
      outputs: ["Final cut", "Platform variants", "Captions & cover frames"],
      question: "Is this the version I would publish under my own name?"
    },
    {
      num: "06",
      title: "Learn",
      tagline: "Publish is a checkpoint, not the finish line.",
      text: "Once it’s live, we look at what the audience did: where they stayed, where they dropped, what they saved or shared. The learnings feed the next round of ideas, so the content engine gets sharper every cycle.",
      outputs: ["Performance snapshot", "What worked / what didn’t", "Next-round recommendations"],
      question: "What will we do differently because of what the data just told us?"
    }
  ],

  experience: [
    {
      period: "Nov 2026 – Present",
      role: "Video Content Creator & Social Media Manager",
      company: "Insights & Deen",
      summary: "Create video content and manage social media — from ideation and scripting to publishing and channel growth.",
      current: true
    },
    {
      period: "Nov 2025 – Present",
      role: "Video Content Creator & Scriptwriter",
      company: "NDG",
      summary: "Create finished video content and write the video scripts for long-form finance and AI explainers.",
      current: true
    },
    {
      period: "Jul 2025 – Dec 2025",
      role: "Media Production Executive",
      company: "School Alternative",
      summary: "Produced and edited video for institutional and marketing campaigns; coordinated shoots from planning to final delivery."
    },
    {
      period: "Oct 2024 – Jul 2025",
      role: "Video Editor & Cinematographer",
      company: "Somogro Bangladesh",
      summary: "Filmed and edited promotional and social media videos; handled motion graphics, colour grading, sound, camera and lighting."
    },
    {
      period: "Aug 2023 – Oct 2024",
      role: "Video Editor & Social Media Manager",
      company: "Rajdhani Tea Bangladesh",
      summary: "Edited product and brand videos with the marketing team and managed social media for the brand."
    },
    {
      period: "May 2023 – Jun 2024",
      role: "Instructor",
      company: "Faysal’s IT Programme",
      summary: "Taught video editing and motion design (Premiere Pro, After Effects) through practical, project-based lessons."
    },
    {
      period: "Jan 2021 – Jan 2022",
      role: "Executive — Video, Social Media & Client Handling",
      company: "Probashi Vision Ltd",
      summary: "Supported video production and editing from concept to delivery; managed social media and client communication."
    }
  ],

  ai: {
    lead: "I use AI five to six hours a day — not to press a magic button, but to move through research, ideation, visuals and production with less friction. The tools change weekly; the job stays the same: a clear idea, well told.",
    terminal: [
      { cmd: "$ brief --goal \"launch a finance series\"", tag: "" },
      { cmd: "→ research + audience angles", tag: "done" },
      { cmd: "→ script + episode structure", tag: "human edit" },
      { cmd: "→ visuals + motion prompts", tag: "done" },
      { cmd: "→ cut, captions + platform variants", tag: "done" },
      { cmd: "→ publishing plan", tag: "ready" }
    ],
    stack: [
      { label: "Agentic tools", icon: "terminal", note: "Where ideas become working systems", items: ["Claude Code", "OpenCode", "Vibe coding"] },
      { label: "Models", icon: "spark", note: "The thinking partners I reach for", items: ["ChatGPT", "Gemini", "DeepSeek", "GLM 5.3"] },
      { label: "Creation & systems", icon: "layers", note: "Making assets, workflows and tools", items: ["AI images", "MCP video generation", "Workflow automation", "Software building"] },
      { label: "Production tools", icon: "sliders", note: "Where the craft gets finished", items: ["Premiere Pro", "After Effects", "CapCut", "Photoshop", "Illustrator"] }
    ]
  },

  homeFilters: [
    { key: "all", label: "All work" },
    { key: "video", label: "Video" },
    { key: "script", label: "Scripts" },
    { key: "social", label: "Social media" },
    { key: "ai", label: "AI & automation" }
  ],
  workFilters: [
    { key: "all", label: "All work" },
    { key: "video", label: "Videos" },
    { key: "script", label: "Scripts" },
    { key: "social", label: "Social media" },
    { key: "ai", label: "AI & automation" }
  ],
  typeLabels: {
    video: "Video",
    script: "Scripts",
    social: "Social Media",
    ai: "AI & Automation"
  },
  videoFormats: [
    { key: "vertical", label: "Vertical", ratio: "9:16", title: "Vertical shorts", note: "Reels, Shorts and TikTok-first cuts" },
    { key: "square", label: "Square", ratio: "1:1", title: "Square cuts", note: "Feed-native campaigns and explainers" },
    { key: "longform", label: "Long-form", ratio: "16:9", title: "Long-form & landscape", note: "Documentaries, YouTube and brand films" }
  ],

  /* Homepage selected work — an even 6 videos + 6 case studies.
     Order creates five full rows: wide video + std video / three std /
     wide video + std video / three std / two std + CTA.
     The first two tiles are the newest YouTube releases; one Instagram reel joins the mix. */
  homeSelected: [
    "v32", "v38",
    "v07", "script-dream-europe", "v14",
    "v33", "social-rajdhani-tea",
    "v01", "ai-product-visuals", "script-financial-documents",
    "social-insights-deen", "ai-production-stack"
  ],

  /* Work page — the eight featured videos lead the page: six newest YouTube long-forms
     followed by the two Insights & Deen Instagram reels. */
  workFeaturedVideos: ["v32", "v33", "v34", "v35", "v36", "v37", "v38", "v39"],

  caseStudies: [
    {
      id: "script-dream-europe",
      type: "script",
      category: "Scripts",
      title: "Dream Europe: The Content Series",
      client: "Independent series · Study abroad",
      period: "2025",
      role: "Content strategy · Scriptwriting",
      summary: "A Bangla talking-head series that turns an overwhelming migration process into a clear, step-by-step promise: plan first, then move.",
      visual: {
        kind: "script",
        theme: "cobalt",
        kicker: "Script sample · Talking-head series",
        line: "Europe is not a lottery.<br><em>It’s a plan.</em>",
        meta: "HOOK / 00:00–00:03",
        caption: "Dream Europe · Case study"
      },
      challenge: "The audience was drowning in contradictory study-abroad advice. Every episode needed to feel like a clear next step, not another lecture.",
      approach: "Each episode is built around one question, one myth or one decision. The hook leads with tension, the body uses plain language and numbered steps, and the ending gives one action.",
      beats: [
        { label: "Hook · 0–3s", text: "“Europe isn’t a lottery. It’s a plan — and most people start at the wrong step.”" },
        { label: "Tension · 3–10s", text: "“You’re comparing visas before you’ve checked your budget, degree and timeline.”" },
        { label: "Reframe · 10–30s", text: "Turn the process into three decisions: what to study, how to fund it, when to apply." },
        { label: "Payoff · 30–45s", text: "Walk through one checklist item at a time, with a concrete example for each." },
        { label: "CTA · final 5s", text: "“Save this — then send me the question that’s blocking you.”" }
      ],
      deliverables: ["Episode strategy", "Hook bank", "Bengali talking-head scripts", "Shot & B-roll prompts"],
      note: "Representative script beats — a sample of how an episode is structured, not a verbatim transcript.",
      relatedVideoIds: [],
      tags: ["Scriptwriting", "Hooks", "Bengali", "Talking Head"]
    },
    {
      id: "script-financial-documents",
      type: "script",
      category: "Scripts",
      title: "Financial Documents: Making Paperwork Human",
      client: "Study-abroad explainer",
      period: "2025",
      role: "Scriptwriting · Explainer structure",
      summary: "An explainer script that turns a dry document checklist into a simple story: your paperwork speaks before you do.",
      visual: {
        kind: "script",
        theme: "paper",
        kicker: "Script sample · Explainer",
        line: "Your documents<br><em>tell your story</em><br>before you do.",
        meta: "EXPLAINER / 0:57",
        caption: "Financial Documents · Case study"
      },
      challenge: "Financial documents are where applicants switch off. The video had to make an intimidating checklist feel simple, logical and worth finishing.",
      approach: "Frame the file as a story with five chapters — identity, intent, proof, plan and ties — then show what “good” looks like for each one.",
      beats: [
        { label: "Hook · 0–3s", text: "“Before anyone reads your file, your documents have already told them a story.”" },
        { label: "Tension · 3–10s", text: "“One missing page can turn a clear plan into a question mark.”" },
        { label: "Reframe · 10–25s", text: "Treat your file as five chapters: identity, intent, proof, plan and ties." },
        { label: "Payoff · 25–50s", text: "Show each section in order — then show what a strong example looks like." },
        { label: "CTA · final 7s", text: "“Save this checklist before you submit your application.”" }
      ],
      deliverables: ["Explainer script", "On-screen text hierarchy", "Visual checklist structure"],
      note: "Representative script beats — a sample of the explainer’s structure. Watch the paired video for the finished piece.",
      relatedVideoIds: ["v11"],
      tags: ["Scriptwriting", "Explainer", "Finance", "On-screen text"]
    },
    {
      id: "script-spot-admission",
      type: "script",
      category: "Scripts",
      title: "All University Spot Admission",
      client: "Admission campaign · Malaysia",
      period: "2025",
      role: "Scriptwriting · Campaign copy",
      summary: "A short admission-campaign script built around urgency, clarity and one next step — without sounding like a hard sell.",
      visual: {
        kind: "script",
        theme: "ink",
        kicker: "Script sample · Admission campaign",
        line: "One application.<br><em>Every option.</em>",
        meta: "CAMPAIGN / 1:23",
        caption: "Spot Admission · Case study"
      },
      challenge: "Admission deadlines create noise. The script needed to cut through with a clear promise and an immediate action people could take today.",
      approach: "Lead with the cost of waiting, reframe the decision as access rather than pressure, then make the next step small and specific.",
      beats: [
        { label: "Hook · 0–3s", text: "“Admission deadlines don’t wait for a perfect plan.”" },
        { label: "Tension · 3–10s", text: "“You’re comparing universities while the spot you actually want is filling up.”" },
        { label: "Reframe · 10–25s", text: "One application can open multiple options — if you know where to look." },
        { label: "Payoff · 25–60s", text: "Walk through the Malaysia spot-admission route in three simple steps." },
        { label: "CTA · final 10s", text: "“Send your transcript today and let’s check your options.”" }
      ],
      deliverables: ["Campaign script", "Hook variations", "CTA options", "Presenter prompts"],
      note: "Representative script beats — a sample of the campaign’s structure. Watch the paired video for the finished piece.",
      relatedVideoIds: ["v18"],
      tags: ["Scriptwriting", "Campaign", "Admissions", "CTA"]
    },
    {
      id: "social-rajdhani-tea",
      type: "social",
      category: "Social Media",
      title: "Rajdhani Tea: A Brand With a Daily Voice",
      client: "Rajdhani Tea Bangladesh",
      period: "Aug 2023 – Oct 2024",
      role: "Video Editor & Social Media Manager",
      summary: "Edited product and brand videos with the marketing team, then managed the brand’s social presence — connecting campaign films, educational posts and daily publishing into one consistent voice.",
      visual: {
        kind: "social",
        theme: "image",
        bg: "assets/img/thumbs/work-12.webp",
        monogram: "RT",
        brand: "Rajdhani Tea",
        kicker: "Video editor & social media manager",
        line: "A daily voice<br><em>for a daily habit.</em>",
        pillars: ["Product films", "Tea education", "Always-on social"]
      },
      details: [
        { label: "What I owned", text: "Product and brand video edits, social content planning, publishing and day-to-day channel management alongside the marketing team." },
        { label: "How it worked", text: "Campaign films were cut into social assets, while educational videos — like “Where does tea come from?” — kept the feed useful between product pushes." },
        { label: "The outcome", text: "A consistent, recognisable brand voice across video and social, with marketing and production working from the same calendar." }
      ],
      relatedVideoIds: ["v16"],
      tags: ["Social Media Management", "Video Editing", "Content Calendar", "Brand Consistency"]
    },
    {
      id: "social-insights-deen",
      type: "social",
      category: "Social Media",
      title: "Insights & Deen: A Video-First Content Loop",
      client: "Insights & Deen",
      period: "Nov 2026 – Present",
      role: "Video Content Creator & Social Media Manager",
      summary: "Building and running a video-first content loop for a faith-and-insights brand — from the first idea and script to shoot, edit and publishing.",
      visual: {
        kind: "social",
        theme: "ink",
        monogram: "I&D",
        brand: "Insights & Deen",
        kicker: "Video content creator & social media manager",
        line: "Ideas that<br><em>travel further.</em>",
        pillars: ["Short-form video", "Faith & insight", "Community listening"]
      },
      details: [
        { label: "What I own", text: "Video content and social channel management — ideation, scripting, short-form production and publishing." },
        { label: "How it works", text: "A simple weekly loop: listen to the audience, pick one idea worth saying, make it clear in the first three seconds and carry one thought all the way to the CTA." },
        { label: "The focus", text: "Building a recognisable voice and a repeatable cadence, then using performance signals to decide what gets made next." }
      ],
      relatedVideoIds: ["v38", "v39"],
      tags: ["Short-Form Video", "Scripting", "Publishing", "Community"]
    },
    {
      id: "social-nas-digital",
      type: "social",
      category: "Social Media",
      title: "Nas Digital Growth: Finance Content People Finish",
      client: "Nas Digital Growth (NDG)",
      period: "Nov 2025 – Present",
      role: "Video Content Creator & Scriptwriter",
      summary: "Writing scripts and producing finished long-form finance explainers — turning dense money and AI topics into clear, watchable narratives.",
      visual: {
        kind: "social",
        theme: "image",
        bg: "assets/img/thumbs/work-33.webp",
        monogram: "NDG",
        brand: "Nas Digital Growth",
        kicker: "Video content creator & scriptwriter",
        line: "Finance, explained<br><em>without the fog.</em>",
        pillars: ["Personal finance", "AI & markets", "Long-form explainers"]
      },
      details: [
        { label: "What I do", text: "Write scripts and produce finished long-form video content for a finance and AI-focused channel." },
        { label: "The craft", text: "Dense money and technology topics become clear narratives: a strong cold open, a simple promise, visual metaphors and chaptered pacing." },
        { label: "Why it works", text: "The visuals are loud — high-contrast headlines, faces, maps and symbols — but the script always carries the logic." }
      ],
      relatedVideoIds: ["v32", "v33", "v34", "v35", "v36", "v37"],
      tags: ["Scriptwriting", "YouTube", "Finance", "AI & Motion"]
    },
    {
      id: "ai-product-visuals",
      type: "ai",
      category: "AI & Automation",
      title: "AI Product Visuals: Footwear & Honey",
      client: "Concept work",
      period: "2025",
      role: "AI art direction · Prompting · Post-production",
      summary: "Concept product scenes built with AI image workflows and finished in Photoshop — a fast way to test art direction, lighting and campaign potential before a full shoot.",
      visual: {
        kind: "image",
        image: "assets/img/work/edit-shoe-triple.webp",
        kicker: "AI images → post-production",
        line: "Product worlds,<br><em>without the studio.</em>",
        caption: "Footwear & honey · Concept visuals"
      },
      gallery: [
        { src: "assets/img/work/edit-shoe-triple.webp", alt: "AI-assisted product visual of Mohammad working at a desk with footwear on screen" },
        { src: "assets/img/work/edit-honey.webp", alt: "AI-assisted product visual of Mohammad at a desk reviewing honey product shots" },
        { src: "assets/img/work/edit-shoe-side.webp", alt: "AI-assisted product visual of Mohammad colour grading footwear footage" },
        { src: "assets/img/work/edit-shoe-dark.webp", alt: "AI-assisted product visual of Mohammad editing a shoe campaign" }
      ],
      details: [
        { label: "The brief", text: "Create campaign-ready product worlds — sportswear and honey — without the cost and time of a full studio shoot." },
        { label: "The approach", text: "AI image workflows for scene and lighting exploration, then Photoshop finishing, compositing and colour to bring the products into one believable frame." },
        { label: "Where it fits", text: "Fast concepting, social-first product visuals, pitch visuals and pre-production before a live shoot." }
      ],
      tags: ["AI Images", "Product Visuals", "Prompting", "Photoshop"]
    },
    {
      id: "ai-production-stack",
      type: "ai",
      category: "AI & Automation",
      title: "The AI Production Stack",
      client: "Daily workflow",
      period: "Every day",
      role: "AI systems · Content production",
      summary: "The working system behind my content: AI for research, ideation, visuals and automation; human judgement for strategy, taste and the final cut.",
      visual: {
        kind: "pipeline",
        kicker: "How I work with AI",
        steps: ["Brief", "Research", "Angle", "Script", "Assets", "Cut", "Publish"],
        line: "One brief. Seven moves.<br><em>Human taste throughout.</em>"
      },
      details: [
        { label: "How I use AI", text: "As a working layer across the process — research and angle-finding, script variations, storyboard prompts, visuals, voice and workflow automation." },
        { label: "What stays human", text: "The strategy, the story, the taste, the fact-check and the final cut. AI speeds up the loop; it doesn’t decide what deserves to be published." },
        { label: "Why it matters", text: "Less time lost to blank pages and repetitive steps, more time for the part audiences actually feel: a clear idea, well told." }
      ],
      tags: ["Claude Code", "OpenCode", "ChatGPT", "Gemini", "DeepSeek", "GLM 5.3", "MCP Video", "Automation"]
    },
    {
      id: "ai-custom-tools",
      type: "ai",
      category: "AI & Automation",
      title: "Custom Tools & Workflow Automation",
      client: "Internal systems",
      period: "Ongoing",
      role: "Custom tools · Workflow automation",
      summary: "Purpose-built tools and automations that strip repetitive work out of production — so more time goes into ideas, storytelling and craft.",
      visual: {
        kind: "terminal",
        kicker: "Workflow automation",
        filename: "automation.log",
        lines: [
          "$ brief-to-calendar --brand \"new launch\"",
          "→ 12 content angles",
          "→ 4-week calendar",
          "$ repurpose --master cut.mp4",
          "→ 9:16 cut · captions · title drafts",
          "✓ ready for human review"
        ]
      },
      details: [
        { label: "What I build", text: "Small, purpose-built tools that remove repetitive work: content repurposing flows, brief-to-calendar helpers, prompt libraries and publishing-prep automations." },
        { label: "How it works", text: "Start with the boring bottleneck, automate only that step, and keep a human approval point before anything goes live." },
        { label: "Tools I work with", text: "Claude Code, OpenCode, vibe coding, APIs, MCP video generation and everyday automation scripts." }
      ],
      note: "Illustrative workflow — a look at the kind of automation I build, not a live terminal session.",
      tags: ["Custom Tools", "Workflow Automation", "Vibe Coding", "Prompt Systems"]
    }
  ],

  videos: [
    {"id": "v32", "type": "video", "title": "Warren Buffett's Real Secret?", "category": "AI & Motion", "format": "longform", "duration": "8:17", "thumb": "assets/img/thumbs/work-32.webp", "video": "https://www.youtube.com/embed/WPdgeImTnso", "external": "https://www.youtube.com/watch?v=WPdgeImTnso", "source": "YouTube", "client": "Nas Digital Growth", "description": "An eight-minute finance documentary for Nas Digital Growth that unpacks Warren Buffett’s real edge — compounding, patience and time — and why most of his wealth arrived after 50.", "tags": ["AI & Motion", "Finance", "Documentary", "YouTube"], "featured": true},
    {"id": "v33", "type": "video", "title": "Google AI Researcher Quits Over 'AI Chernobyl' Fears: Are You Ready?", "category": "AI & Motion", "format": "longform", "duration": "7:49", "thumb": "assets/img/thumbs/work-33.webp", "video": "https://www.youtube.com/embed/Fatj4JsNXpg", "external": "https://www.youtube.com/watch?v=Fatj4JsNXpg", "source": "YouTube", "client": "Nas Digital Growth", "description": "A fast-turnaround AI explainer for Nas Digital Growth that reads a Google researcher’s “AI Chernobyl” warning — and what it could mean for money, jobs and daily life.", "tags": ["AI & Motion", "AI", "Finance", "YouTube"], "featured": true},
    {"id": "v34", "type": "video", "title": "Don't Buy Gold", "category": "AI & Motion", "format": "longform", "duration": "8:12", "thumb": "assets/img/thumbs/work-34.webp", "video": "https://www.youtube.com/embed/2joc84fXJqk", "external": "https://www.youtube.com/watch?v=2joc84fXJqk", "source": "YouTube", "client": "Nas Digital Growth", "description": "A finance explainer for Nas Digital Growth that breaks down falling gold prices, a rising dollar and the lesson from Britain’s 1999 gold sale.", "tags": ["AI & Motion", "Finance", "Markets", "YouTube"], "featured": true},
    {"id": "v35", "type": "video", "title": "Living With Your Parents at 30: Failure or Financial Advantage?", "category": "AI & Motion", "format": "longform", "duration": "8:09", "thumb": "assets/img/thumbs/work-35.webp", "video": "https://www.youtube.com/embed/Tz6-564SjGQ", "external": "https://www.youtube.com/watch?v=Tz6-564SjGQ", "source": "YouTube", "client": "Nas Digital Growth", "description": "A personal-finance breakdown for Nas Digital Growth that reframes living at home at 30 as a numbers decision — not a verdict.", "tags": ["AI & Motion", "Personal Finance", "Housing", "YouTube"], "featured": true},
    {"id": "v36", "type": "video", "title": "How to Make a Budget for 2027?", "category": "AI & Motion", "format": "longform", "duration": "8:00", "thumb": "assets/img/thumbs/work-36.webp", "video": "https://www.youtube.com/embed/fFJY27R8Y9g", "external": "https://www.youtube.com/watch?v=fFJY27R8Y9g", "source": "YouTube", "client": "Nas Digital Growth", "description": "A practical budgeting explainer for Nas Digital Growth that turns a 2027 budget into a plan for saving, goals and a stronger financial year.", "tags": ["AI & Motion", "Personal Finance", "Budgeting", "YouTube"], "featured": true},
    {"id": "v37", "type": "video", "title": "The Psychology of Free: Why You Keep Getting Scammed", "category": "AI & Motion", "format": "longform", "duration": "7:42", "thumb": "assets/img/thumbs/work-37.webp", "video": "https://www.youtube.com/embed/nNDr_x_JwoY", "external": "https://www.youtube.com/watch?v=nNDr_x_JwoY", "source": "YouTube", "client": "Nas Digital Growth", "description": "A consumer-psychology explainer for Nas Digital Growth that opens with Hoover’s 1992 free-flights fiasco and unpacks why “free” keeps costing us.", "tags": ["AI & Motion", "Consumer Psychology", "Finance", "YouTube"], "featured": true},
    {"id": "v38", "type": "video", "title": "Ruqyah Red Flags: When to Walk Away", "category": "AI & Motion", "format": "vertical", "duration": "", "thumb": "assets/img/thumbs/work-38.webp", "video": "https://www.instagram.com/reel/DhVpttsy4qE/embed/", "external": "https://www.instagram.com/reel/DhVpttsy4qE/", "source": "Instagram", "client": "Insights & Deen", "description": "A vertical reminder reel for Insights & Deen on choosing who to trust for ruqyah — three questions to ask before sitting with anyone, and a clear reminder that seeking treatment and trusting Allah go together.", "tags": ["Instagram", "Reel", "Islamic Reminder", "Motion Graphics"], "featured": true},
    {"id": "v39", "type": "video", "title": "Dhikr Between Two Red Lights", "category": "AI & Motion", "format": "vertical", "duration": "", "thumb": "assets/img/thumbs/work-39.webp", "video": "https://www.instagram.com/reel/DhQkvpESvsF/embed/", "external": "https://www.instagram.com/reel/DhQkvpESvsF/", "source": "Instagram", "client": "Insights & Deen", "description": "A calm vertical reminder reel for Insights & Deen that makes dhikr fit an ordinary day — between two red lights, after Fajr or while the kettle boils.", "tags": ["Instagram", "Reel", "Dhikr", "Motion Graphics"], "featured": true},
    {"id": "v01", "type": "video", "title": "Start Your Canada Journey", "category": "Talking Head", "format": "vertical", "duration": "0:31", "thumb": "assets/img/thumbs/work-01.webp", "video": "https://player.vimeo.com/video/1216387789?h=81a7d9159f", "external": "https://vimeo.com/1216387789/81a7d9159f", "source": "Vimeo", "client": "", "description": "A 30-second talking-head reel that turns a vague dream of studying in Canada into one clear first step — built with punchy captions and a single CTA.", "tags": ["Talking Head", "Study Abroad", "Reels"], "featured": true},
    {"id": "v02", "type": "video", "title": "Complete Your Master's Degree for 8–15 Lakh", "category": "Talking Head", "format": "vertical", "duration": "0:32", "thumb": "assets/img/thumbs/work-02.webp", "video": "https://player.vimeo.com/video/1216387788?h=b3366e2059", "external": "https://vimeo.com/1216387788/b3366e2059", "source": "Vimeo", "client": "", "description": "A fast, caption-led explainer reel that frames the cost and path to a master's degree abroad in under 35 seconds.", "tags": ["Talking Head", "Study Abroad", "Explainer"], "featured": false},
    {"id": "v03", "type": "video", "title": "Student Visa Q&A in Bangla", "category": "Talking Head", "format": "vertical", "duration": "0:19", "thumb": "assets/img/thumbs/work-03.webp", "video": "https://player.vimeo.com/video/1216388365?h=944154e288", "external": "https://vimeo.com/1216388365/944154e288", "source": "Vimeo", "client": "", "description": "Short-form advice for prospective students, delivered straight to camera with clean on-screen context.", "tags": ["Talking Head", "Q&A", "Short-form"], "featured": false},
    {"id": "v04", "type": "video", "title": "Free Canada Assessment", "category": "Talking Head", "format": "vertical", "duration": "0:33", "thumb": "assets/img/thumbs/work-04.webp", "video": "https://player.vimeo.com/video/1216387787?h=f32d7607fa", "external": "https://vimeo.com/1216387787/f32d7607fa", "source": "Vimeo", "client": "", "description": "A lead-generating study-abroad reel with a clear promise, simple visual hierarchy and an immediate call to action.", "tags": ["Talking Head", "Lead Generation", "Reels"], "featured": false},
    {"id": "v05", "type": "video", "title": "Born & Raised", "category": "Talking Head", "format": "longform", "duration": "4:02", "thumb": "assets/img/thumbs/work-05.webp", "video": "https://player.vimeo.com/video/1216384510?h=db18ad8309", "external": "https://vimeo.com/1216384510/db18ad8309", "source": "Vimeo", "client": "", "description": "A long-form talking-head conversation edited for pace, personality and retention — proof that a simple setup can carry a story.", "tags": ["Talking Head", "Interview", "Long-form"], "featured": true},
    {"id": "v06", "type": "video", "title": "About Mountaineering", "category": "Talking Head", "format": "longform", "duration": "14:51", "thumb": "assets/img/thumbs/work-06.webp", "video": "https://player.vimeo.com/video/1216383385?h=ad89c382f7", "external": "https://vimeo.com/1216383385/ad89c382f7", "source": "Vimeo", "client": "", "description": "A 15-minute conversational episode with a cinematic B-roll opening, edited down from a longer sitting.", "tags": ["Talking Head", "Storytelling", "Long-form"], "featured": false},
    {"id": "v07", "type": "video", "title": "Australia Visa 2026: Fact vs Myth", "category": "AI & Motion", "format": "vertical", "duration": "0:38", "thumb": "assets/img/thumbs/work-07.webp", "video": "https://player.vimeo.com/video/1144863984?h=eea941d52e", "external": "https://vimeo.com/1144863984/eea941d52e", "source": "Vimeo", "client": "", "description": "A motion-led vertical explainer that separates Australia visa facts from rumours with bold typography and a clean narrative arc.", "tags": ["AI & Motion", "Explainer", "Typography"], "featured": true},
    {"id": "v08", "type": "video", "title": "School Alternative — Campus Story", "category": "AI & Motion", "format": "vertical", "duration": "0:22", "thumb": "assets/img/thumbs/work-08.webp", "video": "https://player.vimeo.com/video/1144854996?h=123e3ccf1d", "external": "https://vimeo.com/1144854996/123e3ccf1d", "source": "Vimeo", "client": "School Alternative", "description": "A quick vertical brand piece using archival textures, map visuals and typographic overlays to introduce an alternative school.", "tags": ["AI & Motion", "Education", "Brand"], "featured": false},
    {"id": "v09", "type": "video", "title": "Study Abroad 101", "category": "AI & Motion", "format": "vertical", "duration": "0:15", "thumb": "assets/img/thumbs/work-09.webp", "video": "https://player.vimeo.com/video/1144853445?h=5fea8672d1", "external": "https://vimeo.com/1144853445/5fea8672d1", "source": "Vimeo", "client": "", "description": "A 15-second text-led motion reel that promotes an overseas education service with a strong point of view.", "tags": ["AI & Motion", "Motion Graphics", "Short-form"], "featured": false},
    {"id": "v10", "type": "video", "title": "The Pain Cycle", "category": "AI & Motion", "format": "vertical", "duration": "0:52", "thumb": "assets/img/thumbs/work-10.webp", "video": "https://player.vimeo.com/video/1216511622?h=2557bff373", "external": "https://vimeo.com/1216511622/2557bff373", "source": "Vimeo", "client": "", "description": "A faceless motion explainer that maps a customer pain point as a visual cycle, ending with the brand as the way out.", "tags": ["AI & Motion", "Faceless", "Explainer"], "featured": false},
    {"id": "v11", "type": "video", "title": "Financial Documents", "category": "Talking Head", "format": "square", "duration": "0:57", "thumb": "assets/img/thumbs/work-11.webp", "video": "https://player.vimeo.com/video/1145371344?h=9fe3410adf", "external": "https://vimeo.com/1145371344/9fe3410adf", "source": "Vimeo", "client": "", "description": "An admission-finance explainer that turns a dry document checklist into a visual story with on-screen typography and a human anchor.", "tags": ["Talking Head", "Finance", "Explainer"], "featured": true},
    {"id": "v12", "type": "video", "title": "Tea Brand Educational Cut", "category": "AI & Motion", "format": "square", "duration": "0:08", "thumb": "assets/img/thumbs/work-12.webp", "video": "https://player.vimeo.com/video/1144819380?h=a9095192c9", "external": "https://vimeo.com/1144819380/a9095192c9", "source": "Vimeo", "client": "", "description": "A short square social cut that pairs a product hero shot with Bengali typography and a simple why-it-matters prompt.", "tags": ["AI & Motion", "FMCG", "Square"], "featured": false},
    {"id": "v13", "type": "video", "title": "Tripnow — Swapno Gulo Hok Sotti", "category": "AI & Motion", "format": "square", "duration": "0:06", "thumb": "assets/img/thumbs/work-13.webp", "video": "https://player.vimeo.com/video/1144810823?h=0fa45be90e", "external": "https://vimeo.com/1144810823/0fa45be90e", "source": "Vimeo", "client": "Tripnow", "description": "A 6-second travel campaign cut that turns a suitcase, skyline and signpost into an instant holiday feeling.", "tags": ["AI & Motion", "Travel", "Campaign"], "featured": false},
    {"id": "v14", "type": "video", "title": "Cox's Bazar — Zatra 360°", "category": "AI & Motion", "format": "square", "duration": "0:07", "thumb": "assets/img/thumbs/work-14.webp", "video": "https://player.vimeo.com/video/1144803237?h=fa7d206613", "external": "https://vimeo.com/1144803237/fa7d206613", "source": "Vimeo", "client": "Zatra 360°", "description": "A destination promo for Zatra 360° using a clean road-to-beach split, bold Bangla type and a clear travel CTA.", "tags": ["AI & Motion", "Travel", "Typography"], "featured": true},
    {"id": "v15", "type": "video", "title": "September 2025 Intake — You Can Plan For It", "category": "AI & Motion", "format": "square", "duration": "0:12", "thumb": "assets/img/thumbs/work-15.webp", "video": "https://player.vimeo.com/video/1144797739?h=b37db42a70", "external": "https://vimeo.com/1144797739/b37db42a70", "source": "Vimeo", "client": "", "description": "A typographic intake campaign that turns a deadline into a simple, confident plan.", "tags": ["AI & Motion", "Education", "Typography"], "featured": false},
    {"id": "v16", "type": "video", "title": "Where Does Your Tea Come From?", "category": "Talking Head", "format": "square", "duration": "4:54", "thumb": "assets/img/thumbs/work-16.webp", "video": "https://player.vimeo.com/video/1144771895?h=a950128e9b", "external": "https://vimeo.com/1144771895/a950128e9b", "source": "Vimeo", "client": "Rajdhani Tea Bangladesh", "description": "A nearly five-minute brand explainer that traces tea from garden to cup, edited for clarity and curiosity.", "tags": ["Talking Head", "Brand Story", "FMCG"], "featured": false},
    {"id": "v17", "type": "video", "title": "Rejection to Redemption", "category": "Talking Head", "format": "square", "duration": "0:28", "thumb": "assets/img/thumbs/work-17.webp", "video": "https://player.vimeo.com/video/1144765233?h=111bd6a0d0", "external": "https://vimeo.com/1144765233/111bd6a0d0", "source": "Vimeo", "client": "", "description": "A study-abroad motivational cut built around a bold 'Rejected' visual and a second-act turnaround.", "tags": ["Talking Head", "Motivation", "Square"], "featured": false},
    {"id": "v18", "type": "video", "title": "All University Spot Admission — Malaysia", "category": "Talking Head", "format": "square", "duration": "1:23", "thumb": "assets/img/thumbs/work-18.webp", "video": "https://player.vimeo.com/video/1144759500?h=53e2a7a323", "external": "https://vimeo.com/1144759500/53e2a7a323", "source": "Vimeo", "client": "", "description": "An urgent admission announcement that balances a human presenter, a clear location hook and a single action.", "tags": ["Talking Head", "Admissions", "Campaign"], "featured": true},
    {"id": "v19", "type": "video", "title": "Malaysia: Dream or Reality?", "category": "Talking Head", "format": "longform", "duration": "2:20", "thumb": "assets/img/thumbs/work-19.webp", "video": "https://player.vimeo.com/video/1145362190?h=70b36b5e81", "external": "https://vimeo.com/1145362190/70b36b5e81", "source": "Vimeo", "client": "", "description": "A longer-form talking-head piece weighing the promise and the reality of studying in Malaysia.", "tags": ["Talking Head", "Study Abroad", "Long-form"], "featured": false},
    {"id": "v20", "type": "video", "title": "Bridge of Connection — Cinematic Story", "category": "Cinematic & Docs", "format": "longform", "duration": "1:08", "thumb": "assets/img/thumbs/work-20.webp", "video": "https://player.vimeo.com/video/1147215955?h=5989a62be5", "external": "https://vimeo.com/1147215955/5989a62be5", "source": "Vimeo", "client": "", "description": "A short cinematic documentary that uses scale, symmetry and sound to turn infrastructure into feeling.", "tags": ["Cinematic", "Documentary", "Infrastructure"], "featured": true},
    {"id": "v21", "type": "video", "title": "Lalakhal: The Many Shades of Emerald", "category": "Cinematic & Docs", "format": "longform", "duration": "", "thumb": "assets/img/thumbs/work-21.webp", "video": "https://www.youtube.com/embed/6IZMDc0CCiM", "external": "https://www.youtube.com/watch?v=6IZMDc0CCiM", "source": "YouTube", "client": "Somogro Bangladesh", "description": "A travel documentary for Somogro Bangladesh following the water, tea gardens and quiet rhythm of Lalakhal.", "tags": ["Cinematic", "Travel", "Documentary"], "featured": true},
    {"id": "v22", "type": "video", "title": "Azim-Hakim School & College: A Legacy of Learning", "category": "Cinematic & Docs", "format": "longform", "duration": "", "thumb": "assets/img/thumbs/work-22.webp", "video": "https://www.youtube.com/embed/spvKLbvCTCg", "external": "https://www.youtube.com/watch?v=spvKLbvCTCg", "source": "YouTube", "client": "Somogro Bangladesh", "description": "An institutional documentary that turns a school's history, people and campus into a proud, forward-looking story.", "tags": ["Cinematic", "Education", "Documentary"], "featured": false},
    {"id": "v23", "type": "video", "title": "Char Lakshya Sirajul Munir Gausia Dakhil Madrasah", "category": "Cinematic & Docs", "format": "longform", "duration": "", "thumb": "assets/img/thumbs/work-23.webp", "video": "https://www.youtube.com/embed/F4j4bS6xVkk", "external": "https://www.youtube.com/watch?v=F4j4bS6xVkk", "source": "YouTube", "client": "Somogro Bangladesh", "description": "A heritage film that follows a madrasah's campus and community, balancing tradition with momentum.", "tags": ["Cinematic", "Heritage", "Documentary"], "featured": false},
    {"id": "v24", "type": "video", "title": "Radhuli Bhubanmohini Girls' School", "category": "Cinematic & Docs", "format": "longform", "duration": "", "thumb": "assets/img/thumbs/work-24.webp", "video": "https://www.youtube.com/embed/Uw7qTJjEsA8", "external": "https://www.youtube.com/watch?v=Uw7qTJjEsA8", "source": "YouTube", "client": "Somogro Bangladesh", "description": "A documentary short on a historic girls' school — described in the film as East Bengal's first centre for women's education.", "tags": ["Cinematic", "Education", "Heritage"], "featured": false},
    {"id": "v25", "type": "video", "title": "Youth's Voice Project — Chauna Piyaju", "category": "Cinematic & Docs", "format": "longform", "duration": "", "thumb": "assets/img/thumbs/work-25.webp", "video": "https://www.youtube.com/embed/-XdFRn2jH0Q", "external": "https://www.youtube.com/watch?v=-XdFRn2jH0Q", "source": "YouTube", "client": "Youth Worldwide Foundation", "description": "A community storytelling film for the Youth's Voice Project, centring children's voices, play and possibility.", "tags": ["Cinematic", "Community", "Impact"], "featured": false},
    {"id": "v28", "type": "video", "title": "5 Rules for Financial Survival and Wealth Building", "category": "AI & Motion", "format": "longform", "duration": "", "thumb": "assets/img/thumbs/work-28.webp", "video": "https://www.youtube.com/embed/2RwaRTIPBog", "external": "https://www.youtube.com/watch?v=2RwaRTIPBog", "source": "YouTube", "client": "Nas Digital Growth", "description": "A listicle-style finance video with strong visual metaphors and tight pacing designed to hold attention on YouTube.", "tags": ["AI & Motion", "Finance", "YouTube"], "featured": false},
    {"id": "v31", "type": "video", "title": "Trump vs Chevron: The President's Trap That Could Shake the Oil Industry", "category": "AI & Motion", "format": "longform", "duration": "", "thumb": "assets/img/thumbs/work-31.webp", "video": "https://www.youtube.com/embed/zjgwrs9-Q0M", "external": "https://www.youtube.com/watch?v=zjgwrs9-Q0M", "source": "YouTube", "client": "Nas Digital Growth", "description": "A geopolitical finance breakdown using high-contrast headlines, map graphics and a clear cause-and-effect structure.", "tags": ["AI & Motion", "Finance", "Geopolitics"], "featured": false},
  ],

  videoCategories: ["Talking Head", "Cinematic & Docs", "AI & Motion"]
};

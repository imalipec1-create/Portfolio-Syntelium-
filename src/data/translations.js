export const translations = {
  en: {
    nav: {
      home: 'Home',
      about: 'About',
      expertise: 'Expertise',
      portfolio: 'Portfolio',
      technologies: 'Technologies',
      process: 'Our Process',
      contact: 'Contact',
      letsTalk: "Let's Talk",
      presentationMode: 'Presentation Mode',
      offlineBadge: 'Offline Exhibition Mode',
      onlineBadge: 'Online Ready',
    },
    hero: {
      eyebrow: 'GLOBAL TECHNOLOGY & DIGITAL SOLUTIONS',
      headline: 'Engineering the Future of Digital Innovation.',
      description:
        'Syntelium Technologies delivers intelligent software, scalable digital platforms, and AI-powered solutions designed to help businesses innovate, grow, and compete in a rapidly evolving digital world.',
      primaryCta: 'Explore Our Work',
      secondaryCta: 'Discuss Your Project',
      pillars: [
        'USA Registered Company',
        'Global Technology Solutions',
        'International Client Focus',
      ],
      exhibitionTag: 'Dubai International Technology Exhibition Portfolio',
      scrollHint: 'Scroll to explore capabilities & live systems',
    },
    about: {
      eyebrow: 'ABOUT SYNTELIUM TECHNOLOGIES',
      title: 'Engineering Intelligent Platforms for Global Businesses',
      subtitle:
        'A technology-driven engineering partner combining modern software architecture, artificial intelligence, and business-focused digital strategy.',
      cards: {
        whoWeAre: {
          title: 'Who We Are',
          body: 'Syntelium Technologies is a USA-registered software engineering and digital solutions company dedicated to building reliable web platforms, custom business software, and AI-enabled systems for international organizations.',
        },
        mission: {
          title: 'Our Mission',
          body: 'To empower growing enterprises and emerging ventures with scalable, maintainable software and intelligent automation that solve tangible operational and commercial challenges.',
        },
        vision: {
          title: 'Our Vision',
          body: 'To stand as a trusted global engineering partner recognized for technical clarity, security-conscious design, and measurable digital transformation across regional and international markets.',
        },
        globalApproach: {
          title: 'Our Global Approach',
          body: 'Operating across time zones with structured remote engineering workflows, transparent milestone tracking, and bilingual English/Arabic digital readiness for GCC and international clients.',
        },
        innovationQuality: {
          title: 'Innovation & Quality',
          body: 'We pair modern frameworks—React, Node.js, TypeScript, and AI integrations—with disciplined QA testing, offline-capable design where needed, and clean code architecture.',
        },
        clientFocused: {
          title: 'Client-Focused Development',
          body: 'Every engagement begins with understanding your exact operational context—avoiding bloated complexity and delivering software aligned with real business priorities.',
        },
      },
      marketsTitle: 'International Target Markets',
      marketsSubtitle: 'Regions Actively Served & Targeted for Partnerships',
      registrationBadge: 'Corporate Registration vs. Target Markets',
    },
    expertise: {
      eyebrow: 'OUR EXPERTISE',
      title: 'End-to-End Engineering & Digital Growth Capabilities',
      subtitle:
        'Nine specialized practice areas spanning custom software, web applications, AI automation, and measurable digital acquisition.',
      exploreCta: 'Explore Solution',
      capabilitiesLabel: 'Key Capabilities',
    },
    portfolio: {
      eyebrow: 'FEATURED PROJECTS',
      title: 'Proven Systems, Live Platforms & Concept Demonstrations',
      subtitle:
        'Inspect our ongoing RFID POS engineering, live client deployment, web application builds, and e-commerce demonstrations.',
      viewCaseStudy: 'View Case Study',
      liveDemo: 'Live Demo',
      offlineNotice: 'Internet required for external live demo',
      demoUnavailable: 'Exhibition Local Case Study',
      technologiesLabel: 'Technologies',
      keyFeaturesLabel: 'Key Features',
      implementedLabel: 'Implemented Modules',
      plannedLabel: 'Planned Roadmap',
      screenshotPendingTitle: 'Real Project Screenshot Slot',
      screenshotPendingHint: 'Place local screenshot at:',
      noProjectsInCategory: 'No projects match this category filter yet.',
    },
    caseStudy: {
      backToPortfolio: 'Back to Portfolio',
      overview: 'Project Overview',
      businessProblem: 'Business Problem',
      proposedSolution: 'Proposed Solution',
      objectives: 'Project Objectives',
      features: 'Key Features & Capabilities',
      techStack: 'Technology Stack',
      gallery: 'Project Screenshots Gallery',
      status: 'Development Status',
      liveDemo: 'Open Live Demonstration',
      requestSimilar: 'Request a Similar Solution',
      offlineWarning: 'Offline Mode Active — External demo links require an active internet connection.',
      notFoundTitle: 'Case Study Not Found',
      notFoundBody: 'The requested project case study could not be located.',
    },
    ai: {
      eyebrow: 'AI & INTELLIGENT SOLUTIONS',
      title: 'Practical Artificial Intelligence & Automation Architecture',
      subtitle:
        'Conceptual and production-ready AI systems designed to streamline customer interaction, internal workflows, and decision support.',
      demoBadge: 'Conceptual Demonstration (Interactive Demo)',
      capabilities: [
        {
          id: 'chatbots',
          title: 'AI Chatbots',
          desc: 'Context-aware conversational assistants for product discovery, FAQ resolution, and multi-language lead capture.',
        },
        {
          id: 'voice',
          title: 'AI Voice Assistants',
          desc: 'Automated voice interaction agents capable of handling inbound inquiries, routing requests, and booking appointments.',
        },
        {
          id: 'bpa',
          title: 'Business Process Automation',
          desc: 'Eliminating repetitive manual data entry and multi-system handoffs with reliable rule-based and AI-assisted pipelines.',
        },
        {
          id: 'support',
          title: 'Intelligent Customer Support',
          desc: 'Instant ticket triage, structured response drafting, and 24/7 first-line customer assistance.',
        },
        {
          id: 'workflow',
          title: 'Workflow Automation',
          desc: 'Connecting forms, CRMs, notifications, and reporting pipelines via REST APIs and webhook triggers.',
        },
        {
          id: 'integration',
          title: 'AI Integration',
          desc: 'Embedding LLM reasoning, document search, and smart recommendations directly into existing web and software platforms.',
        },
      ],
      interactiveTitle: 'Interactive Exhibition AI Workflow Simulator',
      interactiveSubtitle:
        'Labeled Conceptual Demonstration — Test sample prompts offline to preview how Syntelium structures AI support and automation flows.',
      scenarios: [
        {
          id: 'support',
          label: 'Intelligent Support Bot',
          prompt: 'How does Syntelium handle RFID POS operations if venue Wi-Fi drops?',
          response:
            'Conceptual Demo Response: Our RFID POS architecture buffers wallet lookups and tap events locally with duplicate-tap sequence checks, ensuring uninterrupted floor play and clean reconciliation once connectivity resumes.',
          pipeline: ['Intent Detection', 'Policy Retrieval', 'Technical Response', 'Lead Escalation Ready'],
        },
        {
          id: 'voice',
          label: 'AI Voice Booking Agent',
          prompt: 'Book an exhibition technical consultation for Dubai team tomorrow at 2 PM.',
          response:
            'Conceptual Demo Response: Consultation slot identified for 14:00 GST. Capturing company name, service scope (AI / Custom Software), and syncing confirmation via Email & WhatsApp workflow.',
          pipeline: ['Speech-to-Intent', 'Slot Verification', 'CRM Webhook', 'Confirmation Dispatch'],
        },
        {
          id: 'workflow',
          label: 'Business Workflow Automation',
          prompt: 'Route incoming Arabic/English exhibition leads to engineering estimation.',
          response:
            'Conceptual Demo Response: Lead normalized into structured JSON (Country, Budget Band, Required Service), tagged by priority, and dispatched to the solution architect queue automatically.',
          pipeline: ['Form Ingestion', 'Bilingual Tagging', 'Service Classification', 'Architect Notification'],
        },
      ],
    },
    technologies: {
      eyebrow: 'TECHNOLOGIES WE USE',
      title: 'Modern, Proven & Maintainable Engineering Stack',
      subtitle:
        'Verified core technologies powering Syntelium Technologies software, web platforms, databases, and AI integrations.',
    },
    process: {
      eyebrow: 'OUR DEVELOPMENT PROCESS',
      title: 'Structured Execution from Discovery to Long-Term Support',
      subtitle:
        'A transparent seven-stage engineering lifecycle engineered for predictability, quality assurance, and international collaboration.',
      deliverableLabel: 'Stage Output',
    },
    whyUs: {
      eyebrow: 'WHY CHOOSE SYNTELIUM TECHNOLOGIES',
      title: 'Built on Engineering Discipline & Commercial Clarity',
      subtitle:
        'Why international businesses partner with Syntelium Technologies for mission-critical digital initiatives.',
    },
    contact: {
      eyebrow: 'CONTACT & LEAD GENERATION',
      title: 'Start a Conversation About Your Next Digital Solution',
      subtitle:
        'Meeting us at the Dubai exhibition or connecting remotely? Share your project requirements below or connect directly.',
      form: {
        fullName: 'Full Name',
        companyName: 'Company Name',
        email: 'Email Address',
        phone: 'Phone Number',
        country: 'Country',
        service: 'Required Service',
        budget: 'Estimated Budget',
        description: 'Project Description',
        submit: 'Send Project Inquiry',
        sending: 'Sending Inquiry...',
        budgetOptions: [
          'Select estimated budget',
          'Under $5,000',
          '$5,000 – $15,000',
          '$15,000 – $35,000',
          '$35,000+',
          'To Be Discussed',
        ],
        validationError: 'Please correct the highlighted fields before sending your inquiry.',
        fieldErrors: {
          fullName: 'Please enter your full name (at least 2 characters).',
          email: 'Please enter a valid email address.',
          phone: 'Please enter a valid phone number (digits, spaces, +, - and brackets only).',
          service: 'Please select the service you require.',
          description: 'Please describe your project (at least 20 characters).',
        },
        unavailableError:
          'Online inquiries are temporarily unavailable. Please email us at info@synteliumtechnologies.com or contact us on WhatsApp below.',
        successMessage:
          'Thank you. Your inquiry has been transmitted to Syntelium Technologies. Our engineering team will respond shortly.',
        sendError:
          'Your inquiry could not be sent (offline or email service error). Please try again, or use Direct Email or WhatsApp below.',
        offlineError:
          'You appear to be offline. Please reconnect to the internet to send your inquiry, or use Direct Email below.',
      },
      directChannels: 'Direct Exhibition & Business Channels',
      whatsappBtn: 'WhatsApp Consultation',
      emailBtn: 'Email Directly',
      websiteBtn: 'Official Website',
      profileBtn: 'Download Company Profile',
      qrTitle: 'Scan for Official Website',
      qrCaption: 'Instant mobile access to synteliumtechnologies.com',
      socialTitle: 'Verified Digital Channels',
    },
    presentation: {
      exit: 'Exit Presentation',
      previous: 'Previous',
      next: 'Next',
      play: 'Auto-Play',
      pause: 'Pause',
      slideLabel: 'Slide',
      of: 'of',
      keyboardHint: 'Use ← → arrow keys to navigate • ESC to exit',
      offlineReady: 'Offline Exhibition Ready',
      slides: {
        introTitle: 'Engineering the Future of Digital Innovation.',
        introSubtitle: 'Global Technology & Digital Solutions — Dubai Exhibition Briefing',
        marketsTitle: 'Global Business Focus & Target Markets',
        expertiseTitle: 'Core Engineering & Digital Capabilities',
        projectsTitle: 'Featured Portfolio & Demonstrations',
        posTitle: 'Spotlight: Genzo Arena — RFID POS System',
        aiTitle: 'AI & Intelligent Automation Solutions',
        techTitle: 'Verified Technology Stack',
        processTitle: 'Seven-Stage Development Lifecycle',
        whyTitle: 'Why Partner with Syntelium Technologies',
        contactTitle: 'Connect with Syntelium Technologies',
      },
    },
    footer: {
      tagline:
        'USA-registered technology company delivering custom software, web platforms, RFID POS systems, and AI-powered business solutions.',
      quickLinks: 'Navigation',
      contact: 'Direct Contact',
      rights: 'Syntelium Technologies. All rights reserved.',
      exhibitionNote: 'Prepared for International Technology Exhibition — Dubai, UAE.',
    },
  },
};

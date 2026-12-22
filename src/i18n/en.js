// src/i18n/en.js
export default {
    nav: {
        about: "About",
        skills: "Skills",
        projects: "Projects",
        experience: "Experience",
        testimonial: "Recommendation",
        contact: "Contact",
    },
    hero: {
        greeting: "Hi, I'm",
        name: "Mihhail Zolotarjov",
        roles: ["Frontend / Full-Stack Developer", "React Engineer", "Interface Builder"],
        intro:
            "I build fast, polished web interfaces. Based in Tallinn, focused on React and modern frontend, with full-stack reach when a project needs it.",
        ctaWork: "See my work",
        ctaContact: "Get in touch",
        ctaResume: "Download CV",
    },
    about: {
        title: "About",
        eyebrow: "Who I am",
        bio:
            "I’m a frontend and full-stack developer from Tallinn, Estonia, currently studying Informatics at Tallinn University. I have been working commercially since 2020 and build fast, reliable, and user-friendly web applications — comfortable with authentication, API integration, and complex business workflows across both customer-facing and internal products. I started out building interfaces for online betting and gaming platforms, then moved into commercial product development at Erply, where I built the leave and inventory modules of the Hours24 workforce-management platform.",
        factsTitle: "Quick facts",
        factYears: "Experience",
        factYearsValue: "Since 2020",
        factCompany: "Most recently at",
        factLocation: "Based in",
        factStatus: "Status",
        factStatusValue: "Open to offers",
    },
    skills: {
        title: "Skills",
        eyebrow: "What I work with",
        frontend: "Frontend",
        backend: "Backend",
        tools: "Tools & more",
    },
    projects: {
        title: "Projects",
        eyebrow: "Selected work",
        privateLabel: "Private",
        demo: "Live demo",
        source: "Source",
        backend: "Backend",
        frontend: "Frontend",
        currentBadge: "Current",
        items: {
            hours: {
                tagline: "Workforce management and time tracking platform",
                description:
                    "A commercial workforce management platform I worked on from February 2025 to June 2026 at Hours OÜ (Erply group), in a team of three developers. My main work was two modules. Leave: requests, balances, and approvals, with configurable rules for accrual, carry-over, notice, limits, and rounding. Inventory (asset management): assignment, signed confirmation, returns, employee buyout, depreciation, and a dashboard. Both were later adopted by Erply for its own use. I also built the internal chat, notifications, and questionnaires.",
            },
            tallquiz: {
                tagline: "Quiz map of Tallinn's Old Town",
                description:
                    "A paid quiz on a 3D map of Tallinn's Old Town, built by two people as a university project. My part was the admin side: admin accounts with different rights, landmarks and images on the map, pagination, and statistics on users and answers.",
            },
            rendify: {
                tagline: "Peer-to-peer equipment rental marketplace",
                description:
                    "A team university project: people list their equipment for rent, book items by date, and chat with the owner. I worked mostly on the frontend: the item page with its booking calendar, the account page, creating and editing listings, drag-and-drop image upload, product filters, address suggestions, and the chat interface.",
            },
            tender: {
                tagline: "Platform for wholesale & distribution businesses",
                description:
                    "One system for trading companies that brings together products, inventory, orders, invoices, tenders, and suppliers. It started as a university project, and I have kept developing it with the help of AI tools. The site is live, but there are no customers yet: I am preparing it for launch. The backend is a Spring Boot REST API, the frontend is React with Vite and Tailwind CSS.",
            },
            "bib-keypet": {
                tagline: "A pet living in a round keychain with a screen",
                description:
                    "My extended version of the open-source project Pip-KeyPet by NovikovVisuals (github.com/NovikovVisuals/Pip-KeyPet), made with the help of AI (Claude Code). The character, its moods, the base firmware, the simulator, and the web panel come from the original. My version adds an Android app, updates over Bluetooth, weather, lists, alarms, calendar, notes, photos, new games, and an interface in three languages.",
            },
            koolbet: {
                tagline: "Sports betting and online casino platform",
                description:
                    "My first large commercial frontend project: a betting platform built with React 16 and Redux that I maintained at Build Game. I worked on account and settings pages, redesign tasks, mobile layouts, bug fixes, and payout receipt printing for different printer setups. I no longer work on it, and the source code is private.",
            },
            "crash-crash": {
                tagline: "Online casino platform built from scratch",
                description:
                    "An online casino whose whole frontend I built alone in about four months at Build Game: game integration, authentication, deposits, withdrawals, referral links, and Google Analytics. The project is no longer active, and the code is private.",
            },
            portfolio: {
                tagline: "Personal website",
                description:
                    "This site: my projects and experience, built with React, Vite, and Tailwind CSS, in Estonian, English, and Russian, with light and dark themes.",
            },
        },
    },
    experience: {
        title: "Experience",
        eyebrow: "Where I've worked",
        current: "Current",
        exp_erply_role: "Frontend Developer",
        exp_erply_desc:
            "Built core modules of the Hours24 workforce-management platform at Hours OÜ (Erply group), in a team of three developers: above all leave management and inventory (asset management), as well as the internal chat, notifications and questionnaires. Worked with GoERP, Erply's Go-based server-side rendering, and wrote SQL queries and automations that ran on schedules or user actions.",
        exp_build_game_role: "Frontend Developer",
        exp_build_game_desc:
            "My first years as a developer, building and maintaining frontend interfaces for commercial online betting and gaming platforms. Built account and settings pages and authentication flows, integrated REST APIs and payment functionality, improved responsive and mobile usability, and handled debugging, redesigns, and printable payout-check flows for different printer setups.",
    },
    testimonial: {
        title: "Recommendation",
        eyebrow: "What people say",
        quote:
            "Mihhail was a great help in developing the Hours24 platform and developed several important modules from start to finish, including the asset management module, the internal chat module, the notifications and questionnaires module, and the leave accounting and requests module. He coped with all his tasks very well and the work he did was of high quality.",
        role: "Chairman",
    },
    contact: {
        title: "Let's talk",
        eyebrow: "Contact",
        subtitle:
            "I'm open to new opportunities. The fastest way to reach me is email — or find me on the links below.",
        copy: "Copy email",
        copied: "Copied!",
        emailLabel: "Email",
        githubLabel: "GitHub",
        linkedinLabel: "LinkedIn",
    },
    footer: {
        builtWith: "Built with React, Vite & Tailwind CSS",
        rights: "All rights reserved.",
    },
    a11y: {
        toggleTheme: "Toggle theme",
        switchLang: "Switch language",
        menu: "Menu",
        skip: "Skip to content",
    },
};

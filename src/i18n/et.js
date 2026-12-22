// src/i18n/et.js
export default {
    nav: {
        about: "Minust",
        skills: "Oskused",
        projects: "Projektid",
        experience: "Kogemus",
        testimonial: "Soovitus",
        contact: "Kontakt",
    },
    hero: {
        greeting: "Tere, olen",
        name: "Mihhail Zolotarjov",
        roles: ["Frontend- / full-stack-arendaja", "React arendaja", "Liideste looja"],
        intro:
            "Ehitan kiireid ja viimistletud veebiliideseid. Asun Tallinnas, keskendun Reactile ja kaasaegsele frontendile, vajadusel ka full-stack lahendustele.",
        ctaWork: "Vaata mu töid",
        ctaContact: "Võta ühendust",
        ctaResume: "Lae alla CV",
    },
    about: {
        title: "Minust",
        eyebrow: "Kes ma olen",
        bio:
            "Olen frontend- ja full-stack-arendaja Tallinnast, õpin Tallinna Ülikoolis informaatikat. Töötan arendajana alates 2020. aastast ja ehitan kiireid, töökindlaid ja kasutajasõbralikke veebirakendusi — tunnen end mugavalt autentimise, API integratsioonide ja keeruliste äriprotsessidega nii kliendile suunatud kui ka sisemistes toodetes. Alustasin liideste ehitamist online kihlveo- ja mänguplatvormidele ning liikusin seejärel kommertstoodete arendusse Erplys, kus ehitasin Hours24 tööjõu haldamise platvormi puhkuste ja inventari moodulid.",
        factsTitle: "Lühifaktid",
        factYears: "Kogemus",
        factYearsValue: "Alates 2020. aastast",
        factCompany: "Viimati",
        factLocation: "Asukoht",
        factStatus: "Staatus",
        factStatusValue: "Avatud pakkumistele",
    },
    skills: {
        title: "Oskused",
        eyebrow: "Millega töötan",
        frontend: "Frontend",
        backend: "Backend",
        tools: "Tööriistad ja muu",
    },
    projects: {
        title: "Projektid",
        eyebrow: "Valitud tööd",
        privateLabel: "Privaatne",
        demo: "Live demo",
        source: "Lähtekood",
        backend: "Backend",
        frontend: "Frontend",
        currentBadge: "Praegune",
        items: {
            hours: {
                tagline: "Tööjõu haldamise ja tööaja arvestuse platvorm",
                description:
                    "Kommertslik tööjõu haldamise platvorm, mille kallal töötasin 2025. aasta veebruarist 2026. aasta juunini ettevõttes Hours OÜ (Erply grupp) kolme arendaja meeskonnas. Minu põhitöö oli kaks moodulit. Puhkused: taotlused, jäägid ja kinnitamine koos seadistatavate reeglitega kogunemise, ülekandmise, etteteatamise, piirangute ja ümardamise jaoks. Inventar (varade haldus): väljastamine, allkirjaga kinnitamine, tagastamine, väljaost töötaja poolt, amortisatsioon ja ülevaatepaneel. Hiljem võttis Erply mõlemad moodulid ka ise kasutusele. Lisaks tegin sisevestluse, teated ja küsimustikud.",
            },
            tallquiz: {
                tagline: "Tallinna vanalinna viktoriinikaart",
                description:
                    "Tasuline viktoriin Tallinna vanalinna 3D-kaardil, kahekesi tehtud ülikooliprojekt. Minu osa oli administreerimine: erinevate õigustega administraatorikontod, kohad ja pildid kaardil, lehekülgedeks jaotamine ning kasutajate ja vastuste statistika.",
            },
            rendify: {
                tagline: "Inimeselt inimesele seadmete rendi platvorm",
                description:
                    "Meeskondlik ülikooliprojekt: inimesed panevad oma seadmed rendile, broneerivad neid kuupäevade järgi ja suhtlevad omanikuga vestluses. Tegelesin peamiselt frontendiga: toote leht koos broneerimiskalendriga, konto leht, kuulutuste loomine ja muutmine, piltide üleslaadimine lohistades, toodete filtrid, aadressisoovitused ja vestluse liides.",
            },
            tender: {
                tagline: "Platvorm hulgimüügi- ja jaotusettevõtetele",
                description:
                    "Üks süsteem kaubandusettevõtetele, mis koondab tooted, laoseisu, tellimused, arved, hanked ja tarnijad. See algas ülikooliprojektina ja olen seda edasi arendanud tehisaru tööriistade abil. Sait töötab, kuid kliente veel ei ole: valmistan seda käivitamiseks ette. Backend on Spring Booti REST API, frontend on React koos Vite'i ja Tailwind CSS-iga.",
            },
            "bib-keypet": {
                tagline: "Lemmikloom ümmarguses ekraaniga võtmehoidjas",
                description:
                    "Minu edasiarendus NovikovVisualsi avatud lähtekoodiga projektist Pip-KeyPet (github.com/NovikovVisuals/Pip-KeyPet), tehtud tehisaru (Claude Code) abil. Tegelane, tema meeleolud, püsivara põhi, simulaator ja veebipaneel on pärit originaalist. Minu versioon lisab Androidi rakenduse, uuendused Bluetoothi kaudu, ilma, nimekirjad, äratused, kalendri, märkmed, fotod, uued mängud ja kolmekeelse liidese.",
            },
            koolbet: {
                tagline: "Spordiennustuste ja online-kasiino platvorm",
                description:
                    "Minu esimene suur kommertslik frontend-projekt: React 16 ja Reduxiga ehitatud kihlveoplatvorm, mida hooldasin Build Game'is. Tegelesin konto- ja seadetelehtede, ümberkujundamise, mobiilivaadete, veaparanduste ja väljamaksetšekkide printimisega erinevatele printeritele. Ma ei tööta selle projektiga enam ja lähtekood on privaatne.",
            },
            "crash-crash": {
                tagline: "Nullist ehitatud online-kasiino platvorm",
                description:
                    "Online-kasiino, mille kogu frontendi ehitasin Build Game'is üksi umbes nelja kuuga: mängude integreerimine, autentimine, sissemaksed, väljamaksed, soovituslingid ja Google Analytics. Projekt ei ole enam aktiivne ja kood on privaatne.",
            },
            portfolio: {
                tagline: "Isiklik veebileht",
                description:
                    "See sait: minu projektid ja kogemus, ehitatud Reacti, Vite'i ja Tailwind CSS-iga, eesti, inglise ja vene keeles, heleda ja tumeda teemaga.",
            },
        },
    },
    experience: {
        title: "Kogemus",
        eyebrow: "Kus olen töötanud",
        current: "Praegune",
        exp_erply_role: "Frontend arendaja",
        exp_erply_desc:
            "Ehitasin ettevõttes Hours OÜ (Erply grupp) kolme arendaja meeskonnas Hours24 tööjõu haldamise platvormi põhimooduleid: eelkõige puhkuste haldus ja inventar (varade haldus), samuti sisevestlus, teated ja küsimustikud. Töötasin GoERP-iga, Erply Go-põhise serveripoolse renderdamisega, ning kirjutasin SQL päringuid ja automatiseeringuid, mis käivitusid ajakava või kasutaja tegevuse järgi.",
        exp_build_game_role: "Frontend arendaja",
        exp_build_game_desc:
            "Minu esimesed aastad arendajana — ehitasin ja hooldasin frontend liideseid kommertslikele online kihlveo- ja mänguplatvormidele. Ehitasin konto- ja seadetelehti ning autentimisvooge, integreerisin REST API-sid ja maksefunktsioone, parandasin responsiivset ja mobiilset kasutatavust ning tegelesin silumise, ümberkujundamise ja erinevatele printeritele mõeldud väljamaksete tšekkide trükkimise vootega.",
    },
    testimonial: {
        title: "Soovitus",
        eyebrow: "Mida öeldakse · tõlge inglise keelest",
        quote:
            "Mihhail oli Hours24 platvormi arendamisel suureks abiks ja arendas algusest lõpuni välja mitu olulist moodulit, sealhulgas varade haldamise mooduli, sisevestluse mooduli, teadete ja küsimustike mooduli ning puhkuste arvestuse ja taotluste mooduli. Ta sai kõigi oma ülesannetega väga hästi hakkama ja tema tehtud töö oli kvaliteetne.",
        role: "Esimees",
    },
    contact: {
        title: "Räägime",
        eyebrow: "Kontakt",
        subtitle:
            "Olen avatud uutele võimalustele. Kiireim viis minuni jõuda on e-post — või leia mind allolevatelt linkidelt.",
        copy: "Kopeeri e-post",
        copied: "Kopeeritud!",
        emailLabel: "E-post",
        githubLabel: "GitHub",
        linkedinLabel: "LinkedIn",
    },
    footer: {
        builtWith: "Tehtud Reacti, Vite ja Tailwind CSS-iga",
        rights: "Kõik õigused kaitstud.",
    },
    a11y: {
        toggleTheme: "Vaheta teemat",
        switchLang: "Vaheta keelt",
        menu: "Menüü",
        skip: "Liigu sisu juurde",
    },
};

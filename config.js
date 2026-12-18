// config.js
window.CONFIG = {
    GOOGLE_SHEET_CSV_URL: "https://docs.google.com/spreadsheets/d/e/2PACX-1vRuTdNc35_TVGa9i8fx7xoWAKdaTjoJqRP6xA5SC2_DY2IJEyPwKnY94ExK0NWRJWKTE_0eYXELOzjP/pub?gid=0&single=true&output=csv",
    GOOGLE_SHEET_MENTORS_CSV_URL: "https://docs.google.com/spreadsheets/d/e/2PACX-1vRuTdNc35_TVGa9i8fx7xoWAKdaTjoJqRP6xA5SC2_DY2IJEyPwKnY94ExK0NWRJWKTE_0eYXELOzjP/pub?gid=1950315993&single=true&output=csv", 
    GOOGLE_SHEET_NEWS_CSV_URL: "https://docs.google.com/spreadsheets/d/e/2PACX-1vRuTdNc35_TVGa9i8fx7xoWAKdaTjoJqRP6xA5SC2_DY2IJEyPwKnY94ExK0NWRJWKTE_0eYXELOzjP/pub?gid=2121637061&single=true&output=csv", 
    GOOGLE_SCRIPT_WEBAPP_URL: "https://script.google.com/macros/s/AKfycbwz2MfTB_oEiwbrfdWWzdZP4td0BuUG2ZbILnvMexVR7a6DQUyEm8QUFGCJPicF248F/exec",
    GOOGLE_SHEET_FAQ_CSV_URL: "https://docs.google.com/spreadsheets/d/e/2PACX-1vRuTdNc35_TVGa9i8fx7xoWAKdaTjoJqRP6xA5SC2_DY2IJEyPwKnY94ExK0NWRJWKTE_0eYXELOzjP/pub?gid=106884339&single=true&output=csv"
    
};

// Podrazumijevana pitanja (rezerva ako nema interneta ili linka)
window.DEFAULT_FAQ = [
    {
        id: 1,
        sr: {
            question: "Колико трају и колико коштају програми и радионице?",
            answer: "Трајање варира од једнодневних радионица до вишемјесечних програма. Захваљујући подршци пријатеља Центра, већина програма је бесплатна."
        },
        lat: {
            question: "Koliko traju i koliko koštaju programi i radionice?",
            answer: "Trajanje varira od jednodnevnih radionica do višemjesečnih programa. Zahvaljujući podršci prijatelja Centra, većina programa je besplatna."
        },
        en: {
            question: "What is the duration and cost of programs?",
            answer: "Durations range from single-day workshops to multi-month programs. Thanks to the support of Friends of NAUM, most programs are free of charge."
        }
    },
    {
        id: 2,
        sr: {
            question: "Како се врши селекција полазника?",
            answer: "Селекција се врши путем процјене интересовања, стандардизованих тестова способности и кратког разговора са тимом психолога Центра."
        },
        lat: {
            question: "Kako se vrši selekcija polaznika?",
            answer: "Selekcija se vrši putem procjene interesovanja, standardizovanih testova sposobnosti i kratkog razgovora sa timom psihologa Centra."
        },
        en: {
            question: "How is participant selection conducted?",
            answer: "Selection is conducted through interest assessments, standardized aptitude tests, and brief interviews with the Center's psychology team."
        }
    }
];

// 1. PROGRAMS, WORKSHOPS & ACTIVITIES (Separated by sectionType)
window.DEFAULT_PROGRAMS = [
    // --- Образовни програми ---
    {
        id: 1,
        sectionType: "education",
        areaType: "logic",
        ageGroup: "preschool",
        sr: {
            title: "Мала школа мишљења",
            age: "Предшколски",
            area: "Логика и филозофија",
            status: "Отворене пријаве",
            description: "Развој критичког мишљења, логичког закључивања и радозналости кроз сократски дијалог и игре."
        },
        lat: {
            title: "Mala škola mišljenja",
            age: "Predškolski",
            area: "Logika i filozofija",
            status: "Otvorene prijave",
            description: "Razvoj kritičkog mišljenja, logičkog zaključivanja i radoznalosti kroz sokratski dijalog i igre."
        },
        en: {
            title: "Little School of Thought",
            age: "Preschool",
            area: "Logic & Philosophy",
            status: "Applications Open",
            description: "Fostering critical thinking, reasoning, and dialogue in young children through playful inquiry."
        }
    },
    {
        id: 2,
        sectionType: "education",
        areaType: "stem",
        ageGroup: "primary",
        sr: {
            title: "Млади математичари",
            age: "Основна школа",
            area: "STEM",
            status: "Попуњено",
            description: "Напредна математика, теорија бројева и нестандардни такмичарски задаци за талентоване основце."
        },
        lat: {
            title: "Mladi matematičari",
            age: "Osnovna škola",
            area: "STEM",
            status: "Popunjeno",
            description: "Napredna matematika, teorija brojeva i nestandardni takmičarski zadaci za talentovane osnovce."
        },
        en: {
            title: "Young Mathematicians",
            age: "Primary School",
            area: "STEM",
            status: "Full / Closed",
            description: "Advanced conceptual mathematics, number theory, and olympiad problem-solving."
        }
    },
    {
        id: 3,
        sectionType: "education",
        areaType: "stem",
        ageGroup: "primary",
        sr: {
            title: "Роботика и вештачка интелигенција",
            age: "Основна школа",
            area: "STEM",
            status: "Отворене пријаве",
            description: "Програмирање паметних система, сензора и микроконтролера уз упознавање са концептима АИ."
        },
        lat: {
            title: "Robotika i veštačka inteligencija",
            age: "Osnovna škola",
            area: "STEM",
            status: "Otvorene prijave",
            description: "Programiranje pametnih sistema, senzora i mikrokontrolera uz upoznavanje sa konceptima AI."
        },
        en: {
            title: "Robotics & Artificial Intelligence",
            age: "Primary School",
            area: "STEM",
            status: "Applications Open",
            description: "Coding smart systems, microcontrollers, robotics, and learning foundational AI concepts."
        }
    },

    // --- Радионице ---
    {
        id: 4,
        sectionType: "workshop",
        areaType: "arts",
        ageGroup: "secondary",
        sr: {
            title: "Креативно писање и новинарство",
            age: "Средња школа",
            area: "Умјетност",
            status: "Отворене пријаве",
            description: "Интензивна радионица наратива, стилистике, есејистике и истраживачког новинарства."
        },
        lat: {
            title: "Kreativno pisanje i novinarstvo",
            age: "Srednja škola",
            area: "Umjetnost",
            status: "Otvorene prijave",
            description: "Intenzivna radionica narativa, stilistike, esejistike i istraživačkog novinarstva."
        },
        en: {
            title: "Creative Writing & Journalism",
            age: "High School",
            area: "Arts & Humanities",
            status: "Applications Open",
            description: "Intensive workshop exploring narrative craft, essay writing, rhetoric, and investigative journalism."
        }
    },
    {
        id: 5,
        sectionType: "workshop",
        areaType: "stem",
        ageGroup: "primary",
        sr: {
            title: "Мали научни експерименти",
            age: "Основна школа",
            area: "STEM",
            status: "Отворене пријаве",
            description: "Практични лабораторијски експерименти из хемије и физике прилагођени млађим узрастима."
        },
        lat: {
            title: "Mali naučni eksperimenti",
            age: "Osnovna škola",
            area: "STEM",
            status: "Otvorene prijave",
            description: "Praktični laboratorijski eksperimenti iz hemije i fizike prilagođeni mlađim uzrastima."
        },
        en: {
            title: "Young Science Lab Experiments",
            age: "Primary School",
            area: "STEM",
            status: "Applications Open",
            description: "Hands-on laboratory experiments in chemistry and physics designed for young curious minds."
        }
    },

    // --- Активности ---
    {
        id: 6,
        sectionType: "activity",
        areaType: "stem",
        ageGroup: "primary",
        sr: {
            title: "Љетња научна школа и камп",
            age: "Основна и средња школа",
            area: "STEM и друштво",
            status: "Најава",
            description: "Вишедневни истраживачки боравак у природи уз предавања ментора, теренски рад и тимске пројекте."
        },
        lat: {
            title: "Ljetnja naučna škola i kamp",
            age: "Osnovna i srednja škola",
            area: "STEM i društvo",
            status: "Najava",
            description: "Višednevni istraživački boravak u prirodi uz predavanja mentora, terenski rad i timske projekte."
        },
        en: {
            title: "Summer Science Camp",
            age: "Primary & High School",
            area: "STEM & Nature",
            status: "Upcoming",
            description: "Multi-day science camp featuring outdoor research, mentor talks, and collaborative projects."
        }
    },
    {
        id: 7,
        sectionType: "activity",
        areaType: "logic",
        ageGroup: "secondary",
        sr: {
            title: "Квиз знања и дебатни турнир",
            age: "Средња школа",
            area: "Логика и реторика",
            status: "Отворене пријаве",
            description: "Такмичење у аргументованој дебати, брзини размишљања и општој ерудицији за омладинске тимове."
        },
        lat: {
            title: "Kviz znanja i debatni turnir",
            age: "Srednja škola",
            area: "Logika i retorika",
            status: "Otvorene prijave",
            description: "Takmičenje u argumentovanoj debati, brzini razmišljanja i opštoj erudiciji za omladinske timove."
        },
        en: {
            title: "Debate Tournament & Knowledge Quiz",
            age: "High School",
            area: "Logic & Rhetoric",
            status: "Applications Open",
            description: "Competitive academic debate tournament fostering public speaking, critical reasoning, and team collaboration."
        }
    }
];

// config.js (Ažurirani dio za partnere, mentore i vijesti)

// 2. MENTORI SA LATINIČNIM IMENIMA
window.MENTORS_DATA = [
    {
        id: 1,
        photoUrl: null,
        avatarBg: "from-teal-500 to-emerald-600",
        initials: "ДП",
        sr: {
            name: "Проф. др Драгана Петровић",
            field: "Психологија и развојна даровитост",
            role: "Редовни професор, Филозофски факултет",
            bio: "Преко 15 година посвећена идентификацији и подстицању даровите дјеце. Аутор бројних научних радова о когнитивном развоју."
        },
        lat: {
            name: "Prof. dr Dragana Petrović",
            field: "Psihologija i razvojna darovitost",
            role: "Redovni profesor, Filozofski fakultet",
            bio: "Preko 15 godina posvećena identifikaciji i podsticanju darovite djece. Autor brojnih naučnih radova o kognitivnom razvoju."
        },
        en: {
            name: "Prof. Dr. Dragana Petrović",
            field: "Psychology & Gifted Development",
            role: "Full Professor, Faculty of Philosophy",
            bio: "Dedicated to the identification and advancement of gifted children for over 15 years."
        }
    },
    {
        id: 2,
        photoUrl: null,
        avatarBg: "from-blue-600 to-indigo-600",
        initials: "МВ",
        sr: {
            name: "Доц. др Милош Вуковић",
            field: "Математика и теоријско рачунарство",
            role: "Доцент, ПМФ Универзитета у Бањој Луци",
            bio: "Вођа тима за математичке олимпијаде, истраживач у области дискретне математике и напредних алгоритама."
        },
        lat: {
            name: "Doc. dr Miloš Vuković",
            field: "Matematika i teorijsko računarstvo",
            role: "Docent, PMF Univerziteta u Banjoj Luci",
            bio: "Vođa tima za matematičke olimpijade, istraživač u oblasti diskretne matematike i naprednih algoritama."
        },
        en: {
            name: "Asst. Prof. Dr. Miloš Vuković",
            field: "Mathematics & Computer Science",
            role: "Assistant Professor, Faculty of Sciences",
            bio: "Olympiad team mentor and researcher in discrete mathematics and advanced algorithms."
        }
    },
    {
        id: 3,
        photoUrl: null,
        avatarBg: "from-pink-500 to-rose-600",
        initials: "ЈС",
        sr: {
            name: "Мр Јелена Станић",
            field: "Креативно писање и књижевност",
            role: "Ментор за хуманистичке науке",
            bio: "Писац и уредник, водила бројне радионице нарације за средњошколце и припремала младе ауторе за међународне конкурсе."
        },
        lat: {
            name: "Mr Jelena Stanić",
            field: "Kreativno pisanje i književnost",
            role: "Mentor za humanističke nauke",
            bio: "Pisac i urednik, vodila brojne radionice naracije za srednjoškolce i pripremala mlade autore za međunarodne konkurse."
        },
        en: {
            name: "M.Sc. Jelena Stanić",
            field: "Creative Writing & Literature",
            role: "Humanities Mentor",
            bio: "Author and editor, leading creative narrative workshops for secondary school students."
        }
    }
];

// 3. PRIJATELJI NAUM-A (Fondacija Kaća 1., Kompanija LANACO 2.)
window.PARTNERS_DATA = [
    { 
        name: "Фондација \"Каћа\"", 
        lat: "Fondacija \"Kaća\"",
        en: "Foundation \"Kaća\"",
        color: "border-pink-300 text-pink-900 bg-pink-50/90 shadow-sm ring-2 ring-pink-400/20" 
    },
    { 
        name: "Компанија LANACO", 
        lat: "Kompanija LANACO",
        en: "Company LANACO",
        color: "border-blue-300 text-blue-950 bg-blue-50/90 shadow-sm ring-2 ring-blue-500/20" 
    },
    { 
        name: "Град Бања Лука", 
        lat: "Grad Banja Luka",
        en: "City of Banja Luka",
        color: "border-blue-200 text-blue-900 bg-blue-50/70" 
    },
    { 
        name: "Град Бијељина", 
        lat: "Grad Bijeljina",
        en: "City of Bijeljina",
        color: "border-teal-200 text-teal-900 bg-teal-50/70" 
    },
    { 
        name: "Друштво психолога Републике Српске", 
        lat: "Društvo psihologa Republike Srpske",
        en: "Association of Psychologists of the Republic of Srpska",
        color: "border-indigo-200 text-indigo-900 bg-indigo-50/70" 
    },
    { 
        name: "Менса БиХ", 
        lat: "Mensa BiH",
        en: "Mensa BiH",
        color: "border-amber-200 text-amber-900 bg-amber-50/70" 
    },
    { 
        name: "Музичка школа \"Opus conmusica\"", 
        lat: "Muzička škola \"Opus conmusica\"",
        en: "Music School \"Opus conmusica\"",
        color: "border-rose-200 text-rose-900 bg-rose-50/70" 
    },
    {
        name: "Компанија RT-RK",
        lat: "Kompanija RT-RK",
        en: "Company RT-RK",
        color: "border-blue-200 text-blue-900 bg-blue-50/70"
    },
    {
        name: "Народна библиотека \"Иво Андрић\" Челинац",
        lat: "Narodna biblioteka \"Ivo Andrić\" Čelinac",
        en: "Public Library \"Ivo Andrić\" Čelinac",
        color: "border-teal-200 text-teal-900 bg-teal-50/70"
    },
    {
        name: "Издавачка кућа \"Имприматур\"",
        lat: "Izdavačka kuća \"Imprimatur\"",
        en: "Publishing House \"Imprimatur\"",
        color: "border-indigo-200 text-indigo-900 bg-indigo-50/70"
    },
    {
        name: "Библиотека сестара Гајић",
        lat: "Biblioteka sestara Gajić",
        en: "Gajić Sisters Library",
        color: "border-amber-200 text-amber-900 bg-amber-50/70"
    },
    {
        name: "Компанија OPTIMA Група",
        lat: "Kompanija OPTIMA Grupa",
        en: "Company OPTIMA Group",
        color: "border-rose-200 text-rose-900 bg-rose-50/70"
    },
    {
        name: "Визитор центар Пецка",
        lat: "Visitor center Pecka",
        en: "Visitor Center Pecka",
        color: "border-teal-200 text-teal-900 bg-teal-50/70"
    }
];

// 4. VIJESTI (Sa podrškom za imageUrl)
window.NEWS_DATA = [
    {
        id: 1,
        imageUrl: null,
        linkUrl: null,
        sr: {
            date: "25. Дец 2024",
            title: "Отворен конкурс за нове менторе",
            summary: "НАУМ позива стручњаке, истраживаче и професоре да се придруже нашем растућем менторском тиму."
        },
        lat: {
            date: "25. Dec 2024",
            title: "Otvoren konkurs za nove mentore",
            summary: "NAUM poziva stručnjake, istraživače i profesore da se pridruže našem rastućem mentorskom timu."
        },
        en: {
            date: "Dec 25, 2024",
            title: "Open Call for New Mentors",
            summary: "NAUM welcomes educators, university researchers, and domain experts to join our expanding mentorship network."
        }
    },
    {
        id: 2,
        imageUrl: null,
        linkUrl: null,
        sr: {
            date: "20. Дец 2024",
            title: "Успјешно завршен зимски камп",
            summary: "Преко 50 полазника из цијеле регије уживало је у интерактивним научним радионицама на Козари."
        },
        lat: {
            date: "20. Dec 2024",
            title: "Uspješno završen zimski kamp",
            summary: "Preko 50 polaznika iz cijele regije uživalo je u interaktivnim naučnim radionicama na Kozari."
        },
        en: {
            date: "Dec 20, 2024",
            title: "Winter Science Camp Successfully Concluded",
            summary: "Over 50 young participants from across the region enjoyed hands-on science and logic workshops on Kozara."
        }
    }
];

// Званични линкови Центра НАУМ (преузето са Linktree)
window.SOCIAL_LINKS = [
    {
        id: "instagram",
        name: "Instagram",
        url: "https://instagram.com/naum_centar",
        icon: "instagram",
        color: "hover:bg-gradient-to-tr hover:from-amber-500 hover:via-pink-500 hover:to-purple-600 hover:text-white hover:border-transparent text-pink-600 bg-pink-50 border-pink-100"
    },
    {
        id: "facebook",
        name: "Facebook",
        url: "https://www.facebook.com/profile.php?id=61576248009149",
        icon: "facebook",
        color: "hover:bg-blue-600 hover:text-white hover:border-blue-600 text-blue-600 bg-blue-50 border-blue-100"
    },
    {
        id: "linkedin",
        name: "LinkedIn",
        url: "https://www.linkedin.com/company/107620789/",
        icon: "linkedin",
        color: "hover:bg-sky-700 hover:text-white hover:border-sky-700 text-sky-700 bg-sky-50 border-sky-100"
    },
    {
        id: "youtube",
        name: "YouTube",
        url: "https://www.youtube.com/@NaumCentarzanadarenost",
        icon: "youtube",
        color: "hover:bg-red-600 hover:text-white hover:border-red-600 text-red-600 bg-red-50 border-red-100"
    },
    {
        id: "viber",
        name: "Viber заједница",
        url: "https://invite.viber.com/?g2=AQAuJqt3WZONsFWNUyUDEX8xDnFQ89MYBkhceSHzIidX40dBpWQwwuSSuoC04%2B4s%20na%20Viberu",
        icon: "viber",
        color: "hover:bg-purple-600 hover:text-white hover:border-purple-600 text-purple-600 bg-purple-50 border-purple-100"
    }
];

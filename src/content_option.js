const logotext = "MASOOD HAIDER SHAH";
const meta = {
    title: "Masood Haider Shah - Petroleum & Gas Engineer",
    description: "Petroleum Engineer specializing in EOR, Reservoir Simulation, and HSE Management. Experienced in research at PCSIR and field operations at Mari Petroleum. Published researcher with expertise in nanofluid applications for enhanced oil recovery.",
    keywords: "Petroleum Engineer, Gas Engineer, EOR, Reservoir Simulation, PCSIR, Mari Petroleum, IOSH Certified, HSE Management, Nanofluid Research",
};

const introdata = {
    title: "I'm Masood Haider Shah",
    animated: {
        first: "Petroleum & Gas Engineer",
        second: "EOR & Reservoir Simulation Expert",
        third: "IOSH Managing Safely Certified",
        fourth: "Research Scientist",
        fifth: "HSE Management Specialist",
        sixth: "Published Researcher",
    },
    description: "Petroleum & Gas Engineer with CGPA 3.3/4.0 from Dawood University. Experienced in fuel research at PCSIR and field operations at Mari Petroleum. Published researcher in Chemical Papers journal for innovative EOR techniques. IOSH Managing Safely certified with strong technical skills in CMG, Eclipse, Python, and reservoir simulation.",
    your_img_url: "https://scontent.fkhi22-1.fna.fbcdn.net/v/t39.30808-6/489216411_3894210390844735_3177958911626337448_n.jpg?_nc_cat=104&ccb=1-7&_nc_sid=6ee11a&_nc_eui2=AeGdgV0EBadk8OQx0psxdUBUDEXLP3B4ZLEMRcs_cHhksaqmOiVxMvKU0ZKEUuyO0160qdAC1GUGlV_clsiPpY4y&_nc_ohc=M6qR_8oeGjQQ7kNvwHxsRGD&_nc_oc=Adl8Eg16o5CYv2ka16A7gQqbkGcGids7hUEy8PJFv1WL18u4UrbUbb7fmdvbF0IgwSk&_nc_zt=23&_nc_ht=scontent.fkhi22-1.fna&_nc_gid=67Hd_3lhpYUgjJpV6prkPw&oh=00_AfoS7rxAYvobSj-0iUzqS5GtMFUet7DOPyCRyBaK4aq9Vw&oe=696416B7", // Add your image URL here
    call_to_action: "Seeking opportunities in Petroleum Engineering, Reservoir Simulation, or Research & Development",
};

const dataabout = {
    title: "Professional Profile",
    aboutme: "Bachelor of Engineering in Petroleum & Gas Engineering from Dawood University (2024) with CGPA 3.3/4.0. Experienced in fuel characterization and additive formulation research at PCSIR, and field operations at Mari Petroleum's Sujawal Gas & Condensate Field. Published researcher with work on MgO-Sodium Alginate combination for Low Salinity EOR. IOSH Managing Safely certified professional with strong leadership experience in youth organizations and event management.",
    achievements: [
        "Published research in Chemical Papers journal",
        "IOSH Managing Safely 5.0 certification",
        "CGPA 3.3/4.0 in Petroleum Engineering",
        "Leadership roles in Youth Development Pakistan",
        "Machine Learning with Python certification",
        "Reservoir Simulation Modeling certification"
    ]
};

const worktimeline = [
    {
        jobtitle: "Intern (Fuel Research Centre)",
        where: "PCSIR (Pakistan Council of Scientific and Industrial Research)",
        date: "December 2023 - January 2024",
        location: "Karachi, Pakistan",
        description: "Conducted hands-on laboratory work related to fuel characterization and additive formulation. Gained exposure to petroleum refining processes including distillation, viscosity measurement, flash point determination, and elemental analysis.",
        achievements: [
            "Learned analytical techniques: Gas Chromatography (GC) and FTIR",
            "Participated in environmental testing and research projects",
            "Developed understanding of ISO-accredited laboratory operations",
            "Assisted in data collection and documentation for fuel efficiency research"
        ]
    },
    {
        jobtitle: "Intern (Operations Department)",
        where: "Mari Petroleum Company Limited",
        date: "July 2023 - August 2023",
        location: "Sujawal Gas & Condensate Field, Pakistan",
        description: "Gained comprehensive field experience across multiple departments including HSE, Production, Process, Mechanical, and E&I departments.",
        achievements: [
            "Documented HSE reports and conducted equipment inspections",
            "Studied well start-up/shut-in procedures and ESD systems",
            "Analyzed Amine Sweeting, Glycol Dehydration, and Hydrocarbon Dew Point units",
            "Learned gas flow metering, chromatography, and process piping standards"
        ]
    }
];

const education = [
    {
        degree: "Bachelor of Engineering in Petroleum & Gas Engineering",
        institution: "Dawood University of Engineering and Technology",
        period: "December 2020 - July 2024",
        cgpa: "CGPA: 3.3/4.0",
        specialization: "Petroleum Engineering with focus on EOR and Reservoir Management",
        project: {
            title: "Stability and Efficiency of Magnesium Oxide–Sodium Alginate Combination in Low Salinity EOR: An Integrated Approach of CCD",
            description: "Investigated synergistic impact of MgO nanoparticles and sodium alginate in Low Salinity EOR techniques using Central Composite Design (CCD) optimization.",
            outcomes: [
                "Manuscript accepted for publication in Chemical Papers journal",
                "Achieved significant improvements in oil displacement efficiency",
                "Demonstrated potential of eco-friendly, cost-effective EOR agents",
                "Conducted extensive laboratory testing under simulated reservoir conditions"
            ]
        },
        relevant_courses: [
            "Reservoir Engineering",
            "Enhanced Oil Recovery",
            "Drilling Technology",
            "Natural Gas Engineering",
            "Petroleum Geology",
            "Health, Safety & Environment"
        ]
    },
    {
        degree: "Intermediate FSC (Pre-Engineering)",
        institution: "Bahria College Nore 1 Karachi",
        period: "December 2012 - July 2020",
        grade: "First Division (A+ Grade)",
        relevant_subjects: [
            "Mathematics",
            "Physics",
            "Chemistry",
            "Computer Science"
        ]
    }
];

const skills = [
    // Engineering Software & Tools
    { name: "CMG Reservoir Simulation", value: 85, category: "software" },
    { name: "Eclipse Reservoir Simulation", value: 85, category: "software" },
    { name: "MATLAB", value: 80, category: "software" },
    { name: "OriginLab", value: 85, category: "software" },
    
    // Programming Languages
    { name: "Python Programming", value: 80, category: "programming" },
    { name: "C++ Programming", value: 75, category: "programming" },
    
    // Core Petroleum Engineering
    { name: "Enhanced Oil Recovery (EOR)", value: 88, category: "core" },
    { name: "Reservoir Simulation", value: 87, category: "core" },
    { name: "Drilling Operations", value: 82, category: "operations" },
    { name: "Production Optimization", value: 83, category: "operations" },
    { name: "Natural Gas Processing", value: 85, category: "processing" },
    
    // Laboratory & Research
    { name: "Gas Chromatography (GC)", value: 85, category: "research" },
    { name: "FTIR Spectroscopy", value: 80, category: "research" },
    { name: "Fuel Characterization", value: 88, category: "research" },
    { name: "Laboratory Analysis", value: 90, category: "research" },
    
    // Safety & Compliance
    { name: "HSE Management", value: 90, category: "safety" },
    { name: "IOSH Safety Standards", value: 92, category: "safety" },
    { name: "Risk Assessment", value: 85, category: "safety" },
    { name: "Process Safety", value: 83, category: "safety" },
    
    // Technical Knowledge
    { name: "Petroleum Refining Processes", value: 84, category: "technical" },
    { name: "Gas Distribution Systems", value: 82, category: "technical" },
    { name: "Pipeline Operations", value: 81, category: "technical" },
    
    // Software & Tools
    { name: "Microsoft Office Suite", value: 95, category: "software" },
    { name: "Technical Documentation", value: 90, category: "software" },
    { name: "Data Analysis", value: 88, category: "software" },
    
    // Soft Skills
    { name: "Public Speaking", value: 85, category: "soft" },
    { name: "Team Collaboration", value: 90, category: "soft" },
    { name: "Leadership", value: 88, category: "soft" },
    { name: "Teaching", value: 82, category: "soft" },
];

const services = [
    {
        icon: "🔬",
        title: "Fuel Research & Characterization",
        description: "Expertise in fuel characterization, additive formulation, and analytical techniques including GC and FTIR spectroscopy for petroleum research.",
        tags: ["Research", "Fuel Analysis", "Laboratory"]
    },
    {
        icon: "🛢️",
        title: "EOR Consultation & Research",
        description: "Specialized in Low Salinity EOR techniques with nanoparticle applications. Published research on MgO-Sodium Alginate combinations for improved oil recovery.",
        tags: ["EOR", "Research", "Nanofluids"]
    },
    {
        icon: "🛡️",
        title: "HSE Management & IOSH Implementation",
        description: "IOSH-certified safety management with experience in HSE reporting, risk assessment, and safety compliance in oil & gas operations.",
        tags: ["HSE", "IOSH", "Safety"]
    },
    {
        icon: "💻",
        title: "Reservoir Simulation Modeling",
        description: "Proficient in CMG and Eclipse reservoir simulation software for reservoir characterization, production forecasting, and optimization.",
        tags: ["Reservoir", "Simulation", "Modeling"]
    },
    {
        icon: "🏭",
        title: "Field Operations Management",
        description: "Hands-on experience in gas field operations including production monitoring, process units, and maintenance procedures.",
        tags: ["Field Operations", "Production", "Maintenance"]
    },
    {
        icon: "📊",
        title: "Data Analysis & Programming",
        description: "Skilled in Python, MATLAB, and data analysis tools for engineering computations and research data processing.",
        tags: ["Python", "Data Analysis", "Programming"]
    },
    {
        icon: "📝",
        title: "Technical Writing & Publication",
        description: "Experience in writing research papers, technical documentation, and publications in peer-reviewed journals.",
        tags: ["Writing", "Publication", "Documentation"]
    },
    {
        icon: "👥",
        title: "Leadership & Event Management",
        description: "Proven leadership in youth organizations, event planning, and team management for professional and academic events.",
        tags: ["Leadership", "Events", "Management"]
    },
];

const certifications = [
    {
        name: "IOSH Managing Safely 5.0",
        issuer: "Institution of Occupational Safety and Health (IOSH)",
        date: "2024",
        description: "Comprehensive 3-day course focused on workplace health and safety management"
    },
    {
        name: "Machine Learning with Python",
        issuer: "Udemy",
        date: "2023",
        description: "Comprehensive course on machine learning algorithms and Python implementation"
    },
    {
        name: "Reservoir Simulation Modeling",
        issuer: "Petroleum Engineering Association",
        date: "2023",
        description: "Training in reservoir simulation techniques and software applications"
    },
    {
        name: "Passive Fire Safety",
        issuer: "Professional Certification",
        date: "2023",
        description: "Certification in passive fire protection systems and safety protocols"
    },
    {
        name: "Microsoft Office Specialist",
        issuer: "Microsoft Corporation",
        date: "2022",
        description: "Certification in advanced MS Office applications"
    }
];

const projects = [
    {
        title: "MgO-Sodium Alginate EOR Research",
        type: "Academic Research",
        period: "July 2023 - July 2024",
        description: "Investigating synergistic impact of MgO nanoparticles and sodium alginate in Low Salinity Enhanced Oil Recovery using Central Composite Design optimization",
        role: "Lead Researcher",
        technologies: ["Laboratory Analysis", "CCD Optimization", "Nanofluids", "EOR"],
        publication: "Accepted in Chemical Papers journal"
    },
    {
        title: "PCSIR Fuel Research Project",
        type: "Internship Project",
        period: "Dec 2023 - Jan 2024",
        description: "Conducted fuel characterization and additive formulation research using advanced analytical techniques",
        role: "Research Intern",
        technologies: ["GC", "FTIR", "Fuel Testing", "Laboratory Analysis"]
    },
    {
        title: "Mari Petroleum Field Operations",
        type: "Field Training",
        period: "July 2023 - Aug 2023",
        description: "Comprehensive field training across HSE, Production, Process, Mechanical, and E&I departments",
        role: "Operations Intern",
        technologies: ["HSE Management", "Process Units", "Field Operations", "Gas Processing"]
    }
];

const leadership = [
    {
        role: "Secretary General",
        organization: "Youth Development Pakistan",
        period: "2023 - Present",
        responsibilities: [
            "Overseeing organizational activities",
            "Coordinating youth development programs",
            "Managing administrative functions"
        ]
    },
    {
        role: "Event Director",
        organization: "Karachi Youth Forum",
        period: "2022 - Present",
        responsibilities: [
            "Planning and executing youth events",
            "Coordinating with stakeholders",
            "Managing event logistics"
        ]
    },
    {
        role: "Event Management Head",
        organization: "SPE DUET Chapter",
        period: "2023 - 2024",
        responsibilities: [
            "Organizing SPE events and workshops",
            "Coordinating with industry professionals",
            "Managing student participation"
        ]
    }
];

const contactConfig = {
    YOUR_EMAIL: "masoodmeddi@gmail.com",
    YOUR_FONE: "+92-317-7336174",
    YOUR_ADDRESS: "H 62/8, St 13, Sabir SRE DHA Phase 2, Near PNS Shifa Hospital, Karachi, Pakistan",
    description: "Open to opportunities in Petroleum Engineering, Research & Development, Reservoir Simulation, and HSE Management roles. Available for interviews and technical discussions.",
    AVAILABILITY: "Immediately Available",
    YOUR_SERVICE_ID: "service_id", // Replace with your EmailJS service ID
    YOUR_TEMPLATE_ID: "template_id", // Replace with your EmailJS template ID
    YOUR_USER_ID: "user_id", // Replace with your EmailJS user ID
};

const socialprofils = {
    linkedin: "https://www.linkedin.com/in/syed-masood-haider-7a59b4231",
    email: "mailto:masoodmeddi@gmail.com",
    facebook:'https://www.facebook.com/syedmasood.haider.94'
};

const personalInfo = {
    fullName: "Masood Haider Shah",
    gender: "Male",
    nationality: "Pakistani",
    languages: [
        { language: "Urdu", proficiency: "Native" },
        { language: "English", proficiency: "Fluent" }
    ],
    drivingLicense: "Motor Car (LTV)",
    hobbies: [
        "Reading",
        "Writing",
        "Team Sports",
        "Exercise",
        "Meditation",
        "Music",
        "Driving"
    ]
};

const references = [
    {
        name: "Engr. Rehan Ahmed",
        position: "Operation Engineer",
        company: "National Refinery, Karachi",
        email: "rehan.ahmed8086@gmail.com",
        contact: "+92-3345780111"
    },
    {
        name: "Engr. Mirza Osama Baig",
        position: "Field Engineer",
        company: "China National Logging Corporation, Iraq",
        email: "osamamirza067@gmail.com",
        contact: "+92-3172581843"
    }
];

export {
    logotext,
    meta,
    introdata,
    dataabout,
    worktimeline,
    education,
    skills,
    services,
    certifications,
    projects,
    leadership,
    contactConfig,
    socialprofils,
    personalInfo,
    references
};
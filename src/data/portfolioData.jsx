import profilePhoto from "../assets/hitesh.jpg";

export const profile = {
    name: "Hitesh Metya",
    role: "Web Developer & CS Student",
    location: "Tamluk, West Bengal, India",
    email: "hello@hiteshmetya.com",
    phone: "+91 98765 43210",
    tagline:
        "I build straightforward, responsive web applications with clean layouts and readable code.",
    photo: profilePhoto,
    socials: [
        { label: "GitHub", href: "https://github.com/hiteshmetya12-hub" },
        { label: "LinkedIn", href: "https://www.linkedin.com/in/hitesh-metya-5a9b6a356/" }
    ],
};

export const navLinks = [
    { label: "Home", href: "#home" },
    { label: "About", href: "#about" },
    { label: "Education", href: "#education" },
    { label: "Skills", href: "#skills" },
    { label: "Contact", href: "#contact" },
];

export const aboutData = {
    paragraphs: [
        "I am a computer science student and web developer based in Kharagpur, India. I enjoy turning rough ideas into reliable interfaces that load fast and work cleanly across phones, tablets, and desktops.",
        "Most of my work revolves around React, JavaScript, and backend fundamentals with Node.js and SQL. Outside coursework, I spend time refining UI details, learning data structures, and building small tools that solve everyday problems.",
    ],
    highlights: [
        { label: "Focus", value: "Frontend & Full-Stack Web" },
        { label: "Based In", value: "Kharagpur, India" },
        { label: "Interests", value: "UI Systems, Databases, Clean Code" },
        { label: "Availability", value: "Open to Internships & Projects" },
    ],
};

export const educationList = [
    {
        id: "btech-cse",
        degree: "Bachelor of Technology in Computer Science & Engineering",
        institution: "Maulana Abul Kalam Azad University of Technology",
        period: "2023 – 2027",
        grade: "CGPA: 8.6 / 10",
        coursework: "Data Structures, Algorithms, DBMS, Operating Systems, Web Technologies",
    },
    {
        id: "higher-secondary",
        degree: "Higher Secondary (Class XII) — Science",
        institution: "West Bengal Council of Higher Secondary Education",
        period: "2021 – 2023",
        grade: "89.4%",
        coursework: "Physics, Chemistry, Mathematics, Computer Science",
    },
    {
        id: "secondary",
        degree: "Secondary Examination (Class X)",
        institution: "West Bengal Board of Secondary Education",
        period: "2021",
        grade: "91.2%",
        coursework: "Mathematics, Physical Science, English, Fundamentals of Computing",
    },
];

export const skillGroups = [
    {
        category: "Languages",
        items: [
            { name: "JavaScript (ES6+)", level: "Advanced" },
            { name: "Java", level: "Intermediate" },
            { name: "HTML5 & CSS3", level: "Advanced" },
            { name: "SQL", level: "Intermediate" },
        ],
    },
    {
        category: "Frameworks & Libraries",
        items: [
            { name: "React", level: "Intermediate" },
            { name: "Node.js", level: "Intermediate" },
            { name: "Express.js", level: "Intermediate" },
            { name: "REST APIs", level: "Intermediate" },
        ],
    },
    {
        category: "Databases & Tools",
        items: [
            { name: "MongoDB", level: "Intermediate" },
            { name: "MySQL", level: "Intermediate" },
            { name: "Git & GitHub", level: "Advanced" },
            { name: "Figma", level: "Intermediate" },
        ],
    },
];

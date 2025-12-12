import { CookingPot, Building, Repeat, PawPrint, Landmark, BrainCircuit, Book, Shield, Handshake, Atom, Telescope, RocketIcon, Beaker } from "lucide-react";
import React from "react";

export type ProjectItem = {
    title: string;
    description: string;
    slug: string;
    features: string[];
    liveUrl: string;
    githubUrl: string;
};

export type ProjectCategory = {
    title: string;
    icon: string;
    description: string;
    projects: ProjectItem[];
    categoryIcon: React.ReactNode;
};

export const projectCategories: ProjectCategory[] = [
    {
        title: "Everyday Tools & Local Knowledge",
        icon: "🟦",
        description: "Practical apps for daily life, community info, and quick utilities.",
        categoryIcon: React.createElement(Building, { className: "h-6 w-6 text-primary" }),
        projects: [
            { title: "Kitchen", description: "Smart recipe & cooking utility", slug: "kitchen", features: ["Recipe discovery", "Meal planning", "Shopping list generator"], liveUrl: "https://kitchen-one-delta.vercel.app", githubUrl: "https://github.com/astromanreal/kitchen" },
            { title: "Giridih", description: "A digital guide to my city", slug: "giridih", features: ["Local attractions", "Event calendar", "Business directory"], liveUrl: "https://giridih.vercel.app", githubUrl: "https://github.com/astromanreal/Giridih" },
            { title: "Converter", description: "Multi-purpose conversion toolkit", slug: "converter", features: ["Unit conversions", "Currency exchange", "Timezone calculator"], liveUrl: "https://learn2convert.vercel.app", githubUrl: "https://github.com/astromanreal/converter" },
            { title: "Wildpedia", description: "Nature & wildlife knowledge explorer", slug: "wildpedia", features: ["Species identification", "Habitat information", "Conservation status"], liveUrl: "https://wildpedia.vercel.app", githubUrl: "https://github.com/astromanreal/wildpedia" },
            { title: "Parasnath", description: "Jain Tirthankara knowledge hub", slug: "parasnath", features: ["Tirthankara biographies", "Pilgrimage guides", "Jain calendar"], liveUrl: "https://parasnath.vercel.app", githubUrl: "https://github.com/astromanreal/Parasnath" },
        ],
    },
    {
        title: "Mind, Knowledge & Shastra Tools",
        icon: "🟪",
        description: "Blending wellbeing, ancient wisdom, and structured learning into modern experiences.",
        categoryIcon: React.createElement(BrainCircuit, { className: "h-6 w-6 text-primary" }),
        projects: [
            { title: "VibeFlow", description: "Calm, meditation & mind-reset platform", slug: "vibeflow", features: ["Guided meditations", "Breathing exercises", "Mood tracking"], liveUrl: "https://calm-vibe.vercel.app", githubUrl: "https://github.com/astromanreal/VibeFlow" },
            { title: "Kosha", description: "Explore the five layers of human consciousness", slug: "kosha", features: ["Interactive diagrams", "Philosophical texts", "Self-reflection journal"], liveUrl: "https://panch-kosha.vercel.app", githubUrl: "https://github.com/astromanreal/Kosha" },
            { title: "Bhagavad Gita", description: "Full spiritual guide with chapter-wise insights", slug: "bhagavad-gita", features: ["Verse by verse translation", "Commentaries", "Audio recitations"], liveUrl: "https://krishna-gita.vercel.app", githubUrl: "https://github.com/astromanreal/Bhagavad-Gita" },
            { title: "DevaDex", description: "Intelligent guide to deities, concepts & symbolism", slug: "devadex", features: ["Searchable database", "Iconography explorer", "Mythological stories"], liveUrl: "https://deva-dex.vercel.app", githubUrl: "https://github.com/astromanreal/DevaDex" },
            { title: "Sanatan Texts", description: "Central hub for sacred scriptures and teachings", slug: "sanatan-texts", features: ["Multi-scripture search", "Cross-referencing", "User annotations"], liveUrl: "https://sanatan-texts.vercel.app", githubUrl: "https://github.com/astromanreal/sanatan-texts" },
        ],
    },
    {
        title: "Sanatan Dharma Universe",
        icon: "🟧",
        description: "Core spiritual projects on Hindu philosophy, gurus, and dharma.",
        categoryIcon: React.createElement(Landmark, { className: "h-6 w-6 text-primary" }),
        projects: [
            { title: "Hanumaan", description: "Devotional experience for Bajrang Bali", slug: "hanumaan", features: ["Chalisa with audio", "Stories and bhajans", "Virtual temple"], liveUrl: "https://hanumaan.vercel.app", githubUrl: "https://github.com/astromanreal/Hanumaan" },
            { title: "Guru-Path", description: "Insights into guru-shishya traditions", slug: "guru-path", features: ["Lineage explorer", "Key teachings", "Biographies of masters"], liveUrl: "https://guru-path.vercel.app", githubUrl: "https://github.com/astromanreal/Guru-path" },
            { title: "Adi Shankara", description: "Advaita philosophy simplified", slug: "adi-shankara", features: ["Core concepts explained", "Major works", "Interactive debates"], liveUrl: "https://adishankara.vercel.app", githubUrl: "https://github.com/astromanreal/Adishankara" },
            { title: "Vishnu", description: "Hari Darshan digital temple", slug: "vishnu", features: ["Avatar stories", "Virtual puja", "Mantra collection"], liveUrl: "https://hari-darshan.vercel.app", githubUrl: "https://github.com/astromanreal/Vishnu" },
            { title: "Shiva", description: "A cosmic exploration of Mahadev", slug: "shiva", features: ["Symbolism guide", "Major myths", "Meditative chants"], liveUrl: "https://shivaverse.vercel.app", githubUrl: "https://github.com/astromanreal/Shiva" },
            { title: "Shakti", description: "Adi Shakti & Navadurga experiences", slug: "shakti", features: ["Forms of the Goddess", "Festival information", "Stotras and hymns"], liveUrl: "https://adishakti.vercel.app", githubUrl: "https://github.com/astromanreal/Shakti" },
            { title: "Purusartha", description: "Life’s four aims explained with clarity", slug: "purusartha", features: ["Dharma, Artha, Kama, Moksha", "Philosophical exploration", "Practical application"], liveUrl: "https://purusartha.vercel.app", githubUrl: "https://github.com/astromanreal/Purusartha" },
        ],
    },
    {
        title: "Space, Astronomy & Cosmic Explorer",
        icon: "🟩",
        description: "A suite of apps for cosmic data, missions, and universal exploration.",
        categoryIcon: React.createElement(Atom, { className: "h-6 w-6 text-primary" }),
        projects: [
            { title: "Earth Insights", description: "Planetary science visualized", slug: "earth-insights", features: ["3D globe visualization", "Real-time satellite data", "Climate change tracker"], liveUrl: "https://earth-insights.vercel.app", githubUrl: "https://github.com/astromanreal/Earth-insights" },
            { title: "Cosmic Navigator", description: "Interact with the universe & cosmic principles", slug: "cosmic-navigator", features: ["Starmap and constellation guide", "Exoplanet database", "Astrophysics simulator"], liveUrl: "https://cosmic-navigator.vercel.app", githubUrl: "https://github.com/astromanreal/Cosmic-Navigator" },
            { title: "Space Missions", description: "Explore global space missions in detail", slug: "space-missions", features: ["Mission timelines", "Spacecraft database", "Launch schedules"], liveUrl: "https://astro-missions.vercel.app", githubUrl: "https://github.com/astromanreal/Space-missions" },
            { title: "Telescopes", description: "Discover the world’s major telescopes", slug: "telescopes", features: ["Telescope directory", "Image gallery", "Observation scheduler"], liveUrl: "https://cosmic-eyes.vercel.app", githubUrl: "https://github.com/astromanreal/Telescopes" },
            { title: "Rocket", description: "Learn about rockets, boosters & liftoff mechanics", slug: "rocket", features: ["Rocket builder", "Launch simulator", "Engine specifications"], liveUrl: "https://liftoff-lab.vercel.app", githubUrl: "https://github.com/astromanreal/Rocket" },
        ],
    },
];


export type Skill = {
  category: string;
  description: string;
  skills: string[];
};

export const skills: Skill[] = [
    {
        category: "MERN Development",
        description: "Building robust and scalable full-stack applications with MongoDB, Express, React, and Node.js.",
        skills: ["React", "Node.js", "Express", "MongoDB", "Next.js", "TypeScript", "Redux"]
    },
    {
        category: "Communication",
        description: "Effectively conveying complex ideas to both technical and non-technical audiences.",
        skills: ["Technical Writing", "Public Speaking", "Team Collaboration", "Client Presentations", "Documentation"]
    },
    {
        category: "Project Management",
        description: "Leading projects from conception to completion with a focus on agile methodologies.",
        skills: ["Agile/Scrum", "Jira", "Trello", "Gantt Charts", "Risk Management", "Stakeholder Communication"]
    },
    {
        category: "Research",
        description: "Conducting deep and systematic investigations to establish facts and reach new conclusions.",
        skills: ["Data Analysis", "Qualitative Research", "Quantitative Research", "Literature Review", "Academic Writing"]
    }
];

export type Education = {
    degree: string;
    institution: string;
    years: string;
};

export const education: Education[] = [
    {
        degree: "Master of Computer Applications (MCA)",
        institution: "Arka Jain University",
        years: "2024 - 2026",
    },
    {
        degree: "Bachelor of Computer Applications (BCA)",
        institution: "Rungta Group of Institutions",
        years: "2021 - 2024",
    },
];


export type ResearchTopic = {
    title: string;
    category: string;
    summary: string;
    link: string;
};

export const researchTopics: ResearchTopic[] = [
    {
        title: "Active Space Missions",
        category: "Space Exploration",
        summary: "A real-time dashboard and database tracking all currently active space missions, from orbital satellites to interplanetary probes.",
        link: "https://space-data.notion.site/Active-04314b15b1d24b2ab6e4356a136c6028"
    },
    {
        title: "Future Space Missions",
        category: "Space Exploration",
        summary: "A curated database of upcoming and proposed missions from space agencies around the world, including mission objectives, timelines, and technology.",
        link: "https://space-data.notion.site/Future-4beca99edc964eeba50dc2034c8786c7?pvs=73"
    },
    {
        title: "Solar System Mission Archive",
        category: "Space History",
        summary: "A comprehensive archive of all past and present missions within our solar system, detailing their discoveries and impact.",
        link: "https://space-data.notion.site/Solar-system-f32d21dda3dc4b2fabd8b792f9d82c7d?pvs=73"
    },
    {
        title: "Global Telescope Database",
        category: "Astronomy",
        summary: "An extensive database of the world's most significant ground and space-based telescopes, including their specifications and key discoveries.",
        link: "https://space-data.notion.site/Telescopes-f3652c989277425da61c65a4720de353"
    },
    {
        title: "Rocket Database",
        category: "Rocketry",
        summary: "A detailed database of all types of rockets, their boosters, and technical specifications from around the world.",
        link: "https://space-data.notion.site/Rockets-c21584e2df774f76a37f4c3cfc255c88?pvs=73"
    },
    {
        title: "Cosmic Phenomena",
        category: "Astrophysics",
        summary: "An exploration of the universe's most fascinating objects, including nebulas, galaxies, and black holes.",
        link: "https://space-data.notion.site/Universes-4e43680ffdd945e384b929c1c2a10ea4"
    },
    {
        title: "Earth Observation Satellites",
        category: "Earth Science",
        summary: "A catalog of satellites dedicated to monitoring our planet, from weather to environmental changes.",
        link: "https://space-data.notion.site/Earth-d876ff3d5ab149cdad6a6e98a56b56c2?pvs=73"
    },
    {
        title: "Global Space Agencies",
        category: "Space Industry",
        summary: "A directory of national and private space agencies, outlining their history, key programs, and contributions.",
        link: "https://space-data.notion.site/Space-Agency-6f1e1cac10ee4aee9583e7bddb3635c0"
    }
];

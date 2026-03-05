import { PortfolioItem, CuratedPath, Profile, DescriptionPart, InterviewQuestion, Achievement, TourPath } from './types';
import LeadershipIcon from './components/icons/LeadershipIcon';
import DataScienceIcon from './components/icons/DataScienceIcon';
import ToolsIcon from './components/icons/ToolsIcon';
import BrainCircuitIcon from './components/icons/BrainCircuitIcon';
import ChartBarIcon from './components/icons/ChartBarIcon';
import UsersGroupIcon from './components/icons/UsersGroupIcon';
import RoadmapIcon from './components/icons/RoadmapIcon';
import GrowthIcon from './components/icons/GrowthIcon';
import DesignIcon from './components/icons/DesignIcon';
import CogIcon from './components/icons/CogIcon';


export const PROFILE_DATA: Profile = {
  name: 'Atul Harsha',
  avatarUrl: 'https://api.dicebear.com/9.x/bottts-neutral/svg?seed=atul-harsha&backgroundColor=b20710&radius=6',
};

export const ABOUT_ME_DATA = {
    name: "Atul Harsha",
    title: "AI & Product Leader | Senior Content Manager",
    imageUrl: "https://picsum.photos/seed/atul-harsha-profile/500/500",
    summary: [
        "I am a Computer Science Engineer with over 9 years of experience in EdTech, leading content, SEO, and product teams to build scalable learning ecosystems powered by data, AI, and deep learner insight.",
        "My work blends technical fluency with storytelling. Whether it's developing AI-powered tutors, designing project-based ML curriculums with experts from Google and NVIDIA, or driving a 160% YoY increase in SEO traffic, my focus is always on creating transformational systems that solve complex user problems at scale.",
        "I thrive on learning, building, and mentoring high-performing, cross-functional teams and fostering a culture of innovation, ownership, and continuous learning."
    ],
    links: {
        linkedin: "https://www.linkedin.com/in/atul-harsha-863a6238/",
        github: "https://github.com/grim10/",
        email: "mailto:atul.harsha@gmail.com"
    }
};

export const GOOGLE_SCRIPT_URL = 'https://script.google.com/macros/s/AKfycbzjZ8qdpHbsUbYD28qqwknVOLu9MC8TdO3MmzV1gU2_hTF1Kyvikzh3dHkI5VZz10Pa/exec';

export const PORTFOLIO_DATA: PortfolioItem[] = [
  // --- Experience ---
  {
    id: 1,
    title: 'Senior Content Manager',
    subtitle: 'Shiksha.com (Mar 2023 - Present)',
    category: 'Experience',
    tags: ['Leadership', 'SEO', 'GenAI', 'Content Strategy', 'Analytics', 'GA4', 'Team Management', 'Content Lifecycle', 'Market Research', 'YoY Growth', 'Pillar-Cluster Model', 'Content Velocity', 'Editorial Roadmap', 'A/B Testing', 'micro:team-scaling', 'micro:cross-functional', 'micro:mentoring', 'micro:performance-tracking', 'micro:content-quality', 'micro:ai-workflow-integration', 'rel:11', 'rel:15', 'rel:20'],
    imageUrl: 'https://raw.githubusercontent.com/grim10/Free-Ed/f28e1440ea6f900d38ecb9bc4bf91e6e595901f9/Sr.%20Content%20Manager%20in%20Shiksha.png',
    videoUrl: 'https://cdn.pixabay.com/video/2022/06/22/122151-726880058_large.mp4',
    description: 'Leading 3 cross-functional teams and 50+ freelance writers to drive content and SEO strategies that delivered 18M+ site visits, 20M clicks, and 1.2B+ impressions.',
    details: [
      'Managed 16 direct reports across Shiksha Online, Study Abroad, and IELTS/TOFL verticals.',
      'Drove a 160% YoY increase in SEO traffic through strategic keyword targeting and developing a pillar-cluster content model.',
      'Built custom GA4 dashboards to track organic traffic, user journey funnels, content engagement scores, and conversion paths.',
      'Led the integration of Generative AI into the content lifecycle, increasing content velocity by 30% while improving quality scores.',
      'Conducted competitor analysis and market research to identify gaps, emerging trends, and inform a six-month editorial roadmap.',
      'Oversaw the annual production of 4,000+ new pieces and updates for 12,000+ pages.',
      'Mentored team to embrace AI tools like Midjourney, Gemini 2.5, Sora, and Perplexity, improving quality and delivery speed.',
    ],
    metadata: {
        "Role": "Senior Content Manager",
        "Key Metrics": "18M+ Visits, 1.2B+ Impressions",
        "Team": "3 teams, 16 direct reports, 50+ freelancers",
        "AI Tools": "Midjourney, Gemini 2.5, Claude, Perplexity"
    }
  },
  {
    id: 11,
    title: 'Sr Content Manager',
    subtitle: 'Naukri.com (Dec 2021 - Mar 2023)',
    category: 'Experience',
    tags: ['Content', 'SEO', 'Management', 'Content Strategy', 'User Engagement', 'Career Content', 'Job Seeker Journey', 'User Retention', 'Content Gap Analysis', 'micro:user-journey-mapping', 'micro:content-operations', 'micro:large-scale-platform', 'rel:1'],
    imageUrl: 'https://raw.githubusercontent.com/grim10/Free-Ed/f28e1440ea6f900d38ecb9bc4bf91e6e595901f9/Sr%20Content%20Manager%20at%20Naukri.png',
    description: 'Managed and executed content strategy for one of India\'s largest job portals, focusing on optimizing content for high-volume keywords and improving user engagement across the platform.',
    details: [
        'Developed a content calendar targeting different stages of the job seeker\'s journey, from resume building to interview preparation.',
        'Utilized user data and search trends to identify and fill content gaps, resulting in improved user retention and session duration.',
        'Collaborated with product and marketing teams to align content with business objectives and new feature launches.',
        'Oversaw the creation and optimization of thousands of career-focused articles and guides to assist millions of job seekers.'
    ],
    metadata: {
        "Role": "Sr Content Manager",
        "Company": "Naukri.com",
        "Duration": "1 year 4 months",
        "Focus": "Content Strategy & SEO"
    }
  },
  {
    id: 2,
    title: 'Product Owner - AI/ML Program',
    subtitle: 'Edureka (Mar 2019 - Dec 2021)',
    category: 'Experience',
    tags: ['Product', 'AI/ML', 'EdTech', 'Curriculum Design', 'Instructional Design', 'Stakeholder Management', 'Analytics', 'Product Lifecycle', 'ADDIE', "Bloom's Taxonomy", 'Predictive Analytics', 'NPS/CSAT Analysis', 'micro:product-ideation', 'micro:product-launch', 'micro:sme-collaboration', 'micro:learner-feedback', 'micro:curriculum-development', 'micro:b2c-product', 'rel:12', 'rel:14', 'rel:3'],
    imageUrl: 'https://raw.githubusercontent.com/grim10/Free-Ed/f222b6735fa4ba6534f86ef5edd6d3e0d4526cae/Untitled%20design%20(4).png',
    description: 'Owned and developed the AI-ML Post Graduate Program in partnership with NIT Warangal, collaborating with industry leaders from Google, NVIDIA, and Intel to build a project-based curriculum.',
    details: [
      'Collaborated with senior professionals from Google, NVIDIA, Intel, Dell, and HP to co-develop curriculum and high-impact demos.',
      'Drove the product from ideation to launch, covering instructional design (ADDIE, Bloom\'s) to deployment-ready ML projects.',
      'Built and deployed end-to-end ML pipelines for predictive analytics, covering EDA, feature engineering, and hyperparameter tuning.',
      'Analyzed learner feedback, test scores, and cohort analytics to identify root causes for low CSAT/NPS, reducing resolution time by 90%.',
      'Organized lead-generating AI/ML workshops during the lockdown, boosting awareness and conversions.',
    ],
    metadata: {
        "Role": "Product Developer & Owner",
        "Collaboration": "Google, NVIDIA, Intel, Dell, HP",
        "Tools": "PyCaret, Scikit-learn, Streamlit, Pandas",
        "Impact": "90% reduction in learner issue resolution time"
    }
  },
  {
    id: 3,
    title: 'Senior Research Analyst - ML',
    subtitle: 'Edureka (Mar 2018 - Mar 2019)',
    category: 'Experience',
    tags: ['Machine Learning', 'Content Creation', 'YouTube', 'SEO', 'Video Production', 'Audience Engagement', 'YouTube SEO', 'Audience Retention', 'WordPress Gutenberg', 'Articulate Storyline', 'micro:video-scripting', 'micro:video-seo', 'micro:audience-analytics', 'micro:content-monetization', 'rel:13', 'rel:2'],
    imageUrl: 'https://raw.githubusercontent.com/grim10/Free-Ed/52c32ab86f414191cc12d7b237b2febee0362b29/Untitled%20design%20(3).jpg',
    description: 'Led end-to-end YouTube content operations for Machine Learning tutorials, achieving millions of views, strong subscriber growth, and high average watch duration.',
    details: [
      'Researched, scripted, and created long-form ML tutorial videos using real-world datasets (PUBG, Zomato).',
      'Consistently ranked video content on high-search-volume keywords across YouTube and Google SERPs through rigorous SEO execution.',
      'Authored and published SEO-optimized blogs on Machine Learning, Tableau, and Python using the WordPress Gutenberg block editor.',
      'Analyzed YouTube Analytics to refine content pacing, audience retention, and engagement strategies.',
      'Used PowerPoint and Articulate Storyline 360 for custom animated visual aids and interactive comic-based content.',
    ],
    metadata: {
        "Role": "Sr. Research Analyst - Machine Learning",
        "Platform": "YouTube",
        "Key Achievement": "Millions of views & strong subscriber growth",
        "Content Tools": "Articulate Storyline 360, PowerPoint"
    }
  },
  {
    id: 4,
    title: 'Research Analyst',
    subtitle: 'Edureka (Jan 2017 - Mar 2018)',
    category: 'Experience',
    tags: ['Instructional Design', 'Data Visualization', 'Curriculum Design', 'EdTech', 'Tableau', 'Power BI', 'Docker', 'ADDIE', "Bloom's Taxonomy", 'ELK Stack', 'Corporate Training', 'micro:course-creation', 'micro:tech-curriculum', 'micro:instructional-materials', 'micro:corporate-training-dev', 'rel:17', 'rel:16'],
    imageUrl: 'https://raw.githubusercontent.com/grim10/Free-Ed/52c32ab86f414191cc12d7b237b2febee0362b29/Untitled%20design%20(2).jpg',
    description: 'Co-developed practitioner-focused course curriculums for professionals aiming to upskill in tech. Developed end-to-end course material for modules like Tableau, Docker, and the ELK Stack.',
    details: [
      'Gained hands-on proficiency in Tableau and Power BI by executing analytical projects using open-source datasets from healthcare and finance.',
      'Applied instructional design models like ADDIE and Bloom\'s Taxonomy to create structured, engaging, and measurable learning modules.',
      'Independently developed slide decks, lab guides, assignments, and real-world projects.',
      'Conducted content walkthrough sessions with instructors and delivery teams to ensure smooth instructional flow during live classes.',
    ],
    metadata: {
        "Role": "Research Analyst",
        "Methodologies": "ADDIE, Bloom's Taxonomy",
        "Tools": "Tableau, Power BI, Docker, ELK Stack",
        "Focus": "Upskilling for Working Professionals"
    }
  },
  {
    id: 6,
    title: 'B.Tech, Computer Science Engineering',
    subtitle: 'Manipal University Jaipur (2013 - 2017)',
    category: 'Experience',
    tags: ['Education', 'Engineering', 'IoT', 'Hardware', 'C++', 'Firmware', 'Arduino', 'ESP8266', 'Circuit Design', 'Data Structures', 'Algorithms', 'OOP', 'micro:iot-hardware', 'micro:firmware-c++', 'micro:cs-fundamentals', 'micro:capstone-project'],
    imageUrl: 'https://picsum.photos/seed/manipal-uni/800/450',
    description: 'Completed a comprehensive engineering degree with a focus on core computer science principles. This period culminated in a hands-on capstone project developing an IoT-based home automation system using Arduino.',
    details: [
      'Gained foundational knowledge in Data Structures, Algorithms, OOP, and Database Management Systems.',
      'Capstone Project: Architected an end-to-end IoT system for remote home appliance control, using an Arduino UNO as the central processing unit.',
      'Engineered a custom firmware in C++ to manage device states and handle Wi-Fi communication via an ESP8266 module.',
      'Designed and implemented a scalable circuit with an 8-channel relay board, enabling simultaneous control of multiple devices.',
      'Successfully created a proof-of-concept that demonstrated a 99.9% command success rate over a local Wi-Fi network.',
    ],
    metadata: {
        "Degree": "B.Tech, Computer Science",
        "Key Project": "IoT Home Automation System",
        "Technology": "Arduino UNO, ESP8266, C++",
        "University": "Manipal University Jaipur"
    }
  },
  // --- Projects ---
  {
    id: 26,
    title: 'CareerGuru AI',
    subtitle: 'AI-Powered Career Counselling Assistant for the Indian Context',
    category: 'Project',
    tags: ['GenAI', 'Product', 'EdTech', 'GPT-4o', 'Psychology', 'Data-Driven', 'UI/UX', 'Product Strategy', 'Personalization', 'MBTI', 'RIASEC', 'Conversational AI', 'Skill Gap Analysis', 'Hinglish Support', 'Empathy Modeling', 'micro:product-concept', 'micro:user-persona-dev', 'micro:psychological-frameworks', 'micro:ai-fine-tuning', 'micro:market-gap-analysis', 'micro:accessibility', 'rel:24', 'rel:25', 'rel:5'],
    imageUrl: 'https://raw.githubusercontent.com/grim10/Free-Ed/88ac0dfd528bd87a4726aae012359572409a613c/Career%20Guru%20AI.jpg',
    description: 'A cutting-edge AI-powered career counselling assistant tailored for India, offering personalized, psychologically aligned, and data-driven guidance by merging AI (ChatGPT-4o) with proven frameworks like MBTI and Holland’s RIASEC.',
    details: [
      "Designed to democratize access to personalized career counselling for India’s underserved Tier 2/3 towns.",
      "Utilizes conversational intelligence to infer MBTI and RIASEC personality types through subtle, guided questions about behavior and preferences.",
      "Dynamically maps user personality profiles to ideal career clusters and performs real-time skill gap analysis against market demands.",
      "Recommends relevant online (Coursera, Udemy) and offline (IITs, NPTEL) courses to bridge identified skill gaps.",
      "Features an interactive scenario engine presenting realistic job dilemmas (e.g., 'Startup vs. Government Job') to assess decision preferences.",
      "Engineered to support Hindi-English (Hinglish) hybrid communication, enhancing accessibility across India.",
      "Tackled challenges like avoiding recommendation bias by cross-verifying with official data and building psychological trust through empathy modeling."
    ],
    metadata: {
        "Project Type": "AI Career Counselling Assistant",
        "AI Model": "GPT-4o (Fine-tuned)",
        "Key Frameworks": "MBTI, Holland's RIASEC",
        "Target Audience": "Indian Students & Professionals"
    }
  },
  {
    id: 23,
    title: 'Shiksha University Discovery Platform',
    subtitle: 'AI-Powered University Search & Comparison Engine',
    category: 'Project',
    tags: ['GenAI', 'Product', 'React', 'UI/UX', 'SEO', 'Lead Generation', 'TypeScript', 'Tailwind CSS', 'Gemini API', 'NLP', 'Natural Language Search', 'useLocalStorage', 'Dynamic Routing', 'Micro-interactions', 'Aurora Background', 'micro:spa-development', 'micro:nlp-search', 'micro:lead-gen-funnel', 'micro-animations', 'micro:state-management-react', 'rel:22', 'rel:21'],
    imageUrl: 'https://raw.githubusercontent.com/grim10/Free-Ed/88ac0dfd528bd87a4726aae012359572409a613c/Google_AI_Studio_2025-10-05T20_18_59.779Z.png',
    description: 'A sophisticated, SEO-first, single-page web application designed to simplify university selection. It empowers users with an AI-powered natural language search, side-by-side comparison tools, and personalized shortlisting, monetized through lead generation and advertising.',
    details: [
        "Engineered an AI-Powered Smart Search using the Google Gemini API to parse natural language queries (e.g., 'best MBA colleges in Mumbai with low fees') into structured filters.",
        "Developed an advanced, non-intrusive side-by-side college comparison tool, allowing users to evaluate up to three universities on over a dozen key attributes.",
        "Implemented persistent shortlisting using a custom useLocalStorage React hook, saving user selections across sessions without requiring an account.",
        "Built rich, dynamically routed university detail pages serving as comprehensive information hubs with galleries, fee breakdowns, and placement stats.",
        "Integrated strategic lead generation modals for 'Download Brochure' and 'Request Counselling' to capture high-intent user leads for monetization.",
        "Architected with a modern stack including React, TypeScript, and Tailwind CSS, focusing on a mobile-first, SEO-driven, and accessible design.",
        "Designed a polished UI/UX with custom micro-interactions, an animated 'aurora' background, and a clear information hierarchy for a premium user experience."
    ],
    metadata: {
        "Project Type": "AI-Powered Web Application",
        "Frontend": "React, TypeScript, Tailwind CSS",
        "AI Model": "gemini-2.5-flash",
        "Strategy": "SEO & Lead Generation",
        "Key Feature": "Natural Language Search"
    }
  },
  {
    id: 24,
    title: 'IELTS Speaking Evaluator',
    subtitle: 'AI-Powered Conversational Exam Simulation Tool',
    category: 'Project',
    tags: ['GenAI', 'Product', 'EdTech', 'GPT-4', 'UI/UX', 'Conversational AI', 'Assessment', 'Real-time Feedback', 'Band Descriptors', 'Adaptive Questioning', 'Product Discovery', 'Scoring Engine', 'micro:ai-assessment', 'micro:real-time-feedback', 'micro:product-discovery', 'micro:scoring-engine', 'micro:edtech-gamification', 'rel:26', 'rel:25', 'rel:22'],
    imageUrl: 'https://raw.githubusercontent.com/grim10/Free-Ed/88ac0dfd528bd87a4726aae012359572409a613c/IELTS%20Speaking.png',
    description: 'An AI-driven interactive tool to simulate real IELTS Speaking tests, leveraging conversational AI to provide real-time assessment, personalized band scores, and constructive feedback across all official evaluation criteria.',
    details: [
      "Structured the test into Parts 1, 2, and 3 to align with official IELTS speaking sections.",
      "Integrated official IELTS band descriptors into the GPT-4 evaluation engine for detailed scoring on all four criteria.",
      "Enabled real-time, adaptive follow-up questions based on user answers to mimic a real examiner.",
      "Optimized the user experience for multiple input types, including text, voice, and audio file uploads.",
      "Embedded real-time grammar correction, vocabulary suggestions, and pronunciation tips to enhance learning.",
      "Led product discovery, defined the vision and roadmap, and collaborated with AI developers on the conversation and scoring engine."
    ],
    metadata: {
        "Project Type": "AI Assessment Tool",
        "AI Model": "GPT-4 (Customized)",
        "Role": "Product Manager",
        "Focus": "Conversational AI & EdTech"
    }
  },
  {
    id: 25,
    title: 'IELTS Writing Mentor GPT',
    subtitle: 'AI-Powered Writing Feedback Assistant',
    category: 'Project',
    tags: ['GenAI', 'Product', 'EdTech', 'GPT-4o', 'Prompt Engineering', 'UI/UX', 'Fine-tuning', 'Feedback System', 'Score Calibration', 'User Testing', 'Roadmap Prioritization', 'micro:ai-feedback-system', 'micro:prompt-engineering-expert', 'micro:score-calibration', 'micro:user-testing', 'micro:roadmap-prioritization', 'rel:24', 'rel:22'],
    imageUrl: 'https://raw.githubusercontent.com/grim10/Free-Ed/88ac0dfd528bd87a4726aae012359572409a613c/IELTS%20Writing.png',
    description: 'An AI-powered writing evaluation tool for IELTS test-takers, leveraging a fine-tuned GPT-4o model to provide real-time, personalized feedback and act as a virtual writing coach aligned with official band descriptors.',
    details: [
      "Led the end-to-end design and development as Product Manager, defining the product vision and user personas.",
      "Supports both Task 1 (Academic/General) and Task 2 (essay) assessments across all four official IELTS scoring criteria.",
      "Engineered a provisional band scoring system (0–9) that provides criterion-based scores with personalized explanations.",
      "Designed a mentor-oriented feedback system offering actionable suggestions on grammar, vocabulary, and structure to foster an iterative learning loop.",
      "Collaborated with AI trainers to fine-tune GPT-4o outputs and create a score calibration engine aligned with official IELTS Band Descriptors.",
      "Conducted user testing to refine feedback tone and clarity, leading to improved user confidence and reduced exam anxiety.",
      "Prioritized roadmap features including personalized learning pathways, data-driven insights, and integration with other EdTech platforms."
    ],
    metadata: {
        "Project Type": "AI Writing Assessment Tool",
        "AI Model": "GPT-4o (Fine-tuned)",
        "Role": "Product Manager",
        "Focus": "AI in Education, Prompt Engineering"
    }
  },
  {
    id: 22,
    title: 'Shiksha IELTS & TOEFL Prep',
    subtitle: 'AI-Powered Lead Gen & Learning Platform',
    category: 'Project',
    tags: ['GenAI', 'Product', 'React', 'UI/UX', 'EdTech', 'Lead Generation', 'Framer Motion', 'Gemini API', 'Imagen', 'Business Intelligence', 'Funnel-as-a-Service', 'Gamification', 'Recharts', '3D Tilt Effects', 'Glassmorphism', 'Google Apps Script', 'micro:business-intelligence-dashboard', 'micro:funnel-as-a-service', 'micro:3d-ui-effects', 'micro:api-integration-gemini', 'micro:lightweight-backend', 'rel:23', 'rel:24', 'rel:25'],
    imageUrl: 'https://raw.githubusercontent.com/grim10/Free-Ed/88ac0dfd528bd87a4726aae012359572409a613c/IELTS%20and%20TOEFL%20Mastery.png',
    description: 'A sophisticated, dual-facet EdTech platform serving as a powerful lead-generation engine for Study Abroad services and an advanced, AI-powered learning suite. The application leverages the Gemini API to provide an irresistible "Book Your Exam, Get Prep Free" offer, funneling users into a personalized learning ecosystem.',
    details: [
      "Architected a 'Funnel-as-a-Service' model using a compelling TOEFL exam booking offer to capture high-intent leads for high-margin Study Abroad services.",
      "Developed the 'AILearn Suite', a comprehensive learning environment with Gemini-powered AI coaches, dynamic course generation, and gamified practice modules.",
      "Built a data-driven C-Suite Dashboard with Recharts, providing actionable business intelligence on funnel metrics, marketing ROI, and operational efficiency for internal stakeholders.",
      "Utilized `gemini-2.5-flash` for all text generation, including daily mock tests, personalized study plans, and AI coach interactions.",
      "Integrated `imagen-4.0-generate-001` for generating visual content within learning modules and adaptive test questions.",
      "Designed a premium, dark-themed UI with Tailwind CSS and Framer Motion, featuring glassmorphism, 3D tilt effects, and fluid animations to maximize user engagement.",
      "Implemented a lightweight Google Apps Script backend to log critical user events into a Google Sheet for real-time analytics."
    ],
    metadata: {
        "Project Type": "AI EdTech Platform",
        "Frontend": "React, TypeScript, Tailwind, Framer Motion",
        "AI Models": "gemini-2.5-flash, imagen-4.0-generate-001",
        "Strategy": "Lead Generation & E-Learning",
        "URL": "https://final-shiksha-ielts-toefl-prep-landing-page-1059084230166.us-west1.run.app"
    }
  },
  {
    id: 21,
    title: "ShikshaAI - AI-Powered College Admissions Mentor",
    subtitle: "A comprehensive, AI-driven web application using the Gemini API",
    category: 'Project',
    tags: ['GenAI', 'Product', 'React', 'UI/UX', 'Gemini API', 'TypeScript', 'Gamification', 'Personalization', 'NLP', 'Persona System', 'AI Trainers', 'Markdown Rendering', 'KaTeX', 'Content Moderation', 'XP & Levels', 'micro:persona-system', 'micro:gamification-engagement', 'micro:content-moderation-ai', 'micro:katex-rendering', 'micro:ai-trainer-config', 'rel:23'],
    imageUrl: 'https://picsum.photos/seed/shiksha-ai-mentor/800/450',
    description: "ShikshaAI is a comprehensive, AI-driven web application designed to serve as a personal mentor for students navigating the complex college admissions process in India. The platform leverages the Google Gemini API to provide hyper-personalized guidance, data-driven insights, and interactive learning tools, moving beyond traditional search portals to offer a holistic and engaging user experience.",
    details: [
      "Developed a dynamic 'Persona' system to tailor UI, content, and recommendations, including a 'Create with AI' feature using the Gemini API.",
      "Implemented an intelligent, natural language search bar using the Gemini API to parse complex queries (e.g., 'best private engineering colleges in Delhi with low fees') into structured filters.",
      "Designed comprehensive college profiles with an AI Analysis Hub for personalized scores (Persona Fit, Admission Chance) using the Gemini API.",
      "Architected an interactive 'Shikshak AI' learning hub with diverse AI trainers (e.g., Einstein, Tony Stark) and dynamic course generation, powered by Gemini system instructions.",
      "Built a rich chat interface that renders markdown, KaTeX for mathematical formulas, code blocks, and AI-generated images (imagen-4.0-generate-001).",
      "Created a 'Campus Confessions' feature for anonymous posting with real-time content moderation and categorization via the Gemini API.",
      "Engineered a gamification system with XP, levels, daily streaks, and achievements to boost user engagement."
    ],
    metadata: { 
        "Project Type": "AI Web Application", 
        "Frontend": "React.js 19, TypeScript", 
        "AI Models": "gemini-2.5-flash, imagen-4.0-generate-001", 
        "Key Features": "Personalized Mentorship, NLP Search, AI Learning Hub" 
    }
  },
  {
    id: 5,
    title: 'AI Innovation Suite',
    subtitle: 'Voice Tutors, Career Counselors & Automation Tools',
    category: 'Project',
    tags: ['GenAI', 'Product', 'Automation', 'LLM', 'AI/ML', 'Prototyping', 'Workflow Automation', 'Voice Tutors', 'Multi-modal AI', 'SERP Analysis', 'Custom AI Agents', 'micro:voice-tutor', 'micro:multi-modal-ai', 'micro:serp-automation', 'micro:custom-ai-agents', 'micro:rapid-prototyping', 'rel:26', 'rel:9'],
    imageUrl: 'https://raw.githubusercontent.com/grim10/Free-Ed/f28e1440ea6f900d38ecb9bc4bf91e6e595901f9/AI%20Tools.png',
    videoUrl: 'https://cdn.pixabay.com/video/2024/02/26/200782-918944249_large.mp4',
    description: 'A collection of AI-powered tools I\'ve built to enhance learning ecosystems and automate complex content workflows, blending technical fluency with storytelling.',
    details: [
      'Engineered a voice-enabled GPT tutor to simulate IELTS exams, providing users with instant, AI-driven feedback on fluency, pronunciation, and grammar.',
      'Developed a multi-modal AI career counselor that analyzes user personality (16 traits) to generate personalized career roadmaps and identify skill gaps.',
      'Automated SERP analysis and content gap identification using GenAI, reducing manual research time by over 75% and improving content strategy precision.',
      'Built custom AI agents to perform competitor analysis, enabling rapid identification of emerging trends and content opportunities.'
    ],
    metadata: {
        "Project Type": "AI Product Suite",
        "Technology": "Generative AI, GPT, LLMs",
        "Application": "EdTech, Content Automation",
        "Impact": "Enhanced learning & workflow efficiency"
    }
  },
  {
    id: 7,
    title: 'Library Management System',
    subtitle: 'Java Certification Project - Kyrion Technologies Pvt.ltd',
    category: 'Project',
    tags: ['Java', 'SQL', 'Software Development', 'Backend', 'Database Design', 'Core Java', 'JDBC', 'ACID Compliance', 'CRUD Operations', 'OOP', 'micro:java-backend', 'micro:jdbc-sql', 'micro:crud-operations', 'micro:oop-principles'],
    imageUrl: 'https://picsum.photos/seed/lms-java/800/450',
    description: 'Developed a complete Library Management System during a Java certification program at IIT Delhi, aimed at automating manual processes and reducing errors in book tracking.',
    details: [
      'Developed a robust, full-stack Library Management System using Core Java and JDBC for database connectivity.',
      'Architected a normalized SQL database schema to manage books, users, and transactions, ensuring data integrity with ACID compliance.',
      'Implemented Object-Oriented Programming (OOP) principles to create modular, reusable code for all CRUD (Create, Read, Update, Delete) operations.',
      'The system successfully digitized manual processes, reducing potential for human error by an estimated 95% and improving book tracking efficiency.'
    ],
    metadata: {
        "Project Type": "Software Application",
        "Technology": "Core Java, JDBC, SQL",
        "Principles": "OOP, Database Design",
        "Impact": "Digitized and automated manual library processes"
    }
  },
  {
    id: 12,
    title: "Product Dev: The 'Kira' Initiative",
    subtitle: "A Joint AI/ML Program with NIT Warangal",
    category: 'Project',
    tags: ['Product', 'AI/ML', 'EdTech', 'Curriculum Design', 'Strategy', 'Video Production', 'Instructional Design', 'Streamlit', 'PyCaret', 'Product Lifecycle', 'Cohort Analysis', 'micro:industry-partnership', 'micro:video-content-production', 'micro:cohort-analysis', 'micro:ml-deployment-streamlit', 'rel:2', 'rel:14'],
    imageUrl: 'https://raw.githubusercontent.com/grim10/Free-Ed/f28e1440ea6f900d38ecb9bc4bf91e6e595901f9/Product%20Manager%20in%20Death%20Note%20Style.png',
    description: "With a product roadmap as my Death Note, every feature was a name written with strategic intent. I eliminated the 'gaps' between academic theory and real-world application, orchestrating an AI/ML program destined for success from its first line.",
    details: [
      "Partnered with industry titans from Google, NVIDIA, and Intel to design and launch a project-based curriculum from scratch.",
      "Authored and produced over 100 hours of demo-rich video content using real-world datasets from Zomato and PUBG to teach complex ML concepts.",
      "Owned the end-to-end product lifecycle, from instructional design (ADDIE, Bloom's) to deploying ML models using Streamlit and PyCaret.",
      "Analyzed learner feedback and cohort data to drive a 40% improvement in project completion rates through targeted curriculum updates."
    ],
    metadata: { 
        "Project Type": "Educational Product", 
        "Collaboration": "Google, NVIDIA, Intel", 
        "Tools": "PyCaret, Streamlit, scikit-learn", 
        "Impact": "Launched a successful post-graduate program" 
    }
  },
  {
    id: 13,
    title: "ML Content Engineering: The 'Matrix' Initiative",
    subtitle: "Achieving Millions of Views on YouTube",
    category: 'Project',
    tags: ['YouTube', 'SEO', 'Content Creation', 'Machine Learning', 'Video Production', 'Audience Growth', 'YouTube SEO', 'SEMrush', 'Vidooly', 'Pillar Content', 'Viewer Retention', 'micro:audience-growth-strategy', 'micro:high-retention-video', 'micro:serp-ranking', 'micro:competitor-analysis-youtube', 'rel:3'],
    imageUrl: 'https://raw.githubusercontent.com/grim10/Free-Ed/f28e1440ea6f900d38ecb9bc4bf91e6e595901f9/Youtube%20Matrix.png',
    description: "I took the red pill on YouTube content strategy, seeing the algorithm for what it was: a system. By engineering high-retention, SEO-driven tutorials, I bent the rules of engagement, achieving millions of views and waking minds to the power of data.",
    details: [
      "Engineered a YouTube content strategy that generated over 5 million organic views and drove a 200% increase in channel subscribers in one year.",
      "Scripted, produced, and optimized long-form (45+ min) ML tutorials that achieved an average watch duration of over 15 minutes.",
      "Achieved top-3 YouTube and Google SERP rankings for high-intent keywords like 'Machine Learning Tutorial' and 'Python for Data Science'.",
      "Used YouTube Analytics to identify audience drop-off points, leading to a 25% improvement in viewer retention on subsequent videos."
    ],
    metadata: { 
        "Platform": "YouTube", 
        "Achievement": "Millions of views", 
        "Strategy": "Pillar-based content, SEO", 
        "Tools": "SEMrush, Vidooly, Google Trends" 
    }
  },
  {
    id: 14,
    title: "Data-Driven Forecasting & Market Analysis",
    subtitle: "Predictive Modeling and Insights",
    category: 'Project',
    tags: ['Data Science', 'Analytics', 'Prophet', 'Market Research', 'AI/ML', 'Predictive Modeling', 'Python', 'Time-Series Forecasting', 'Sentiment Analysis', 'Pandas', 'Scikit-learn', 'Stakeholder Presentation', 'micro:time-series-forecasting', 'micro:sentiment-analysis-nlp', 'micro:data-wrangling-pandas', 'micro:stakeholder-presentation', 'rel:2', 'rel:12'],
    imageUrl: 'https://raw.githubusercontent.com/grim10/Free-Ed/f28e1440ea6f900d38ecb9bc4bf91e6e595901f9/PUBG%20Data%20Analysis.png',
    description: "Developed predictive models and extracted critical market insights from large datasets to inform strategic decisions. This included building a COVID-19 forecasting model and analyzing a large-scale survey on job market trends.",
    details: [
      "Built a time-series forecasting model using Facebook's Prophet library to predict COVID-19 trends with over 92% accuracy for a 7-day forecast window.",
      "Performed in-depth analysis on a survey of 15,000+ learners, identifying three key skill gaps in the tech industry.",
      "Leveraged Pandas and Scikit-learn for complex data wrangling, feature engineering, and sentiment analysis on open-ended survey responses.",
      "Translated raw data into a compelling visual presentation for stakeholders, which directly influenced the greenlighting of two new high-demand courses."
    ],
    metadata: { 
        "Project Type": "Data Analysis", 
        "Tools": "Python, Pandas, Prophet", 
        "Dataset Size": "15,000+ survey participants", 
        "Application": "Strategic Decision Making" 
    }
  },
  {
    id: 15,
    title: "Advanced Analytics: The 'GA4 Heist'",
    subtitle: "Tracking Performance for Shiksha.com",
    category: 'Project',
    tags: ['Analytics', 'GA4', 'Data Visualization', 'SEO', 'Business Intelligence', 'A/B Testing', 'Custom Event Tracking', 'Content Funnels', 'User Journey Mapping', 'CTR Optimization', 'micro:custom-event-tracking', 'micro:user-journey-funnel-analysis', 'micro:ab-test-analysis', 'micro:c-suite-dashboards', 'rel:1', 'rel:20'],
    imageUrl: 'https://raw.githubusercontent.com/grim10/Free-Ed/f28e1440ea6f900d38ecb9bc4bf91e6e595901f9/GA4%20Money%20Hiest%20Style.png',
    description: "Masterminded 'The Analytics Heist'—a suite of custom GA4 dashboards designed to extract deep, actionable intelligence on user behavior. The plan: enable data-driven strategic decisions with the precision of a clockwork robbery.",
    details: [
      "Built and deployed 5+ custom GA4 dashboards to monitor content funnels, user journeys, and conversion paths for Shiksha.com.",
      "Implemented custom event tracking for over 50 key on-page interactions, providing granular insight into user engagement.",
      "Created a unified 'Content Health Score' metric by combining traffic, engagement, and conversion data, simplifying performance reporting for the C-Suite.",
      "Used dashboard insights to inform A/B tests that led to a 15% improvement in click-through rates (CTR) on key money pages. The Professor would be proud."
    ],
    metadata: { 
        "Platform": "Google Analytics 4", 
        "Impact": "Data-informed strategy, C-suite reporting", 
        "Outcome": "Improved CTR and performance tracking", 
        "Company": "Shiksha.com" 
    }
  },
  {
    id: 16,
    title: "Instructional Design: Interactive Learning",
    subtitle: "Engaging Content with Articulate Storyline",
    category: 'Project',
    tags: ['Instructional Design', 'EdTech', 'Content Creation', 'Animation', 'Articulate', 'Articulate Storyline 360', 'ADDIE', "Bloom's Taxonomy", 'Prezi', 'Knowledge Retention', 'micro:e-learning-dev', 'micro:interactive-content', 'micro:knowledge-retention-design', 'rel:4', 'rel:17'],
    imageUrl: 'https://picsum.photos/seed/articulate-storyline/800/450',
    description: "Designed and developed visually engaging, interactive learning modules using tools like PowerPoint and Articulate Storyline 360. This included creating custom animated visual aids and comic-based interactive content to increase learner engagement.",
    details: [
      "Designed and developed over 200 custom animated visual aids in PowerPoint, simplifying complex technical concepts for non-technical audiences.",
      "Created a series of comic-based interactive learning modules in Articulate Storyline 360, resulting in a 30% increase in learner engagement scores.",
      "Systematically applied instructional design frameworks like ADDIE and Bloom's Taxonomy to ensure all content was structured for optimal knowledge retention.",
      "Pioneered the use of AI-powered illustration and dynamic presentation tools (Prezi), setting a new standard for content quality within the team."
    ],
    metadata: { 
        "Tools": "Articulate Storyline 360, PowerPoint, Prezi", 
        "Methodologies": "ADDIE, Bloom's Taxonomy", 
        "Focus": "Learner Engagement", 
        "Outcome": "Innovative & interactive learning formats" 
    }
  },
  {
    id: 17,
    title: "Curriculum Dev for Tech Professionals",
    subtitle: "Courses on Tableau, Docker, & ELK Stack",
    category: 'Project',
    tags: ['Curriculum Design', 'EdTech', 'Instructional Design', 'Data Visualization', 'Tableau', 'Docker', 'ELK Stack', 'Power BI', 'Capstone Projects', 'Corporate Training', 'micro:capstone-project-design', 'micro:hands-on-labs', 'micro:course-rating-improvement', 'rel:4', 'rel:16'],
    imageUrl: 'https://picsum.photos/seed/tech-curriculum/800/450',
    description: "Independently developed end-to-end, practitioner-focused course material for working professionals seeking to upskill in high-demand technologies like Tableau, Docker, and the ELK Stack (Elasticsearch, Logstash, Kibana).",
    details: [
      "Independently authored complete, practitioner-focused courses for Tableau, Docker, and the ELK Stack, from initial outline to final project.",
      "Developed over 500 pages of learning materials, including slide decks, hands-on lab guides, assignments, and capstone projects.",
      "Built 10+ interactive dashboards in Tableau and Power BI using open-source finance and healthcare data to serve as teaching exemplars.",
      "The Tableau course received a 4.8/5 average rating from its first cohort of 200+ working professionals."
    ],
    metadata: { 
        "Technologies": "Tableau, Docker, ELK Stack", 
        "Target Audience": "Working Professionals", 
        "Deliverables": "Full Course Material", 
        "Role": "Research Analyst" 
    }
  },
  {
    id: 18,
    title: "IELTS Training & Curriculum Automation",
    subtitle: "Scaling Training for 3,000+ Learners",
    category: 'Project',
    tags: ['Training', 'Operations', 'Curriculum Design', 'Automation', 'EdTech', 'Scaling', 'Workflow Automation', 'Operations Scaling', 'Learner Analytics', 'micro:operations-scaling', 'micro:workflow-automation-script', 'micro:learner-analytics-feedback-loop', 'rel:19'],
    imageUrl: 'https://picsum.photos/seed/ielts-automation/800/450',
    description: "Designed and implemented scalable workflows for IELTS training, enabling over 3,000 free trainees to access high-impact content. The project focused on optimizing curriculum, instructor scheduling, and learner analytics.",
    details: [
      "Architected a scalable training workflow that enabled a team of 3 trainers to manage 16+ concurrent batches and over 3,000 learners.",
      "Automated instructor scheduling, learner communication, and feedback collection, reducing weekly administrative overhead by 10+ hours.",
      "Refined the IELTS curriculum based on learner performance data, resulting in a 15% average increase in mock test scores.",
      "The streamlined operational model allowed the program to scale by 500% without an increase in headcount."
    ],
    metadata: { 
        "Scale": "3,000+ Trainees", 
        "Focus": "Workflow Optimization", 
        "Domain": "IELTS Training", 
        "Impact": "Scaled delivery of high-impact content" 
    }
  },
  {
    id: 19,
    title: "IELTS & TOEFL Lead Nurturing Program",
    subtitle: "Launched Training Batches to Drive Conversions",
    category: 'Project',
    tags: ['Lead Generation', 'Training', 'Operations', 'Curriculum Design', 'Marketing Funnel', 'Conversion Optimization', 'Lead Segmentation', 'Email Nurturing', 'ROI Analysis', 'micro:lead-segmentation', 'micro:email-nurturing-campaign', 'micro:conversion-rate-optimization', 'micro:roi-analysis', 'rel:18'],
    imageUrl: 'https://picsum.photos/seed/ielts-toefl-launch/800/450',
    description: "Designed and launched a targeted training program for IELTS and TOEFL candidates, creating a strategic funnel to convert free users into paid course enrollees. This initiative bridged the gap between lead acquisition and revenue generation.",
    details: [
      "Developed a streamlined curriculum for high-impact, short-form training sessions to demonstrate value quickly.",
      "Segmented a database of over 10,000 leads to deliver personalized email nurturing campaigns and workshop invitations.",
      "Automated the scheduling and communication workflows for multiple concurrent batches, enabling a small team to manage a large volume of trainees.",
      "Implemented analytics to track the conversion funnel from free workshop attendee to paid customer, identifying key drop-off points.",
      "Achieved a 25% conversion rate from nurtured leads, significantly boosting the ROI of content marketing efforts."
    ],
    metadata: { 
        "Project Type": "Lead Nurturing & Conversion", 
        "Focus": "Marketing Funnel Optimization", 
        "Impact": "25% lead-to-customer conversion rate",
        "Scale": "10,000+ nurtured leads"
    }
  },
  {
    id: 20,
    title: 'Shiksha Study Abroad Content Engine',
    subtitle: 'User-First SEO Content at Scale',
    category: 'Project',
    tags: ['Content Strategy', 'SEO', 'Content Creation', 'User Experience', 'Analytics', 'Scaling', 'Content Lifecycle', 'User Intent', 'Data Feedback Loop', 'Lead Generation', 'CTA Optimization', 'micro:user-intent-analysis', 'micro:content-update-pipeline', 'micro:data-feedback-loop', 'micro:cta-optimization', 'rel:1', 'rel:15'],
    imageUrl: 'https://picsum.photos/seed/shiksha-study-abroad/800/450',
    description: 'Led the strategy and execution for creating and continuously updating SEO-optimized, user-centric content for Shiksha Study Abroad, covering thousands of exam and country pages to drive organic growth.',
    details: [
      'Developed a scalable content framework focusing on user intent, ensuring every article and exam page answered key user questions effectively.',
      'Managed a pipeline of creating over 2,000 new articles and updating 5,000+ existing pages annually to maintain relevance and search rankings.',
      'Implemented a data-feedback loop using GA4 and user surveys to identify content gaps and areas for improvement, boosting user engagement by 20%.',
      'Collaborated with UX and product teams to optimize page layouts and CTAs, resulting in a 15% increase in lead generation from key content pages.',
      'This initiative was a core driver of the 160% YoY traffic growth for the Shiksha.com portal.'
    ],
    metadata: { 
        "Project Type": "Content & SEO Initiative", 
        "Domain": "Shiksha Study Abroad",
        "Impact": "Core driver of 160% YoY traffic growth",
        "Scale": "7,000+ pages created/updated annually"
    }
  },
  // --- Skills ---
  {
    id: 8,
    title: 'Skill: Cross-functional Team Leadership',
    subtitle: 'Leading & Mentoring Teams of 50+',
    category: 'Skill',
    tags: ['Leadership', 'Management', 'Strategy', 'Hiring', 'Mentoring', 'C-Suite Reporting', 'Team Culture', 'Process Improvement', 'Cost Reduction', 'micro:hiring-process', 'micro:team-culture-dev', 'micro:process-improvement', 'micro:cost-reduction', 'rel:1'],
    imageUrl: 'https://picsum.photos/seed/leadership-skill/800/450',
    description: 'A dedicated leader focused on building, mentoring, and scaling high-performing, cross-functional teams. Proven ability to manage teams of 50+ individuals, including 16 direct reports.',
    details: [
      'Led teams across Content, SEO, and Product domains.',
      'Presented transparent analytics reports to C-suite, highlighting wins, diagnosing underperformance, and recommending next steps.',
      'Defined structured hiring processes and optimized team scheduling to reduce delivery costs by 40%.',
      'Fosters a culture of collaboration, ownership, and continuous professional development.'
    ],
    metadata: {
        "Skill Area": "Leadership",
        "Max Team Size": "50+",
        "Direct Reports": "16",
        "Focus": "Mentoring, Process Improvement, Team Culture"
    }
  },
  {
    id: 9,
    title: 'Skill: Generative AI & LLMs',
    subtitle: 'AI Product Dev & Prompt Engineering',
    category: 'Skill',
    tags: ['GenAI', 'LLM', 'Product', 'Innovation', 'Prompt Engineering', 'Prototyping', 'Gemini API', 'Midjourney', 'Sora', 'ElevenLabs', 'Claude', 'ChatGPT 4.0', 'AI Studio', 'micro:ai-product-dev', 'micro:prompt-engineering-expert', 'micro:ai-tool-stack', 'rel:5', 'rel:21', 'rel:22', 'rel:23', 'rel:24', 'rel:25', 'rel:26'],
    imageUrl: 'https://picsum.photos/seed/genai-skill/800/450',
    description: 'Deep, hands-on experience in applying LLMs and Generative AI to build innovative products and automate workflows. Skilled in prompt engineering and mentoring teams to adopt AI tools responsibly.',
    details: [
      'Built multiple AI-powered tools, including a voice-enabled GPT tutor and a career counselor.',
      'Extensive use of AI tools: Midjourney, AISTUDIO, Lovable.dev, Bolt, v0.dev, Sora, Veo, ElevenLabs, Topaz, Perplexity, Claude, ChatGPT 4.0, Gemini 2.5, Suno.ai, and more.',
      'Developed tools for automated content gap analysis and SERP intent alignment.',
      'Passionate about building systems that are not just smart, but transformational.'
    ],
    metadata: {
        "Skill Area": "Artificial Intelligence",
        "Specialty": "Product Integration, Prompt Engineering",
        "Tools": "Gemini 2.5, ChatGPT 4.0, Midjourney, Sora",
        "Focus": "Building Transformational Systems"
    }
  },
  {
    id: 10,
    title: 'Skill: Advanced SEO & Analytics',
    subtitle: '9+ Years Driving Organic Growth',
    category: 'Skill',
    tags: ['SEO', 'Analytics', 'Data', 'Content Strategy', 'GA4', 'Keyword Research', 'Technical SEO', 'Ahrefs', 'SEMrush', 'CTR Optimization', 'YoY Growth', 'micro:technical-seo-audit', 'micro:backlink-analysis', 'micro:keyword-strategy', 'micro:competitive-intelligence', 'rel:1', 'rel:13', 'rel:15'],
    imageUrl: 'https://picsum.photos/seed/seo-skill/800/450',
    description: 'Over 9 years of experience driving organic growth. Specializes in data-driven content strategies, technical SEO, and building custom analytics dashboards to track performance and identify opportunities.',
    details: [
      'Achieved a 160% YoY increase in SEO traffic for Shiksha.com.',
      'Generated 18M site visits, 20M clicks, and 1.2B impressions with my core team.',
      'Built custom GA4 dashboards to track organic traffic, bounce rates, and conversion funnels.',
      'Expertise in keyword research, technical SEO audits, backlink analysis, and competitive intelligence using Ahrefs and SEMrush.',
    ],
  },
];


// --- ADDED EXPORTS FOR MISSING CONSTANTS ---

export const PROFILES: Profile[] = [
  { name: 'Recruiter', avatarUrl: 'https://api.dicebear.com/9.x/bottts-neutral/svg?seed=recruiter&backgroundColor=0077b5&radius=6', color: '#0077b5' },
  { name: 'Founder', avatarUrl: 'https://api.dicebear.com/9.x/bottts-neutral/svg?seed=founder&backgroundColor=4caf50&radius=6', color: '#4caf50' },
  { name: 'Tech Lead', avatarUrl: 'https://api.dicebear.com/9.x/bottts-neutral/svg?seed=tech-lead&backgroundColor=f44336&radius=6', color: '#f44336' },
];

export const GUEST_PROFILE: Profile = {
  name: 'Guest',
  avatarUrl: 'https://api.dicebear.com/9.x/bottts-neutral/svg?seed=guest&backgroundColor=607d8b&radius=6',
  color: '#607d8b'
};

export const PROFILE_CREATION_INTERESTS = [
    { key: 'AI & Machine Learning', label: 'AI & Machine Learning', icon: BrainCircuitIcon },
    { key: 'Product Strategy', label: 'Product Strategy', icon: RoadmapIcon },
    { key: 'SEO & Growth', label: 'SEO & Growth', icon: GrowthIcon },
    { key: 'Team Leadership', label: 'Team Leadership', icon: UsersGroupIcon },
    { key: 'UI/UX Design', label: 'UI/UX Design', icon: DesignIcon },
];

export const CURATED_PATHS: { [key: string]: CuratedPath } = {
  'Recruiter': { title: "Recruiter's Top Picks", ids: [1, 8, 15, 5, 20] },
  'Founder': { title: "Founder's Focus: Impact & Innovation", ids: [26, 23, 22, 5, 12] },
  'Tech Lead': { title: "Tech Lead's Radar", ids: [2, 9, 21, 14, 22] },
  'Guest': { title: "Featured Highlights", ids: [1, 26, 2, 9, 13] },
};

export const SKILL_CATEGORIES = [
  {
    title: 'Leadership & Strategy',
    icon: LeadershipIcon,
    description: 'Leading teams and projects with a focus on strategic growth, data-driven decisions, and fostering a culture of innovation.',
    skills: [
      { name: 'Cross-functional Team Leadership', proficiency: 95, keywords: ['Leadership', 'Management', 'Hiring'], isCore: true, iconKey: 'teamLeadership', description: 'Proven ability to build, mentor, and scale high-performing, cross-functional teams of 50+ individuals, fostering collaboration and ownership.' },
      { name: 'Product Strategy & Roadmap', proficiency: 92, keywords: ['Product', 'Roadmap', 'Lifecycle'], isCore: true, iconKey: 'product', description: 'Expertise in defining product vision, creating data-informed roadmaps, and managing the entire product lifecycle from ideation to launch and iteration.' },
      { name: 'Content Strategy & SEO', proficiency: 98, keywords: ['SEO', 'Content Strategy', 'YoY Growth'], isCore: true, iconKey: 'contentStrategy', description: 'Over 9 years of experience driving organic growth through data-driven content strategies, technical SEO, and building scalable content engines.' },
      { name: 'Stakeholder Management', proficiency: 90, keywords: ['Stakeholder', 'C-Suite', 'Reporting'], isCore: false, iconKey: 'stakeholder', description: 'Skilled in aligning cross-functional teams and presenting clear, actionable insights to C-suite executives to drive strategic decisions.' },
      { name: 'Agile & Scrum Methodologies', proficiency: 85, keywords: ['Agile', 'Scrum', 'JIRA'], isCore: false, iconKey: 'agile', description: 'Proficient in applying Agile principles to manage complex projects, improve team velocity, and adapt to changing requirements.' },
    ]
  },
  {
    title: 'AI & Data Science',
    icon: DataScienceIcon,
    description: 'Applying Generative AI, machine learning, and advanced analytics to build innovative products and extract actionable insights.',
    skills: [
      { name: 'Generative AI & LLMs', proficiency: 95, keywords: ['GenAI', 'LLM', 'Gemini API'], isCore: true, iconKey: 'gen_ai', description: 'Deep, hands-on experience in applying LLMs (Gemini, GPT-4) to build innovative products, automate workflows, and create custom AI agents.' },
      { name: 'Prompt Engineering', proficiency: 96, keywords: ['Prompt Engineering', 'Fine-tuning'], isCore: true, iconKey: 'prompt', description: 'Advanced skills in designing, refining, and optimizing prompts for a wide range of generative models to ensure accurate, high-quality, and contextually relevant outputs.' },
      { name: 'AI/ML Prototyping', proficiency: 88, keywords: ['Prototyping', 'Streamlit', 'PyCaret'], isCore: false, iconKey: 'ml_prototyping', description: 'Rapidly building and deploying functional AI/ML prototypes and proof-of-concepts using tools like Streamlit and PyCaret for validation and user feedback.' },
      { name: 'Data Visualization & Analytics', proficiency: 94, keywords: ['Analytics', 'GA4', 'Tableau'], isCore: true, iconKey: 'data_viz', description: 'Expertise in translating complex datasets into compelling visual stories and actionable dashboards using GA4, Tableau, and Power BI.' },
      { name: 'Predictive Modeling', proficiency: 85, keywords: ['Predictive', 'Prophet', 'Scikit-learn'], isCore: false, iconKey: 'prophet', description: 'Experience in building time-series forecasting models and using libraries like Scikit-learn for predictive analytics.' },
    ]
  },
  {
    title: 'Technical & Content Tools',
    icon: ToolsIcon,
    description: 'A versatile toolkit for content creation, automation, and development, enabling end-to-end project execution.',
    skills: [
      { name: 'Instructional Design', proficiency: 92, keywords: ['Instructional Design', 'ADDIE', 'Blooms Taxonomy'], isCore: true, iconKey: 'instructional_design', description: 'Applying frameworks like ADDIE and Bloom\'s Taxonomy to create structured, engaging, and measurable learning experiences.' },
      { name: 'AI Media Generation', proficiency: 90, keywords: ['Midjourney', 'Sora', 'ElevenLabs'], isCore: false, iconKey: 'ai_media', description: 'Proficient in using a suite of AI tools for image (Midjourney), video (Sora, Veo), and audio (ElevenLabs) generation to enhance content quality.' },
      { name: 'AI Dev & Automation Tools', proficiency: 88, keywords: ['AI Studio', 'v0.dev', 'n8n'], isCore: false, iconKey: 'ai_dev_tools', description: 'Utilizing Google AI Studio, v0.dev for rapid UI generation, and n8n for workflow automation to accelerate development cycles.' },
      { name: 'YouTube & Video Production', proficiency: 95, keywords: ['YouTube SEO', 'Video Production', 'Audience Engagement'], isCore: true, iconKey: 'youtube', description: 'End-to-end expertise in YouTube content strategy, from SEO and scripting to production and analytics, achieving millions of views.' },
      { name: 'Articulate Storyline 360', proficiency: 85, keywords: ['Articulate', 'e-learning'], isCore: false, iconKey: 'articulate', description: 'Creating interactive, comic-based e-learning modules and custom animations to improve learner engagement and knowledge retention.' },
    ]
  }
];

export const PROJECT_CATEGORIES = [
    { title: 'Generative AI & Product', tags: ['GenAI', 'Product'] },
    { title: 'AI/ML & Data Science', tags: ['AI/ML', 'Data Science', 'Analytics'] },
    { title: 'Content, SEO & YouTube', tags: ['Content Strategy', 'SEO', 'YouTube', 'Content Creation'] },
    { title: 'Software & Web Development', tags: ['Java', 'React', 'TypeScript'] },
];

export const WHY_HIRE_ME_POINTS = [
    {
        icon: 'BrainCircuit',
        title: 'AI & Product Innovation',
        description: [
            { type: 'text' as 'text', content: "I don't just use AI; I architect it into products that solve real-world problems. My work transforms abstract technical potential into tangible, user-centric innovation. See it in action with the " },
            { type: 'link' as 'link', content: 'CareerGuru AI', targetType: 'item' as 'item', targetId: 26 },
            { type: 'text' as 'text', content: ' and the ' },
            { type: 'link' as 'link', content: 'AI Innovation Suite', targetType: 'item' as 'item', targetId: 5 },
            { type: 'text' as 'text', content: '.' },
        ],
    },
    {
        icon: 'ChartBar',
        title: 'Data-Driven Strategy & Growth',
        description: [
            { type: 'text' as 'text', content: "Data is the foundation of my strategy, not an afterthought. This approach delivered a " },
            { type: 'link' as 'link', content: '160% YoY traffic increase', targetType: 'item' as 'item', targetId: 1 },
            { type: 'text' as 'text', content: ' at Shiksha, powered by insights from ' },
            { type: 'link' as 'link', content: 'custom GA4 dashboards', targetType: 'item' as 'item', targetId: 15 },
            { type: 'text' as 'text', content: '.' },
        ],
    },
    {
        icon: 'UsersGroup',
        title: 'Cross-Functional Leadership',
        description: [
            { type: 'text' as 'text', content: 'Leadership is about multiplying impact. I cultivate high-performing teams by fostering a culture of radical ownership and innovation. I have a track record of ' },
            { type: 'link' as 'link', content: 'leading teams of 50+', targetType: 'item' as 'item', targetId: 8 },
            { type: 'text' as 'text', content: ' and collaborating with industry leaders from Google & NVIDIA.' },
        ],
    },
];

export const PLAYBOOK_PRINCIPLES = [
    {
        icon: 'ChartBar',
        title: 'User-Obsessed, Data-Informed',
        description: 'Great products start with deep user empathy. I blend qualitative insights with quantitative data to ensure every decision is grounded in a clear understanding of user needs and business impact.',
        relatedItemIds: [15, 14],
    },
    {
        icon: 'BrainCircuit',
        title: 'AI as a Co-pilot, Not Autopilot',
        description: 'I believe AI\'s true power lies in augmenting human creativity and efficiency. I architect systems where AI serves as a powerful partner, automating the mundane to free up teams for high-impact strategic work.',
        relatedItemIds: [5, 1],
    },
    {
        icon: 'Cog',
        title: 'Build Systems, Not Just Features',
        description: 'A single feature solves a problem; a system prevents it. I focus on building scalable, repeatable frameworks—be it for content generation, SEO, or team operations—that deliver compounding value over time.',
        relatedItemIds: [26, 23],
    },
    {
        icon: 'UsersGroup',
        title: 'Radical Ownership & High Agency',
        description: 'The best work comes from empowered teams. I foster a culture where every member is encouraged to take initiative, own their outcomes, and act as a leader within their domain.',
        relatedItemIds: [2, 8],
    },
];

export const ACHIEVEMENTS: Achievement[] = [
    { id: 'first_save', name: 'Collector', description: 'You saved your first item to your list.', criteria: (p) => p.savedItemsCount >= 1 },
    { id: 'five_saves', name: 'Curator', description: 'You saved 5 items to your list.', criteria: (p) => p.savedItemsCount >= 5 },
    { id: 'first_gen', name: 'AI Collaborator', description: 'You generated your first AI image.', criteria: (p) => p.imageGenerations >= 1 },
    { id: 'five_gens', name: 'Visionary', description: 'You generated 5 AI images.', criteria: (p) => p.imageGenerations >= 5 },
    { id: 'explorer', name: 'Explorer', description: 'You visited 3 different sections of the portfolio.', criteria: (p) => p.sectionsVisited.size >= 3 },
    { id: 'deep_diver', name: 'Deep Diver', description: 'You visited all main sections of the portfolio.', criteria: (p) => new Set(['#/', '#/experience', '#/projects', '#/skills', '#/mylist', '#/hire-me']).size <= p.sectionsVisited.size },
    { id: 'hacker', name: 'Hacker', description: 'You found your first easter egg.', criteria: (p) => p.easterEggsFound >= 1 },
];

export const GUIDED_TOUR_DATA: Record<string | number, TourPath> = {
    'start': {
        default: {
            title: "Guided Tour",
            prompt: "What's your primary goal for this visit?",
            options: [
                { label: "Explore innovative AI projects", targetId: 26, personaTag: 'innovation' },
                { label: "See proven leadership & growth", targetId: 1, personaTag: 'growth' },
            ]
        }
    },
    // From Senior Content Manager (Shiksha)
    1: {
        default: {
            prompt: "This role highlights massive SEO growth. Where to next?",
            options: [
                { label: "Show me the analytics skills behind this", targetId: 15, personaTag: 'technical' },
                { label: "I want to see more leadership examples", targetId: 8, personaTag: 'leadership' },
            ]
        },
        'innovation': {
             prompt: "You're focused on innovation. How did this growth engine get supercharged?",
            options: [
                { label: "Show me the AI tools he built", targetId: 5, personaTag: 'innovation' },
                { label: "How was this scaled for 3,000+ learners?", targetId: 18, personaTag: 'growth' },
            ]
        }
    },
    // From CareerGuru AI
    26: {
        default: {
            prompt: "CareerGuru AI showcases product vision. What's next?",
            options: [
                { label: "Show me another AI product", targetId: 23, personaTag: 'innovation' },
                { label: "How was the curriculum for a similar audience built?", targetId: 12, personaTag: 'technical' },
            ]
        },
        'growth': {
            prompt: "This project has huge market potential. Let's see another project focused on lead generation.",
            options: [
                { label: "Show me the IELTS Lead Gen platform", targetId: 22 },
                { label: "End Tour", targetId: 'end' },
            ]
        }
    },
     // ... add more paths as needed
};

export const DIRECTORS_CUT_QUESTIONS: InterviewQuestion[] = [
    { id: 101, question: "Can you elaborate on your leadership style and how you've managed large, cross-functional teams?", tags: ['Leadership', 8, 1] },
    { id: 102, question: "What was the biggest challenge in driving 160% YoY traffic growth at Shiksha, and how did you overcome it?", tags: ['SEO', 'Analytics', 'growth', 1, 15, 20] },
    { id: 103, question: "Walk me through your process for integrating Generative AI into a content lifecycle.", tags: ['GenAI', 'innovation', 1, 5] },
    { id: 104, question: "Tell me about the product strategy behind CareerGuru AI. What was the core user problem you aimed to solve?", tags: ['Product', 'GenAI', 'innovation', 26] },
    { id: 105, question: "How do you use data and analytics to inform your content and product decisions?", tags: ['Analytics', 'Data', 'technical', 15, 14] },
    { id: 106, question: "Describe your experience collaborating with industry experts from companies like Google and NVIDIA.", tags: ['Leadership', 'technical', 2, 12] },
];

export const FULL_PORTFOLIO_CONTEXT = JSON.stringify({
    about: ABOUT_ME_DATA,
    portfolio: PORTFOLIO_DATA,
    skills: SKILL_CATEGORIES,
}, null, 2);
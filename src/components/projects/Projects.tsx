import { ProjectLabel } from "./ProjectLabel"
import { ProjectProps } from "./Project"

export type ProjectsType = Record<string, ProjectProps>

export const Projects: ProjectsType = {
    "Shader Performance Research": {
        image: "/images/youtubelogo.png",
        title: "Shader Performance Research",
        labels: [
            <ProjectLabel title="Research" color="bg-label-skill"/>,
            <ProjectLabel title="AGSL" color="bg-label-language"/>,
            <ProjectLabel title="OpenGL ES" color="bg-label-software"/>,
        ],
        filters: ["Research", "AGSL", "OpenGL ES", "Android", "Shaders", "Computer Graphics"],
        githubLink: "https://github.com/Boommook/mqp-shader-performance-agsl",
        role: "Undergraduate Researcher",
        teamSize: 4,
        duration: "4 months (Ongoing)",
        reason: "YouTube-Sponsored Research - WPI MQP",
        description: "Investigating the performance of shader-driven visual effects for mobile user interfaces in collaboration with YouTube. My work focuses on Android graphics, including implementing blur algorithms, comparing rendering APIs, optimizing GPU resource management, and developing automated benchmarks that evaluate rendering performance under realistic UI workloads.",
        fill: false
    },
    "BrewBuddy": {
        image: "/images/projects/brewbuddy.jpg",
        title: "BrewBuddy",
        labels: [
            <ProjectLabel title="Web Dev" color="bg-label-skill"/>,
            <ProjectLabel title="TypeScript" color="bg-label-language"/>,
            <ProjectLabel title="React" color="bg-label-framework"/>,
            <ProjectLabel title="PostgreSQL" color="bg-label-database"/>,
            <ProjectLabel title="Next.js" color="bg-label-framework"/>,
        ],
        filters: ["TypeScript", "React", "PostgreSQL", "Next.js", "Git", "Web Development"],
        link: "https://brewbuddy-ashen.vercel.app/",
        githubLink: "https://github.com/Boommook/brewbuddy",
        role: "Developer",
        teamSize: 1,
        duration: "3 months",
        reason: "Graduate Human Computer Interaction \n (CS 546) and Continued Personal Project",
        description: "BrewBuddy is a web application that allows users to track and manage their homebrewing process. I created the application for my graduate HCI course, however I have continued to work on it as a personal project and for personal use. The application was created with React, PostgreSQL, and Node.js.",
        fill: true
    },
    "paRAnoia": {
        image: "/images/projects/paranoia.png",
        title: "paRAnoia",
        labels: [
            <ProjectLabel title="Game Development" color="bg-label-skill"/>,
            <ProjectLabel title="Leadership" color="bg-label-skill"/>,
            <ProjectLabel title="Unreal Engine" color="bg-label-software"/>,
        ],
        filters: ["Game Development", "Leadership", "Computer Graphics", "Unreal Engine", "Shaders"],
        role: "Technical Lead",
        link: "https://bossatron9000.itch.io/paranoia",
        githubLink: "https://github.com/Boommook/paranoia",
        teamSize: 6,
        duration: "2 months",
        reason: "Technical Game Development II \n(IMGD 4000)",
        description: "Developed a psychedelic experience game in Unreal Engine 5 as the technical lead of Psychedelic Camel Studios. My responsibilities include developing player controls, gameplay systems, and dynamic hallucination effects using custom materials, post-processing shaders, and Blueprints. These effects progressively distort the player's perception of their environment throughout the game.",
        video: "https://drive.google.com/file/d/1vhBdIqEZoTch9ad0EaWPlSZk3cZnJPvn/view?resourcekey",
        fill: true
    },
    "Creative GPU Programming": {
        image: "/images/imgd_4300/final.png",
        title: "Creative GPU Programming",
        labels: [
            <ProjectLabel title="Computer Graphics" color="bg-label-skill"/>,
            <ProjectLabel title="WGSL" color="bg-label-language"/>,
            <ProjectLabel title="JavaScript" color="bg-label-language"/>,
            <ProjectLabel title="WebGPU" color="bg-label-software"/>,
        ],
        filters: ["Computer Graphics", "Shaders", "WGSL", "WebGPU", "JavaScript"],
        role: "Graphics Programmer",
        teamSize: 1,
        duration: "2 months (ongoing)",
        reason: "Graphics, Simulation, and Aesthetics \n(IMGD 4300)",
        description: "Developed a collection of interactive computer graphics projects using WebGPU, WGSL, and JavaScript. These projects explore real-time shader programming, GPU shaders, particle systems, procedural visual effects, and interactive simulations. Each project includes documentation and an interactive demonstration.",
        link: "/imgd_4300",
        fill: true
    },
    "Covid Chase": {
        image: "/images/projects/covidchasegame.jpg",
        title: "Covid Chase",
        labels: [
            <ProjectLabel title="Game Development" color="bg-label-skill"/>,
            <ProjectLabel title="C#" color="bg-label-language"/>,
            <ProjectLabel title="Unity" color="bg-label-software"/>
        ],
        filters: ["Game Development", "C#", "Unity"],
        githubLink: "https://github.com/Boommook/Covid-Chase",
        role: "Developer",
        teamSize: 1,
        duration: "1.5 years",
        reason: "Personal Project",
        fill: true,
        description: "Covid Chase is a 2D, local-multiplayer, Covid-themed tag game created on Unity. The project began as a way for me to learn Unity and game development, as well as improve my programming skills, but evolved into much more. I began the game in May of 2024, and though it is playable, I am still working on it. Try it out by clicking the button below and following the instructions in the README!"
    },
    "Mass General Brigham Application": {
        image: "/images/projects/mgbsite.jpg",
        title: "Mass General Brigham App",
        labels: [
            <ProjectLabel title="Web Dev" color="bg-label-skill"/>,
            <ProjectLabel title="Leadership" color="bg-label-skill"/>,
            <ProjectLabel title="TypeScript" color="bg-label-language"/>,
            <ProjectLabel title="React" color="bg-label-framework"/>,
            <ProjectLabel title="PostgreSQL" color="bg-label-database"/>
        ],
        filters: ["Leadership", "TypeScript", "React", "PostgreSQL", "Node.js", "Git", "Web Development"],
        link: "https://www.massgeneralbrigham.co/",
        role: "Senior Lead Front-End Developer",
        teamSize: 10,
        duration: "2 months",
        reason: "Software Engineering (CS 3733)",
        description: "Developed an application for the Mass General Brigham Hospital. The application featured hospital pathfinding, service request components, an employee forum, and calendar. The application was created with React, Express, PostgreSQL.",
        fill: true
    },
    "Network Path Analyzer": {
        image: "/images/projects/network_path_analyzer.png",
        title: "Network Path Analyzer",
        labels: [
            <ProjectLabel title="Computer Networks" color="bg-label-skill"/>,
            <ProjectLabel title="Python" color="bg-label-language"/>,
            <ProjectLabel title="Research" color="bg-label-skill"/>,
        ],
        filters: ["Computer Networks", "Python", "Research"],
        githubLink: "https://github.com/Boommook/network-path-analyzer",
        role: "Developer & Researcher",
        teamSize: 1,
        duration: "1 month",
        reason: "Graduate Computer Networks (CS 513)",
        description: "Developed a cross-platform (Windows and Linux) network analysis tool in Python for my graduate Computer Networks course. The tool automates the collection, analysis, and visualization of network performance metrics, including round-trip latency, packet loss, and routing paths. Check out the repository to find my report and instructions to run the project.",
        fill: true
    },
    "Memory of Nations Interactive Map": {
        image: "/images/projects/MoN_Map.jpg",
        title: "MoN Interactive Map",
        labels: [
            <ProjectLabel title="Web Dev" color="bg-label-skill"/>,
            <ProjectLabel title="TypeScript" color="bg-label-language"/>,
            <ProjectLabel title="React" color="bg-label-framework"/>,
            <ProjectLabel title="MySQL" color="bg-label-database"/>
        ],
        filters: ["TypeScript", "React", "MySQL", "Git", "Node.js", "Web Development"],
        githubLink: "https://github.com/Jakefoley88/PostBellum_InteractiveMap.git",
        role: "Lead Front-End Developer",
        teamSize: 4,
        duration: "2 months",
        reason: "Third Year Capstone Project (IQP)",
        fill: true,
        description: "Developed an interactive map that improves engagement and connection with historical testimonies from the 20th and 21st centuries outside of the Czech Republic, collected and preserved by Post Bellum. The map will be integrated into the Memory of Nations website once Post Bellum addresses internal technical issues."
    },
    "23 Dover Street": {
        image: "/images/projects/23DoverHome.jpg",
        title: "23 Dover Street",
        labels: [
            <ProjectLabel title="Game Development" color="bg-label-skill"/>,
            <ProjectLabel title="C++" color="bg-label-language"/>,
            <ProjectLabel title="SFML" color="bg-label-software"/>
        ],
        filters: ["Game Development", "C++", "SFML", "Git"],
        githubLink: "https://github.com/jpisano05/23Dover",
        role: "Co-Developer",
        teamSize: 2,
        duration: "2 months",
        reason: "Technical Game Development I (IMGD 3000)",
        video: "https://youtu.be/U44Oi179s4c?si=bmhccmt7mINZBykS",
        description: "Followed the professor’s textbook to create his 2D game engine, Dragonfly, with C++ and SFML. Afterwards, I worked with a partner to use the engine to develop a tower defense game based on the mouse infestation of an apartment. The game features sprites made from text, a variety of traps, currency, and ramping intensity.",
        fill: true
    },
    "Daydreams of Change": {
        image: "/images/projects/daydreamsofchange.png",
        title: "Daydreams of Change",
        labels: [
            <ProjectLabel title="Game Development" color="bg-label-skill"/>,
            <ProjectLabel title="Unreal Engine" color="bg-label-software"/>
        ],
        filters: ["Game Development", "Unreal Engine", "Git"],
        link: "https://janewaffle.itch.io/daydreams-of-change",
        role: "Programmer",
        teamSize: 8,
        duration: "1 month",
        reason: "Game Design Internship",
        description: "Daydreams of Change is a singleplayer game that I helped make in a group of 8 on Unreal Engine 5​ as a game design intern for Climate Jam 2024. During the jam, I was one of my group's programmers and learned UE5 from scratch. Feel free to click the button below to see our game's submission page and play it."
    },
    "3D Model of Castle": {
        image: "/images/projects/castlerender.jpg",
        title: "3D Model of Castle",
        labels: [
            <ProjectLabel title="3D Modeling" color="bg-label-skill"/>,
            <ProjectLabel title="Blender" color="bg-label-software"/>,
        ],
        filters: ["3D Modeling", "Blender"],
        link: "https://drive.google.com/file/d/1crgepynquZvkS3EfK7MlNZ7AdyQLc1qc/view",
        role: "Modeler",
        teamSize: 1,
        duration: "2 months",
        reason: "High School Project",
        video: "https://drive.google.com/file/d/1crgepynquZvkS3EfK7MlNZ7AdyQLc1qc/preview",
        description: "Rendered animation of my 3D modeled low-poly castle that circles the castle, zooming in and out. I used Blender to model everything, and made multiple features animated. This was created during my senior year of high school, during which I taught myself Blender. The button below will bring you to the file to watch the video itself, check it out!",
        fill: true
    },
    "Osprey App": {
        image: "/images/projects/osprey.jpg",
        title: "School Benchmarking App",
        labels: [
            <ProjectLabel title="Web Dev" color="bg-label-skill"/>,
            <ProjectLabel title="PostgreSQL" color="bg-label-database"/>,
            <ProjectLabel title="TypeScript" color="bg-label-language"/>,
            <ProjectLabel title="React" color="bg-label-framework"/>,
        ],
        filters: ["TypeScript", "React", "PostgreSQL", "Node.js", "Git", "Web Development"],
        githubLink: "https://github.com/romdotdog/cs4241-team-a",
        role: "Software Engineer",
        teamSize: 6,
        duration: "2 months",
        reason: "Webware (CS 4241)",
        description: "Worked for Osprey Software to develop a school benchmarking application. Our extensive application features both analytical and comparative dashboards to view KPIs, as well as benchmark forms to submit yearly data. The app is accompanied by multiple AI agents to enhance user experience and navigation."
    },
    "Spreadsheet App": {
        image: "/images/projects/spreadsheet.jpg",
        title: "Spreadsheet",
        labels: [
            <ProjectLabel title="Web Dev" color="bg-label-skill"/>,
            <ProjectLabel title="Java" color="bg-label-language"/>,
            <ProjectLabel title="React" color="bg-label-framework"/>,
        ],
        filters: ["Java"],
        githubLink: "https://github.com/WPI-CS4233-2026C/termproject-Boommook",
        role: "Object-Oriented Designer",
        teamSize: 1,
        duration: "2 months",
        reason: "Object-Oriented Analysis & Design (CS 4233)",
        fill: true,
        description: "Built upon provided code to develop a functional spreadsheet application with a focus on object-oriented design. The spreadsheet implements design patterns such as composition, observer, and factory. Explore my Github repository for the spreadsheet to learn more!"
    },
    "Thorkell 3D Model": {
        image: "/images/projects/thorkellproject.jpg",
        title: "Thorkell 3D Model",
        labels: [
            <ProjectLabel title="3D Modeling" color="bg-label-skill"/>,
            <ProjectLabel title="3D Painting" color="bg-label-skill"/>,
            <ProjectLabel title="ZBrush" color="bg-label-software"/>
        ],
        filters: ["3D Modeling", "3D Painting", "ZBrush", "Maya"],
        link: "https://drive.google.com/drive/folders/11NZuhAcbMwbKFAJCDE1190WE-ew8qxQo?usp=sharing",
        role: "Modeler",
        teamSize: 1,
        duration: "1 month",
        reason: "3D Modeling I (IMGD 2101)",
        fill: true,
        description: "I used ZBrush to 3D model and paint the character, 'Thorkell', from Vinland Saga in an A-pose for 3D Modeling I or AR/IMGD 2101 at WPI. This was a fairly simple project that took just a few weeks, but it was a good benchmark of my growth in 3D modeling. If you'd like to see more views of my model, click the button below!"
    },
    "The Other Side": {
        image: "/images/projects/theotherside.jpg",
        title: "The Other Side",
        labels: [
            <ProjectLabel title="Game Development" color="bg-label-skill"/>,
            <ProjectLabel title="Leadership" color="bg-label-skill"/>
        ],
        filters: ["Game Development", "Leadership"],
        link: "https://boommook.github.io/Cole-Bennett-Website/images/Rule%20Sheet%206.0.pdf",
        role: "Project Manager",
        teamSize: 4,
        duration: "1 month",
        reason: "Digital Game Design (IMGD 2900)",
        description: "The Other Side is a strategic competitive board game to be played with 4 friends! I led my group of 4 as project lead to make this game in Digital Game Design I. We were limited to making the rules fit on the front and back of a page and able to be played with common school or home items. Making this game helped me develop my game development and design skills."
    }
}

"use client"
import { TechLabel } from "@/components/TechnologyLabel";
import { FC, useLayoutEffect, useRef, useState } from "react"
import Image from 'next/image';
import WPIEducationCard from "@/components/WPIEducationCard";
import { ExperienceCard } from "@/components/ExperienceCard";
import { OtherTechLabels } from "@/components/OtherTechLabels";
import { SkillLogo } from "@/components/SkillLogo";
import { RevealText } from "@/components/RevealText";
import { withBasePath } from "@/lib/paths";
import { ColePicsCarousel } from "@/components/ColePicsCarousel";

type AboutPageProps = {
    images: string[];
}

const AboutPage: FC<AboutPageProps> = ({ images }) => {
    return(
        <div className="flex flex-col w-full">
            <div className="flex flex-col w-full">
                    <h1 className="mt-12 mb-2 text-gray">About Me</h1>
                    <hr className="border-cyan border-3 mb-0 w-60 rounded-2xl mx-auto"/>
                </div>
            <div className="flex justify-center items-center flex-col md:flex-row mx-10 md:mx-30 gap-2 md:gap-8">
                <ColePicsCarousel images={images} />
                <RevealText className="mb-4 md:mb-0 w-full min-w-0 text-dark-turquoise" delay={0.15}>
                    Hello! I am Nicholas &quot;Cole&quot; Bennett!
                    <br /><br />
                    I am a senior at Worcester Polytechnic Institute pursuing a double major in Computer Science and Interactive Media & Game Development, with plans to complete my master's degree in Computer Science in 2028.
                    <br /><br />
                    I am particularly interested in computer graphics, human-computer interaction, software engineering, and artificial intelligence. I enjoy exploring the intersection of technology and design, whether through developing interactive applications, programming visual effects, or creating immersive experiences.
                    <br /><br />
                    I am currently conducting research for my senior capstone project in collaboration with YouTube, investigating the performance and implementation of shader-driven visual effects on mobile devices.
                    <br /><br />
                    Previously, I worked as a Software Engineer Intern at Black-I Robotics and a Web Design Associate at NeuroSync, gaining professional experience in robotics software, full-stack development, and user interface design.
                    <br /><br />
                    Outside of programming, I enjoy playing ultimate frisbee, playing and creating video games, brewing mead, and working out. I also serve as a captain of WPI's Men's Ultimate Frisbee team and as an Events Coordinator for Upsilon Pi Epsilon.
                    <br /><br />
                    Feel free to explore my projects or reach out if you'd like to learn more about my work!
                    
                </RevealText>
            </div>
            <div className="flex flex-col justify-center items-center !bg-gray/5 gap-4 py-4 pb-8 ">

                <div className="flex flex-col justify-center items-center w-fit">
                    <h1 className="mt-6 mb-4 text-gray">My Skills</h1>
                    <hr className="border-cyan border-3 mb-8 w-60 rounded-2xl mx-auto"/>
                </div>

                <div className="flex flex-col justify-center items-center gap-12">
                    <div className="flex flex-col justify-center items-center gap-4">
                        <h1 className="text-2xl font-semibold">Programming Languages</h1>
                        <div className="flex flex-wrap justify-center items-center gap-5 md:gap-10 gap-y-2! px-4 max-w-3xl">
                                <SkillLogo src={withBasePath("/images/skills/clogo.png")} alt="C" onClick={() => window.open("https://en.wikipedia.org/wiki/C_(programming_language)", "_blank")}/>
                                <SkillLogo src={withBasePath("/images/skills/c++logo.png")} alt="C++" onClick={() => window.open("https://en.wikipedia.org/wiki/C%2B%2B", "_blank")}/>
                                <SkillLogo src={withBasePath("/images/skills/csharplogo.png")} alt="C#" onClick={() => window.open("https://en.wikipedia.org/wiki/C_Sharp_(programming_language)", "_blank")}/>
                                <SkillLogo src={withBasePath("/images/skills/javalogo.png")} alt="Java" large onClick={() => window.open("https://www.java.com/en/", "_blank")}/>
                                <SkillLogo src={withBasePath("/images/skills/pythonlogo.png")} alt="python" onClick={() => window.open("https://www.python.org/", "_blank")}/>
                                <SkillLogo src={withBasePath("/images/skills/typescriptlogo.png")} alt="TypeScript" onClick={() => window.open("https://www.typescriptlang.org/", "_blank")}/>
                                <SkillLogo src={withBasePath("/images/skills/javascriptlogo.jpg")} alt="JavaScript" onClick={() => window.open("https://www.javascript.com/", "_blank")}/>
                                <SkillLogo src={withBasePath("/images/skills/racketlogo.png")} alt="Racket" onClick={() => window.open("https://racket-lang.org/", "_blank")}/>
                                <SkillLogo src={withBasePath("/images/skills/latexlogo.png")} alt="LaTex" large onClick={() => window.open("https://www.latex-project.org/", "_blank")}/>
                        </div>
                    </div>
                    
                    <div className="flex flex-col justify-center items-center gap-4">
                        <h1 className="text-2xl font-semibold">Web Development</h1>
                        <div className="flex flex-wrap justify-center items-center gap-5 md:gap-10 px-4 max-w-4xl">
                            <SkillLogo src={withBasePath("/images/skills/reactlogo.svg")} alt="React" onClick={() => window.open("https://react.dev/", "_blank")}/>
                            <SkillLogo src={withBasePath("/images/skills/nextjs-logo.png")} alt="Next.js" onClick={() => window.open("https://nextjs.org/", "_blank")}/>
                            <SkillLogo src={withBasePath("/images/skills/nodejs-logo.svg")} alt="Node.js" onClick={() => window.open("https://nodejs.org/", "_blank")}/>
                            <SkillLogo src={withBasePath("/images/skills/express-logo.png")} alt="Express" onClick={() => window.open("https://expressjs.com/", "_blank")}/>                        </div>
                    </div>

                    <div className="flex flex-col justify-center items-center gap-4">
                        <h1 className="text-2xl font-semibold">Game Development</h1>
                        <div className="flex flex-wrap justify-center items-center gap-5 md:gap-10 px-4 max-w-3xl">
                            <SkillLogo src={withBasePath("/images/skills/unrealenginelogo.png")} alt="Unreal Engine" onClick={() => window.open("https://www.unrealengine.com/en-US", "_blank")}/>
                            <SkillLogo src={withBasePath("/images/skills/unitylogo.svg")} alt="Unity" onClick={() => window.open("https://unity.com/", "_blank")}/>
                        </div>
                    </div>

                    <div className="flex flex-col justify-center items-center gap-4">
                        <h1 className="text-2xl font-semibold">Graphics Programming Languages</h1>
                        <div className="flex flex-wrap justify-center items-center gap-5 md:gap-10 px-4 max-w-3xl">
                            <TechLabel title="WGSL" link="https://www.w3.org/TR/WGSL/" />
                            <TechLabel title="WebGPU" link="https://webgpu.org/" />
                            <TechLabel title="OpenGL ES" link="https://www.khronos.org/opengles/" />
                            <TechLabel title="AGSL" link="https://developer.android.com/develop/ui/views/graphics/agsl" />
                            <TechLabel title="HLSL" link="https://learn.microsoft.com/en-us/windows/win32/direct3dhlsl/dx-graphics-hlsl" />
                        </div>
                    </div>

                    <div className="flex flex-col justify-center items-center gap-4">
                        <h1 className="text-2xl font-semibold">Databases</h1>
                        <div className="flex flex-wrap justify-center items-center gap-5 md:gap-10 px-4 max-w-3xl">
                            <SkillLogo src={withBasePath("/images/skills/mongodb-logo.png")} alt="MongoDB" onClick={() => window.open("https://www.mongodb.com/", "_blank")}/>
                            <SkillLogo src={withBasePath("/images/skills/mysql-logo.png")} alt="MySQL" onClick={() => window.open("https://www.mysql.com/", "_blank")}/>
                            <SkillLogo src={withBasePath("/images/skills/postgresql-logo.png")} alt="PostgreSQL" onClick={() => window.open("https://www.postgresql.org/", "_blank")}/>
                        </div>
                    </div>

                    <div className="flex flex-col justify-center items-center gap-4">
                        <h1 className="text-2xl font-semibold">Other Technologies</h1>
                    <OtherTechLabels />
                </div>
                </div>

                

            </div>
            <div className="flex justify-center flex-col md:flex-row py-4 gap-[6%] mb-8">
                <div className="flex flex-col justify-start items-center">
                    <h1 className="mt-6 mb-2 text-gray">Education</h1>
                    <hr className="border-cyan border-3 mb-8 w-60 rounded-2xl mx-auto"/>
                    <WPIEducationCard />
                </div>
                <div className="flex flex-col justify-start items-center">
                    <h1 className="mt-6 mb-2 text-gray">Experience</h1>
                    <hr className="border-cyan border-3 mb-8 w-60 rounded-2xl mx-auto"/>
                    <div className="flex flex-col justify-center items-center gap-4">
                    <ExperienceCard
                        company="YouTube-Sponsored Research - WPI MQP"
                        position="Undergraduate Researcher"
                        location="Worcester, MA"
                        duration="August 2026 - Present"
                        responsibilities={[
                            "Investigating shader-driven UI effects and their performance on mobile devices in collaboration with YouTube's Design System Foundations team.",
                            "Developing Android rendering implementations and benchmarks using AGSL and OpenGL ES.",
                            "Evaluating shader reuse, GPU memory utilization, rendering latency, and graphics pipeline performance.",
                            "Designing automated benchmarking and data collection workflows to support cross-platform comparisons."
                        ]}
                        image="/images/youtubelogo.png"
                        link="https://github.com/Boommook/mqp-shader-performance-agsl"
                    />
                    <ExperienceCard
                        company="Black-I Robotics"
                        position="Software Engineer Intern"
                        location="Boston, MA"
                        duration="June - August 2025"
                        responsibilities={["Worked in a fast-paced environment to develop a dashboard to track the status and location of robots", "Revamped the control panel for Black-I's robotic arms", "Implemented data tracking with MongoDB Atlas and added logging for errors and activity"]}
                        image="/images/blacki.png"
                        link="https://www.blackirobotics.com/"
                    />
                    <ExperienceCard
                        company="NeuroSync | Every Great Reason"
                        position="Web Design Associate"
                        location="Holliston, MA"
                        duration="July - August 2026"
                        responsibilities={["Developed responsive websites for NeuroSync and the Every Great Reason Foundation","Worked hand-in-hand with the CEO to implement his vision for the foundation's website", "Built custom HTML, CSS, and JavaScript components to improve usability and visual design"]}
                        image="/images/egr.jpg"
                        link="https://everygreatreason.org/"
                    />
                    <ExperienceCard
                        company="IndieCade"
                        position="Game Design Intern"
                        location="Remote"
                        duration="June - July 2024"
                        responsibilities={["Worked with a group of 8 as a programmer to create Daydreams of Change in Unreal Engine 5 for IndieCade's Climate Jam 2024", "Playtested and reviewed other jam submissions regularly"]}
                        image="/images/indiecadelogo.png"
                        link="https://www.indiecade.com/"
                    />
                    <ExperienceCard
                        company="Bruegger's Bagels & Jamba Juice"
                        position="Team Member"
                        location="Bedford, MA"
                        duration="July - September 2021"
                        responsibilities={["Worked on the line with my coworkers to create smoothies and bagel sandwiches", "Resolved and handled customer interactions, inquiries, and issues"]}
                        image="/images/brueggerslogo.svg"
                        link="https://www.brueggers.com/"
                    />
                    </div>
                </div>
            </div>
        </div>
    );
}

export default AboutPage;

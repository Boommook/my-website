
import { withBasePath } from "@/lib/paths";

function WPIEducationCard(){
    return (
        <div className="shadow-lg w-[85%] md:w-150 h-fit border-2 rounded-xl border-tangerine/30 p-4 bg-lightgray">
             <div className="flex items-start">
                <img src={withBasePath("/images/wpilogo.png")} alt="WPI Logo" className="w-20 mt-2 mr-4 rounded-lg p-2 bg-white hover:cursor-pointer" onClick={() => window.open("https://www.wpi.edu/", "_blank")}/>
                <div>
                    <h2 className="text-md md:text-xl font-semibold text-gray">Worcester Polytechnic Institute</h2>
                    <h3 className="text-sm md:text-md font-semibold text-gray/85">BS, Computer Science and Interactive Media & Game Development 2027/</h3>
                    <h3 className="text-sm md:text-md font-semibold text-gray/85">MS, Computer Science 2028</h3>
                    <h4 className="text-gray/70 text-sm mb-4">GPA: 3.95/4.0</h4>
                </div>
            </div>
            <div className="space-y-[2%] flex flex-col">
                <div>
                    <div className="w-fit">
                        <h3 className="text-gray text-sm md:text-[16px] mb-1 font-semibold">Coursework</h3>
                        <hr className="border-cyan border-2 w-[110%] mb-2 rounded-2xl"/>
                    </div>
                    <div className="flex flex-col gap-2 pl-2">
                        <div>
                            <h3 className="text-gray text-sm md:text-[16px] mb-0 font-semibold">Graduate</h3>
                            <p className="text-gray/80">Human-Computer Interaction, Computer Graphics, Machine Learning, Computer Networks</p>
                        </div>
                        <div>
                            <h4 className="text-gray text-sm md:text-[16px] mb-0 font-semibold">Undergraduate</h4>
                            <p className="text-gray/80">Software Engineering, Object-Oriented Design, Technical Game Development,
                        Intro to AI, Linear Algebra, Operating Systems, Discrete Math, Systems Engineering, Webware, Database Systems</p>
                        </div>

                    </div>
                </div>
                <div className="flex justify-between gap-[4%]">
                    <div className="w-1/2">
                        <div className="w-fit">
                            <h3 className="text-gray text-sm md:text-[16px] mb-1 font-semibold">Achievements</h3>
                            <hr className="border-cyan border-2 mb-2 w-[110%] rounded-2xl"/>
                        </div>
                        <ul className="list-disc pl-5 text-gray/80 text-sm md:text-[16px]">
                            <li>Charles O. Thompson Scholar<br/> <p className="italic">(2024)</p></li>
                            <li>Dean's List <p className="italic">(All semesters)</p></li>
                            <li>Upsilon Pi Epsilon the Computer Science Honors Society <br/><p className="italic">(2024 - Present)</p></li>
                        </ul>
                    </div>
                    <div className="w-1/2">
                        <div className="w-fit">
                            <h3 className="text-gray text-sm md:text-[16px] mb-1 font-semibold">Activities</h3>
                            <hr className="border-cyan border-2 mb-2 w-[110%] rounded-2xl"/>
                        </div>
                        <ul className="list-disc pl-2 text-gray/80 text-sm md:text-[16px]">
                            <li>PR Chair, Ultimate Frisbee Team <p className="italic">(2025 & 2026)</p></li>
                            <li>Event Coordinator, Upsilon Pi Epsilon <br/><p className="italic">(2026)</p></li>
                            <li>Member, Outing Club</li>
                            <li>Member, IMGD Colloquiums</li>
                        </ul>

                    </div>
                </div>
            </div>
        </div>
    )
}

export default WPIEducationCard;
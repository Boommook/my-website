import { withBasePath } from "@/lib/paths";
import {
    Collapsible,
    CollapsibleContent,
    CollapsibleTrigger,
  } from "@/components/ui/collapsible"
import { Card, CardContent } from "@/components/ui/card"

type ExperienceCardProps = {
    company: string;
    position: string;
    location: string;
    image: string;
    link: string;
    duration: string;
    responsibilities: string[];
}

export const ExperienceCard = ({ company, position, location, responsibilities, image, link, duration }: ExperienceCardProps) => {
    return (
        <Card className="shadow-lg w-[85%] md:w-175 h-fit border-2 rounded-xl border-tangerine/30 p-2 bg-lightgray ">
            <CardContent className="px-2 md:px-4">
            <Collapsible className="data-open:bg-muted ">
                <CollapsibleTrigger className="w-full hover:cursor-pointer!">
                    <div className="flex items-center">
                        <img src={withBasePath(image)} alt={company} className="w-20 mt-2 mb-4 mr-4 rounded-lg hover:opacity-75" onClick={() => window.open(link, "_blank")}/>
                        <div className="hover:cursor-pointer flex flex-col items-start md:items-start">
                            <h2 className="text-md md:text-xl font-semibold text-gray text-left">{position}</h2>
                            <h3 className="text-sm md:text-lg font-semibold text-gray/80 text-left">{company}</h3>
                            <h4 className="text-gray/50 text-xs mb-4 text-left">{duration} | {location}</h4>
                        </div>
                    </div>
                </CollapsibleTrigger>
                <CollapsibleContent>
                    <p className="mb-4 text-sm md:text-[16px] list-disc text-gray/80 bg-gray/3 p-2 rounded-md"> 
                    <ul className="list-disc pl-5 text-gray/80 text-sm md:text-[16px]">
                        {responsibilities.map((responsibility) => (
                            <li key={responsibility}>{responsibility}</li>
                        ))}
                    </ul>
                </p>
                </CollapsibleContent>
            </Collapsible>
            </CardContent>
        </Card>
    )
}
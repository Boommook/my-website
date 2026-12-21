import {
    Alert,
    AlertDescription,
    AlertTitle,
  } from "@/components/ui/alert"
import { InfoIcon, X } from "lucide-react"
import { useState } from "react"
import { Button } from "./ui/button"

  export const ProjectInfoPopup = () => {
    const [showPopup, setShowPopup] = useState(true)
    return (
        showPopup && (
        <Alert className="hidden lg:flex absolute top-20 w-fit max-w-md right-4 xl:right-10 flex-row justify-between items-start gap-2
         shadow-md border-2 border-tangerine/20 rounded-xl px-2 py-1">
            <InfoIcon className="!text-cyan/80 mt-1" />
            <AlertTitle className="my-auto pt-[2px] flex flex-col gap-1">
              <span>
                Click a project to view more information. 
              </span>
              <span>
                Hover a thumbnail to view the video, if one is available.
              </span>
            </AlertTitle>
            <Button variant="ghost" aria-label="Dismiss project card hint"
            className="hover:cursor-pointer hover:text-tangerine focus-visible:outline-2 focus-visible:outline-tangerine" onClick={() => setShowPopup(false)}><X
            className="w-4 h-4 " /></Button>
        </Alert>
        )
    )
  }

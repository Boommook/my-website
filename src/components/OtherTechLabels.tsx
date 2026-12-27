import { useLayoutEffect, useRef, useState } from "react";
import { TechLabel } from "./TechnologyLabel";

const OTHER_TECH_LABELS = [
    { title: "Git", link: "https://en.wikipedia.org/wiki/Git" },
    { title: "Linux", link: "https://www.linux.org/" },
    { title: "ROS 2", link: "https://www.ros.org/" },
    { title: "Docker", link: "https://www.docker.com/" },
    { title: "Android Studio", link: "https://developer.android.com/studio" },
] as const;

export const OtherTechLabels = () => {
    const measureRef = useRef<HTMLDivElement>(null);
    const [maxWidth, setMaxWidth] = useState<number | null>(null);

    useLayoutEffect(() => {
        const el = measureRef.current;
        if (!el) return;

        const updateMaxWidth = () => {
            const labels = el.querySelectorAll<HTMLElement>("[data-tech-label]");
            let max = 0;
            labels.forEach((node) => {
                max = Math.max(max, Math.ceil(node.getBoundingClientRect().width));
            });
            setMaxWidth((prev) => (prev === max ? prev : max));
        };

        updateMaxWidth();

        const resizeObserver = new ResizeObserver(updateMaxWidth);
        resizeObserver.observe(el);
        el.querySelectorAll<HTMLElement>("[data-tech-label]").forEach((node) => {
            resizeObserver.observe(node);
        });

        const mediaQuery = window.matchMedia("(min-width: 768px)");
        mediaQuery.addEventListener("change", updateMaxWidth);
        window.addEventListener("resize", updateMaxWidth);

        let cancelled = false;
        document.fonts?.ready.then(() => {
            if (!cancelled) updateMaxWidth();
        });

        return () => {
            cancelled = true;
            resizeObserver.disconnect();
            mediaQuery.removeEventListener("change", updateMaxWidth);
            window.removeEventListener("resize", updateMaxWidth);
        };
    }, []);

    const width = maxWidth ?? undefined;

    return (
        <>
            {/* Hidden row used only to measure the widest label */}
            <div
                ref={measureRef}
                className="absolute opacity-0 pointer-events-none inline-flex flex-nowrap w-max"
                aria-hidden
            >
                {OTHER_TECH_LABELS.map(({ title, link }) => (
                    <TechLabel key={title} title={title} link={link} />
                ))}
            </div>
            <div className="flex justify-center items-center gap-4 flex-col md:flex-row">
                    <div className="flex flex-col md:flex-row gap-2 justify-center items-center md:items-end md:justify-end">
                        {OTHER_TECH_LABELS.map(({ title, link }) => (
                            <TechLabel key={title} title={title} link={link} width={width} />
                        ))}
                    </div>
            </div>
        </>
    );
}

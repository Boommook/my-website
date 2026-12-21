"use client";
import { KeyboardEvent, ReactNode, useEffect, useId, useRef, useState } from "react";
import { SquareArrowOutUpRight } from "lucide-react";
import { ProjectInfo } from "./ProjectInfo";
import { DriveVideoEmbed, isYoutubeUrl, YoutubeVideoEmbed } from "./VideoEmbed";
import { ProjectLabels } from "./ProjectLabels";
import { withBasePath } from "@/lib/paths";
import { GithubIcon } from "@/components/icons/lucide-github";
export type ProjectProps = {
  image: string;
  title: string;
  labels: ReactNode[];
  description: string;
  filters: string[];
  link?: string;
  githubLink?: string;
  role?: string;
  teamSize?: number;
  duration?: string;
  reason?: string;
  video?: string;
  fill?: boolean;
};

const cardShell =
  "project-card-face flex min-w-0 w-full flex-col items-center justify-start overflow-hidden rounded-2xl border-2 border-gray bg-gray shadow-md shadow-gray-600";
const mediaHeight = "h-48 w-full sm:h-56 lg:h-64";

function ProjectCardFooter({
  title,
  children,
}: {
  title: string;
  children: ReactNode;
}) {
  return (
    <div className="project-card-footer min-w-0 w-full border-t-2 border-tangerine p-2">
      <h2 className="break-words justify-center py-2 pb-2 text-center text-2xl font-semibold text-silver">
        {title}
      </h2>
      <div className="flex justify-center">{children}</div>
    </div>
  );
}

function ProjectThumbnail({
  image,
  title,
  fill,
}: Pick<ProjectProps, "image" | "title" | "fill">) {
  const imageSrc = withBasePath(image);

  if (fill) {
    return (
      <img
        src={imageSrc}
        alt={title}
        className="absolute inset-0 h-full w-full object-cover"
        loading="lazy"
        decoding="async"
      />
    );
  }

  return (
    <>
      <img
        src={imageSrc}
        alt=""
        aria-hidden="true"
        className="project-card-blur-bg absolute inset-0 h-full w-full object-cover opacity-60 blur-sm"
        loading="lazy"
        decoding="async"
      />
      <div className="relative z-10 flex h-full w-full items-center justify-center">
        <img
          src={imageSrc}
          alt={title}
          className="max-h-full max-w-full object-contain"
          loading="lazy"
          decoding="async"
        />
      </div>
    </>
  );
}

const previewFadeMs = 300;

function DriveHoverVideo({
  url,
  onLoad,
}: {
  url: string;
  onLoad?: () => void;
}) {
  return (
    <div className="absolute inset-0 z-10 overflow-hidden">
      <div className="project-card-drive-scale absolute left-0 top-0 h-[200%] w-[200%] origin-top-left">
        <DriveVideoEmbed
          url={url}
          autoplay
          className="h-full w-full border-0"
          onLoad={onLoad}
        />
      </div>
      <div className="absolute top-14 right-0 bottom-0 left-0" />
      <div className="absolute top-0 bottom-0 left-0 right-14" />
    </div>
  );
}

function ProjectCardFrontMedia({
  image,
  title,
  video,
  fill,
}: Pick<ProjectProps, "image" | "title" | "video" | "fill">) {
  const [previewVisible, setPreviewVisible] = useState(false);
  const [previewMounted, setPreviewMounted] = useState(false);
  const [previewLoading, setPreviewLoading] = useState(false);
  const mediaRef = useRef<HTMLDivElement>(null);
  const hideTimerRef = useRef<number | null>(null);
  const unmountTimerRef = useRef<number | null>(null);
  const hoveringRef = useRef(false);
  const previewReadyRef = useRef(false);
  const hasVideo = Boolean(video);
  const isDriveVideo = Boolean(video) && !isYoutubeUrl(video ?? "");

  const clearHideTimer = () => {
    if (hideTimerRef.current === null) return;
    window.clearTimeout(hideTimerRef.current);
    hideTimerRef.current = null;
  };

  const clearUnmountTimer = () => {
    if (unmountTimerRef.current === null) return;
    window.clearTimeout(unmountTimerRef.current);
    unmountTimerRef.current = null;
  };

  useEffect(() => () => {
    clearHideTimer();
    clearUnmountTimer();
  }, []);

  const revealPreview = () => {
    if (!hoveringRef.current || !previewReadyRef.current) return;
    setPreviewLoading(false);
    setPreviewVisible(true);
  };

  const handlePreviewLoad = () => {
    previewReadyRef.current = true;
    revealPreview();
  };

  const showPreview = () => {
    if (!hasVideo) return;
    hoveringRef.current = true;
    clearHideTimer();
    clearUnmountTimer();
    setPreviewMounted(true);
    if (previewReadyRef.current) {
      revealPreview();
      return;
    }
    setPreviewLoading(true);
  };

  const hidePreview = (event: {
    currentTarget: HTMLDivElement;
    relatedTarget: EventTarget | null;
  }) => {
    const next = event.relatedTarget as Node | null;
    if (next && event.currentTarget.contains(next)) return;

    clearHideTimer();
    hideTimerRef.current = window.setTimeout(() => {
      if (mediaRef.current?.matches(":hover")) return;
      hoveringRef.current = false;
      setPreviewLoading(false);
      setPreviewVisible(false);
      clearUnmountTimer();
      unmountTimerRef.current = window.setTimeout(() => {
        previewReadyRef.current = false;
        setPreviewMounted(false);
        unmountTimerRef.current = null;
      }, previewFadeMs);
    }, 120);
  };

  return (
    <div
      ref={mediaRef}
      className={`project-card-media relative ${mediaHeight} overflow-hidden bg-gray/30`}
      onMouseEnter={showPreview}
      onMouseLeave={hidePreview}
    >
      {hasVideo && previewMounted && video ? (
        isYoutubeUrl(video) ? (
          <div className="pointer-events-none absolute inset-0 z-10">
            <YoutubeVideoEmbed
              link={video}
              autoplay
              className="pointer-events-none absolute inset-0 h-full w-full"
              onLoad={handlePreviewLoad}
            />
          </div>
        ) : isDriveVideo ? (
          <DriveHoverVideo url={video} onLoad={handlePreviewLoad} />
        ) : null
      ) : null}
      <div
        className={`absolute inset-0 z-20 transition-opacity duration-300 motion-reduce:transition-none ${
          previewVisible ? "pointer-events-none opacity-0" : "opacity-100"
        }`}
      >
        <ProjectThumbnail image={image} title={title} fill={fill} />
      </div>
      {previewLoading ? (
        <div
          className="pointer-events-none absolute inset-0 z-30 flex items-start justify-start mt-4 ml-4 "
          role="status"
          aria-live="polite"
        >
          <p className="rounded-lg border-2 border-cyan/40 bg-white/90 px-3 py-1.5 text-sm font-semibold text-#fff shadow-md">
            Loading video...
          </p>
        </div>
      ) : null}
    </div>
  );
}

export const Project = ({
  image,
  title,
  labels,
  description,
  filters,
  link,
  githubLink,
  role,
  teamSize,
  duration,
  reason,
  video,
  fill,
}: ProjectProps) => {
  const [flipped, setFlipped] = useState(false);
  const detailsId = useId();
  const toggle = () => setFlipped((value) => !value);
  const onKeyDown = (event: KeyboardEvent<HTMLDivElement>) => {
    if (event.key === "Enter" || event.key === " ") {
      event.preventDefault();
      toggle();
    }
  };

  return (
    <div
      className="project-card-scene group min-w-0 w-full cursor-pointer bg-[#ada38b]/10 transition-transform duration-400 hover:scale-102"
      role="group"
      tabIndex={0}
      aria-controls={detailsId}
      aria-label={`${title} project card. ${flipped ? "Details shown" : "Press Enter or Space to show details"}.`}
      onClick={(event) => {
        if (event.target instanceof HTMLIFrameElement) return;
        toggle();
      }}
      onKeyDown={onKeyDown}
    >
      <div
        className={`project-card-flip relative w-full hover:shadow-lg transition-transform duration-700 ease-in-out ${
          flipped ? "is-flipped" : ""
        }`}
      > 
        <div className={cardShell}>
          <ProjectCardFrontMedia image={image} title={title} video={video} fill={fill} />
          <ProjectCardFooter title={title}>
            <ProjectLabels labels={labels} />
          </ProjectCardFooter>
        </div>

        <div id={detailsId} aria-hidden={!flipped} className={`${cardShell} project-card-face-back absolute inset-0`}>
          <div className={`${mediaHeight} min-w-0 overflow-hidden`}>
            <ProjectInfo
              role={role ?? ""}
              teamSize={teamSize ?? 0}
              duration={duration ?? ""}
              reason={reason ?? ""}
              description={description}
            />
          </div>
          <ProjectCardFooter title={title}>
            {link && (  
            <a
              href={link ?? "#"}
              target="_blank"
              rel="noopener noreferrer"
              onClick={(event) => event.stopPropagation()}
              onKeyDown={(event) => event.stopPropagation()}
              tabIndex={flipped && link ? 0 : -1}
              aria-label={`Open ${title} project in a new tab`}
              className="mx-1.5 flex w-fit items-center justify-center gap-2 rounded-md bg-cyan px-2 py-1 text-lg font-semibold text-silver transition-all duration-400 hover:bg-tangerine focus-visible:outline-3 focus-visible:outline-offset-2 focus-visible:outline-tangerine"
            >
              <SquareArrowOutUpRight className="w-5 text-gray" />
              <p className="mb-0.5 flex items-center justify-center text-center text-silver">
                Project
              </p>
            </a>
            )}
            {githubLink && (
              <a
                href={githubLink}
                target="_blank"
                rel="noopener noreferrer"
                onClick={(event) => event.stopPropagation()}
                onKeyDown={(event) => event.stopPropagation()}
                tabIndex={flipped && githubLink ? 0 : -1}
                aria-label={`Open ${title} project on GitHub in a new tab`}
                className="mx-1.5 flex w-fit items-center justify-center gap-2 rounded-md bg-cyan px-2 py-1 text-lg font-semibold text-silver transition-all duration-400 hover:bg-tangerine focus-visible:outline-3 focus-visible:outline-offset-2 focus-visible:outline-tangerine"
              >
                <GithubIcon className="w-5 text-gray" />
                <p className="mb-0.5 flex items-center justify-center text-center text-silver">
                  GitHub
                </p>
              </a>
            )}  
          </ProjectCardFooter>
        </div>
      </div>
    </div>
  );
};

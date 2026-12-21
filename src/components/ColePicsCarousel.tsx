"use client";

import * as React from "react";
import Autoplay from "embla-carousel-autoplay";

import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from "@/components/ui/carousel";
import { withBasePath } from "@/lib/paths";

type ColePicsCarouselProps = {
  images: string[];
};

export function ColePicsCarousel({ images }: ColePicsCarouselProps) {
  const autoplay = React.useRef(
    Autoplay({
      delay: 10000,
      stopOnInteraction: false,
      stopOnMouseEnter: true,
    })
  );
  const [allowAutoplay, setAllowAutoplay] = React.useState(false);

  React.useEffect(() => {
    const media = window.matchMedia("(prefers-reduced-motion: reduce)");
    const update = () => setAllowAutoplay(!media.matches && images.length > 1);

    update();
    media.addEventListener("change", update);
    return () => media.removeEventListener("change", update);
  }, [images.length]);

  if (images.length === 0) {
    return null;
  }

  const showControls = images.length > 1;

  return (
    <Carousel
      opts={{ loop: showControls, align: "start" }}
      plugins={allowAutoplay ? [autoplay.current] : undefined}
      className="my-6 w-75 shrink-0 md:my-10"
      aria-label="Photos of Cole"
    >
      <CarouselContent className="ml-0">
        {images.map((src, index) => (
          <CarouselItem key={src} className="pl-0">
            <img
              src={withBasePath(src)}
              alt={index === 0 ? "Cole Image" : `Cole photo ${index + 1}`}
              className="aspect-[2/3] w-full rounded-2xl border-4 border-cyan object-cover"
            />
          </CarouselItem>
        ))}
      </CarouselContent>
      {showControls && (
        <>
          <CarouselPrevious className="left-2 border-cyan bg-silver/90 text-gray hover:cursor-pointer hover:bg-silver" />
          <CarouselNext className="right-2 border-cyan bg-silver/90 text-gray hover:cursor-pointer hover:bg-silver" />
        </>
      )}
    </Carousel>
  );
}

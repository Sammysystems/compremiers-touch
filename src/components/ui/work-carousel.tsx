import * as React from 'react';
import { Carousel, useCarousel } from '@ark-ui/react/carousel';
import { ArrowLeft, ArrowRight } from 'lucide-react';
import { ReplaceableImage } from '../ReplaceableImage';

export interface WorkSlide {
  id: string;
  title: string;
  tag: string;
  image: string;
  imageKey: string;
  alt?: string;
}

interface WorkCarouselProps {
  slides: WorkSlide[];
}

export const WorkCarousel: React.FC<WorkCarouselProps> = ({ slides }) => {
  const carousel = useCarousel({
    slideCount: slides.length,
    loop: false,
  });

  return (
    <Carousel.RootProvider value={carousel}>
      <Carousel.ItemGroup className="overflow-hidden rounded-[24px] border border-[#E6E0E6] shadow-xs mb-6">
        {slides.map((slide, index) => (
          <Carousel.Item key={slide.id} index={index}>
            <div className="relative w-full h-[380px] sm:h-[440px] lg:h-[520px] overflow-hidden group">
              <ReplaceableImage
                imageKey={slide.imageKey}
                defaultSrc={slide.image}
                badgeLabel={slide.tag}
                alt={slide.alt ?? slide.title}
                containerClassName="w-full h-full"
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                loading="eager"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/10 to-transparent pointer-events-none" />
              <div className="absolute bottom-0 left-0 right-0 p-6 sm:p-8 text-left">
                <span className="text-[10px] uppercase tracking-[0.2em] text-[#E5B54F] font-bold">
                  {slide.tag}
                </span>
                <h3 className="font-serif text-2xl sm:text-3xl text-white mt-1.5">
                  {slide.title}
                </h3>
              </div>
            </div>
          </Carousel.Item>
        ))}
      </Carousel.ItemGroup>

      <div className="flex items-center gap-3 sm:gap-4">
        <Carousel.PrevTrigger
          className="h-11 w-11 shrink-0 rounded-full border border-[#E6E0E6] bg-white text-[#3D1E43] hover:bg-[#3D1E43] hover:text-white shadow-xs flex items-center justify-center transition-colors cursor-pointer disabled:opacity-40 disabled:hover:bg-white disabled:hover:text-[#3D1E43] disabled:cursor-not-allowed"
        >
          <ArrowLeft className="w-4 h-4" />
        </Carousel.PrevTrigger>

        <div className="flex items-center gap-2.5 overflow-x-auto no-scrollbar flex-1 px-1 py-1 justify-center sm:justify-start">
          {slides.map((slide, index) => (
            <Carousel.Indicator
              key={slide.id}
              index={index}
              className="group shrink-0 rounded-lg border-2 border-transparent overflow-hidden transition-all duration-300 data-current:border-[#E5B54F] data-current:ring-2 data-current:ring-[#E5B54F]/25 hover:border-[#3D1E43]/35 cursor-pointer"
            >
              <img
                src={slide.image}
                alt={`${slide.title} thumbnail`}
                className="w-20 h-14 sm:w-24 sm:h-16 object-cover"
              />
            </Carousel.Indicator>
          ))}
        </div>

        <Carousel.NextTrigger
          className="h-11 w-11 shrink-0 rounded-full border border-[#E6E0E6] bg-white text-[#3D1E43] hover:bg-[#3D1E43] hover:text-white shadow-xs flex items-center justify-center transition-colors cursor-pointer disabled:opacity-40 disabled:hover:bg-white disabled:hover:text-[#3D1E43] disabled:cursor-not-allowed"
        >
          <ArrowRight className="w-4 h-4" />
        </Carousel.NextTrigger>
      </div>
    </Carousel.RootProvider>
  );
};
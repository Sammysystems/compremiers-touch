import * as React from 'react';
import { Carousel, useCarousel } from '@ark-ui/react/carousel';
import { ArrowLeft, ArrowRight } from 'lucide-react';
import { ReplaceableImage } from '../ReplaceableImage';
import { Button } from './button';
import { useMediaQuery } from '../../lib/use-media-query';

export interface CraftSlide {
  id: string;
  title: string;
  description: string;
  image: string;
  imageKey: string;
  bookingService: string;
  ctaLabel: string;
}

interface CraftCarouselProps {
  slides: CraftSlide[];
  onBook: (serviceName: string) => void;
}

export const CraftCarousel: React.FC<CraftCarouselProps> = ({ slides, onBook }) => {
  const isLg = useMediaQuery('(min-width: 1024px)');
  const isMd = useMediaQuery('(min-width: 768px)');
  const slidesPerPage = isLg ? 4 : isMd ? 2 : 1;

  const carousel = useCarousel({
    slideCount: slides.length,
    slidesPerPage,
    loop: false,
    spacing: '1.25rem',
  });

  const totalPages = carousel.pageSnapPoints.length;

  return (
    <Carousel.RootProvider value={carousel}>
      <div className="flex items-center justify-between mb-5 lg:hidden">
        <span className="text-[11px] uppercase tracking-[0.2em] text-[#716A72] font-bold">
          {String(carousel.page + 1).padStart(2, '0')} / {String(totalPages).padStart(2, '0')}
        </span>

        <div className="flex items-center gap-2.5">
          <Carousel.PrevTrigger className="h-11 w-11 rounded-full border border-[#E6E0E6] bg-white text-[#3D1E43] hover:bg-[#3D1E43] hover:text-white shadow-xs flex items-center justify-center transition-colors cursor-pointer disabled:opacity-40 disabled:hover:bg-white disabled:hover:text-[#3D1E43] disabled:cursor-not-allowed">
            <ArrowLeft className="w-4 h-4" />
          </Carousel.PrevTrigger>
          <Carousel.NextTrigger className="h-11 w-11 rounded-full bg-[#3D1E43] text-white hover:bg-[#2d1431] border border-transparent hover:border-[#E5B54F]/60 shadow-xs flex items-center justify-center transition-colors cursor-pointer disabled:opacity-40 disabled:hover:bg-[#3D1E43] disabled:hover:border-transparent disabled:cursor-not-allowed">
            <ArrowRight className="w-4 h-4" />
          </Carousel.NextTrigger>
        </div>
      </div>

      <Carousel.ItemGroup>
        {slides.map((slide, index) => (
          <Carousel.Item key={slide.id} index={index}>
            <div className="overflow-hidden rounded-t-[100px] rounded-b-xl aspect-4/5 max-h-[320px] sm:max-h-[360px] mx-auto shadow-xs border border-[#E6E0E6] group bg-white">
              <ReplaceableImage
                imageKey={slide.imageKey}
                defaultSrc={slide.image}
                badgeLabel={slide.title}
                alt={slide.title}
                containerClassName="w-full h-full"
                className="w-full h-full object-cover group-hover:scale-106 transition-transform duration-700"
                loading="lazy"
              />
            </div>

            <div className="text-center mt-5 lg:mt-4 px-2">
              <h3 className="font-serif text-xl sm:text-2xl lg:text-lg lg:leading-snug font-semibold text-[#211B22]">
                {slide.title}
              </h3>
              <p className="text-xs sm:text-sm lg:text-xs text-[#716A72] mt-1.5 leading-relaxed max-w-sm mx-auto">
                {slide.description}
              </p>

              <div className="mt-5 lg:mt-4 flex justify-center">
                <Button
                  variant="primary"
                  size="sm"
                  onClick={() => onBook(slide.bookingService)}
                  className="px-7 lg:px-6 py-3"
                >
                  {slide.ctaLabel}
                  <ArrowRight className="w-3.5 h-3.5" />
                </Button>
              </div>
            </div>
          </Carousel.Item>
        ))}
      </Carousel.ItemGroup>

      <Carousel.IndicatorGroup className="flex justify-center items-center gap-2 mt-6 lg:hidden">
        {slides.map((slide, index) => (
          <Carousel.Indicator
            key={slide.id}
            index={index}
            className="h-2.5 w-2.5 rounded-full bg-[#D8C9D2]/70 hover:bg-[#3D1E43]/50 data-current:bg-[#E5B54F] data-current:w-7 data-current:rounded-full transition-all duration-300 cursor-pointer"
          />
        ))}
      </Carousel.IndicatorGroup>
    </Carousel.RootProvider>
  );
};
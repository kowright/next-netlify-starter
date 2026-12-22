import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay, Navigation, Pagination } from "swiper/modules";
import { useCallback, useEffect, useRef } from "react";
import type { Swiper as SwiperType } from "swiper";

import "swiper/css";
import "swiper/css/navigation";
import "swiper/css/pagination";
import "swiper/css";
import "swiper/css/navigation";
import "swiper/css/pagination";

type ImageCarouselProps = {
    imageSources: string[];
}

export function ImageCarousel( {imageSources} : ImageCarouselProps) {
    return (
        <div className="w-full h-full overflow-hidden bg-gray-100">
        <Swiper
            modules={[Autoplay, Navigation, Pagination]}
            autoplay={{
                delay: 3000,
                disableOnInteraction: true,
            }}
            navigation
            pagination={{ clickable: true }}
            loop
                className="w-full h-full"
        >
                {imageSources.map((image, idx) => {
                    return (
                        <SwiperSlide key={idx} className="block w-full h-full">

                                <img
                                    src={image}
                                    className="w-full h-full object-contain pt-4 pb-4"
                                />

                        </SwiperSlide>
                    );
                })}
            </Swiper>
        </div>
    );
}


export type CarouselMediaItem =
    | { type: "image"; src: string; alt?: string }
    | { type: "video"; src: string; poster?: string };

type MediaCarouselProps = {
    items?: CarouselMediaItem[];
};

export function MediaCarousel({ items = [] }: MediaCarouselProps) {
    const safeItems = Array.isArray(items) ? items : [];
    const swiperRef = useRef<SwiperType | null>(null);
    const videoRefs = useRef<(HTMLVideoElement | null)[]>([]);

    const syncSlideMedia = useCallback(
        (activeIndex: number) => {
            if (safeItems.length === 0) return;

            const boundedIndex =
                ((activeIndex % safeItems.length) + safeItems.length) % safeItems.length;

            videoRefs.current.forEach((videoEl, idx) => {
                if (!videoEl) return;
                if (idx === boundedIndex) {
                    videoEl.currentTime = 0;
                    void videoEl.play().catch(() => { });
                } else {
                    videoEl.pause();
                }
            });

            const activeItem = safeItems[boundedIndex];
            if (swiperRef.current?.autoplay) {
                if (activeItem?.type === "video") {
                    swiperRef.current.autoplay.stop();
                } else {
                    swiperRef.current.autoplay.start();
                }
            }
        },
        [safeItems]
    );

    // Trim stale DOM node references if safeItems shrinks
    useEffect(() => {
        videoRefs.current.length = safeItems.length;
    }, [safeItems.length]);

    if (safeItems.length === 0) {
        return <div className="w-full h-full bg-gray-100" />;
    }

    return (
        <div className="w-full h-full overflow-hidden bg-gray-100">
            <Swiper
                modules={[Autoplay, Navigation, Pagination]}
                onSwiper={(swiper) => {
                    swiperRef.current = swiper;
                    syncSlideMedia(swiper.realIndex);
                }}
                onSlideChange={(swiper) => {
                    syncSlideMedia(swiper.realIndex);
                }}
                autoplay={{
                    delay: 3000,
                    disableOnInteraction: true,
                }}
                navigation
                pagination={{ clickable: true }}
                loop={safeItems.length > 1}
                className="w-full h-full"
            >
                {safeItems.map((item, idx) => (
                    <SwiperSlide key={`${item.type}-${item.src}-${idx}`} className="w-full h-full">
                        {item.type === "video" ? (
                            <video
                                ref={(el) => {
                                    videoRefs.current[idx] = el;
                                }}
                                src={item.src}
                                poster={item.poster}
                                muted
                                playsInline
                                onEnded={() => {
                                    if (safeItems.length > 1) {
                                        swiperRef.current?.slideNext();
                                    }
                                }}
                                className="w-full h-full object-contain py-4"
                            />
                        ) : (
                            <img
                                src={item.src}
                                alt={item.alt ?? `Slide ${idx + 1}`}
                                className="w-full h-full object-contain py-4"
                            />
                        )}
                    </SwiperSlide>
                ))}
            </Swiper>
        </div>
    );
}


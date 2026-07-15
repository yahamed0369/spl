"use client";

import { useEffect, useRef, useState } from "react";
import Autoplay from "embla-carousel-autoplay";
import { useIsMobile } from "@/lib/useIsMobile";

import {
  Carousel,
  CarouselContent,
  CarouselItem,
} from "@/components/ui/carousel";

export default function ImageSlider() {
  const plugin = useRef(Autoplay({ delay: 5000, stopOnInteraction: false }));
  const isMobile = useIsMobile();
  const [images, setImages] = useState([]);

  const fetchImages = async () => {
    try {
      const res = await fetch("/api/banner");
      const data = await res.json();
      console.log(data);
      if (data.length === 0) {
        setImages(
          isMobile
            ? images.filter((_, i) => i % 2 === 0)
            : images.filter((_, i) => i % 2 !== 0),
        );
      } else {
        if (isMobile) {
          const mobileImages = data
            .filter(
              (item: { id: string; device: string; image: boolean }) =>
                item.device === "mobile",
            )
            .map((item: { image: string }) => item.image);
          setImages(mobileImages);
        } else {
          const desktopImages = data
            .filter(
              (item: { id: string; device: string; image: boolean }) =>
                item.device === "desktop",
            )
            .map((item: { image: string }) => item.image);
          setImages(desktopImages);
        }
      }
    } catch (error) {
      console.error("Error fetching images:", error);
    }
  };

  useEffect(() => {
    fetchImages();
  }, [isMobile]);

  return (
    <Carousel plugins={[plugin.current]} className="w-full absolute inset-0">
      <CarouselContent>
        {images.map((src, index) => (
          <CarouselItem key={index}>
            <div
              className="w-full h-[80vh] bg-cover bg-center"
              style={{ backgroundImage: `url(${src})` }}
            >
              {/* Optional overlay */}
              {/* <div className="w-full h-full bg-black/30 flex items-center justify-center"></div> */}
            </div>
          </CarouselItem>
        ))}
      </CarouselContent>
    </Carousel>
  );
}

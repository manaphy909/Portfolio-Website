"use client";
import { Card } from "./Card";
import { ProjectData } from "../Data/ProjectData";
import { useState } from "react";

type CarouselProps = { projectList: typeof ProjectData };

function Carousel({ projectList }: CarouselProps) {
  const size = projectList.length;
  const [currIndex, setCurrIndex] = useState(1);

  if (size === 0) return null;

  const prevIndex = (currIndex - 1 + size) % size;
  const nextIndex = (currIndex + 1) % size;

  const handleNext = () => setCurrIndex((prev) => (prev + 1) % size);
  const handlePrev = () => setCurrIndex((prev) => (prev - 1 + size) % size);

  return (
    <div className="relative flex w-full items-center justify-center px-2 sm:px-8">
      <button
        onClick={handlePrev}
        aria-label="Previous project"
        className="absolute left-2 top-1/2 z-20 -translate-y-1/2 rounded-full bg-gray-200/80 p-2 shadow backdrop-blur-sm hover:bg-gray-300 sm:left-6 md:left-12"
      >
        <svg
          xmlns="http://www.w3.org/2000/svg"
          fill="none"
          viewBox="0 0 24 24"
          strokeWidth="1.5"
          stroke="currentColor"
          className="size-5 sm:size-6"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            d="M15.75 19.5 8.25 12l7.5-7.5"
          />
        </svg>
      </button>

      <div className="relative grid w-full place-items-center overflow-hidden py-4 md:flex md:h-160 md:items-center md:justify-center">
        {projectList.map((project, index) => {
          const isCenter = index === currIndex;
          const isPrev = index === prevIndex;
          const isNext = index === nextIndex;

          let positionClasses =
            "opacity-0 scale-95 pointer-events-none md:scale-75";
          if (isCenter) {
            positionClasses =
              "translate-x-0 scale-100 opacity-100 z-10 lg:scale-105";
          } else if (isPrev) {
            positionClasses =
              "-translate-x-full opacity-0 pointer-events-none md:-translate-x-110 md:scale-75 md:opacity-60 lg:-translate-x-140 z-0";
          } else if (isNext) {
            positionClasses =
              "translate-x-full opacity-0 pointer-events-none md:translate-x-110 md:scale-75 md:opacity-60 lg:translate-x-140 z-0";
          }

          return (
            <div
              key={project.title}
              className={`col-start-1 row-start-1 flex w-full max-w-4xl justify-center px-6 transition-all duration-500 ease-in-out sm:px-10 md:absolute ${positionClasses}`}
            >
              <Card project={project} />
            </div>
          );
        })}
      </div>

      {/* Next Button */}
      <button
        onClick={handleNext}
        aria-label="Next project"
        className="absolute right-2 top-1/2 z-20 -translate-y-1/2 rounded-full bg-gray-200/80 p-2 shadow backdrop-blur-sm hover:bg-gray-300 sm:right-6 md:right-12"
      >
        <svg
          xmlns="http://www.w3.org/2000/svg"
          fill="none"
          viewBox="0 0 24 24"
          strokeWidth="1.5"
          stroke="currentColor"
          className="size-5 sm:size-6"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            d="m8.25 4.5 7.5 7.5-7.5 7.5"
          />
        </svg>
      </button>
    </div>
  );
}

export default Carousel;

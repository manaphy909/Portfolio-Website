"use client";
import Card from "./Card";
import projects from "../Data/Projects";
import { useState } from "react";

type CarouselProps = { projectList: typeof projects };

function Carousel({ projectList }: CarouselProps) {
  const size = projectList.length;
  const [currIndex, setCurrIndex] = useState(1);

  if (size === 0) return null;

  const prevIndex = (currIndex - 1 + size) % size;
  const nextIndex = (currIndex + 1) % size;

  const handleNext = () => setCurrIndex((prev) => (prev + 1) % size);
  const handlePrev = () => setCurrIndex((prev) => (prev - 1 + size) % size);

  return (
    <div className="container mx-auto flex max-w-7xl items-center justify-center gap-6">
      <button
        onClick={handlePrev}
        className="z-20 rounded-full bg-gray-200 p-2 shadow hover:bg-gray-300"
      >
        <svg
          xmlns="http://www.w3.org/2000/svg"
          fill="none"
          viewBox="0 0 24 24"
          strokeWidth="1.5"
          stroke="currentColor"
          className="size-6"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            d="M15.75 19.5 8.25 12l7.5-7.5"
          />
        </svg>
      </button>

      <div className="relative flex h-96 w-full items-center justify-center overflow-hidden">
        {projectList.map((project, index) => {
          const isCenter = index === currIndex;
          const isPrev = index === prevIndex;
          const isNext = index === nextIndex;

          let positionClasses = "opacity-0 scale-75 pointer-events-none";
          if (isCenter) {
            positionClasses = "translate-x-0 scale-150 opacity-100 z-10";
          } else if (isPrev) {
            positionClasses = "-translate-x-100 scale-75 opacity-60 z-0";
          } else if (isNext) {
            positionClasses = "translate-x-100 scale-75 opacity-60 z-0";
          }

          return (
            <div
              key={project.title}
              className={`absolute transition-all duration-500 ease-in-out ${positionClasses}`}
            >
              <Card
                title={project.title}
                description={project.about_description}
                thumbnail={project.thumbnail}
                focus={isCenter}
              />
            </div>
          );
        })}
      </div>

      <button
        onClick={handleNext}
        className="z-20 rounded-full bg-gray-200 p-2 shadow hover:bg-gray-300"
      >
        <svg
          xmlns="http://www.w3.org/2000/svg"
          fill="none"
          viewBox="0 0 24 24"
          strokeWidth="1.5"
          stroke="currentColor"
          className="size-6"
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

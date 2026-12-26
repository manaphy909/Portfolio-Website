"use client";
import Card from "./Card";
import projects from "../Data/Projects";
import { useState } from "react";
type CarouselProps = { projectList: typeof projects };

function Carousel({ projectList }: CarouselProps) {
  const size = projectList.length;
  const [currIndex, setCurrIndex] = useState(1);

  if (size == 0) return null;

  const prevIndex = (currIndex - 1 + size) % size;
  const nextIndex = (currIndex + 1) % size;

  const handleNext = () => {
    setCurrIndex((prev) => (prev + 1) % size);
  };

  const handlePrev = () => {
    setCurrIndex((prev) => (prev - 1 + size) % size);
  };

  return (
    <div className="container mx-auto flex max-w-sm items-center justify-center space-x-4">
      <button
        onClick={handlePrev}
        className="shadow bg-gray-200 hover:bg-gray-300"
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
      <Card
        title={projectList[prevIndex].title}
        description={projectList[prevIndex].about_description}
        thumbnail={projectList[prevIndex].thumbnail}
        focus={false}
      ></Card>
      <Card
        title={projectList[currIndex].title}
        description={projectList[currIndex].about_description}
        thumbnail={projectList[currIndex].thumbnail}
        focus={true}
      ></Card>
      <Card
        title={projectList[nextIndex].title}
        description={projectList[nextIndex].about_description}
        thumbnail={projectList[nextIndex].thumbnail}
        focus={false}
      ></Card>
      <button
        onClick={handleNext}
        className="shadow bg-gray-200 hover:bg-gray-300"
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

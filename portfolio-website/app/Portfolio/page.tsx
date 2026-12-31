"use client";

import { useState } from "react";
import { MiniCard } from "../Components/Card";
import { ProjectData, TAG_COLORS } from "../Data/ProjectData";

export default function Page({
  initialFilters = [],
}: {
  initialFilters?: string[];
}) {
  const [filters, setFilters] = useState<string[]>(initialFilters);

  const toggleFilter = (tag: string) => {
    setFilters((prev) =>
      prev.includes(tag) ? prev.filter((t) => t !== tag) : [...prev, tag],
    );
  };

  const hasCommonString = (arr1: string[], arr2: string[]): boolean => {
    const set1 = new Set(arr1);
    return arr2.some((item) => set1.has(item));
  };

  const filteredProjects = ProjectData.filter(
    (project) => filters.length === 0 || hasCommonString(project.tags, filters),
  );

  return (
    <div className="bg-(--brand-palette-4) min-h-screen font-gaegu">
      {/* Hero Section */}
      <div className="relative flex justify-center items-center h-80">
        <video
          src="/Videos/HighlightReel.mp4"
          preload="metadata"
          autoPlay
          muted
          loop
          playsInline
          className="absolute inset-0 w-full h-full object-cover brightness-25"
        />
        <h1 className="text-(--brand-palette-1) text-6xl md:text-8xl z-20">
          Portfolio
        </h1>
      </div>

      {/* Main Content Wrapper */}
      <div className="flex flex-col lg:flex-row-reverse items-start gap-8 p-6 md:p-12">
        {/* Filter Sidebar */}
        <aside className="border-2 rounded-lg w-full lg:w-80 xl:w-96 h-fit shrink-0 p-5 bg-white lg:sticky lg:top-24 z-10">
          <div className="flex justify-between items-center mb-3">
            <h3 className="font-bold text-2xl">Filter by tag</h3>
            {filters.length > 0 && (
              <button
                onClick={() => setFilters([])}
                className="text-sm underline text-gray-500 hover:text-black cursor-pointer"
              >
                Clear all
              </button>
            )}
          </div>

          <div className="flex flex-wrap gap-2">
            {Object.entries(TAG_COLORS).map(([tag, color]) => {
              const isSelected = filters.includes(tag);
              return (
                <button
                  key={tag}
                  onClick={() => toggleFilter(tag)}
                  className={`text-white rounded-full px-4 py-1.5 transition-opacity cursor-pointer ${
                    filters.length > 0 && !isSelected
                      ? "opacity-40"
                      : "opacity-100"
                  }`}
                  style={{ backgroundColor: color ?? "#4b5563" }}
                >
                  {tag}
                </button>
              );
            })}
          </div>
        </aside>

        {/* Project Grid */}
        <main className="w-full flex-1 grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 place-items-center gap-12">
          {filteredProjects.map((project) => (
            <div key={project.title} className="w-full flex justify-center">
              <MiniCard project={project} />
            </div>
          ))}
        </main>
      </div>
    </div>
  );
}

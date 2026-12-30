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
    <div className="bg-(--brand-palette-4) min-h-screen py-8 font-gaegu">
      <h1 className="flex justify-center items-center text-(--brand-palette-6) text-8xl pb-4">
        Portfolio
      </h1>

      {/* Filter Sidebar */}
      <div className="border-2 rounded-lg w-full h-60 lg:size-96 shrink-0 p-4 flex flex-col justify-between font-gaegu bg-white lg:fixed lg:right-0">
        <div>
          <div className="flex justify-between items-center mb-3">
            <h3 className="font-bold text-2xl">Filter by tag</h3>
            {filters.length > 0 && (
              <button
                onClick={() => setFilters([])}
                className="text-sm underline text-gray-500 hover:text-black"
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
                  className={`text-white rounded-full px-4 py-2 transition-opacity ${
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
        </div>
      </div>

      <div className="flex flex-row gap-8 p-12 lg:px-12 lg:py-0">
        {/* Project Grid */}
        <div className="w-full lg:w-4/5 grid grid-cols-1 md:grid-cols-3 place-items-center gap-16">
          {filteredProjects.map((project) => (
            <div key={project.title}>
              <MiniCard project={project} />
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

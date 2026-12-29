import { Project } from "../Data/ProjectData";
import Image from "next/image";

function Card({ project }: { project: Project }) {
  return (
    <article className="relative flex w-full max-w-4xl flex-col gap-6 rounded-lg bg-(--brand-palette-4) border-4 border-(--brand-palette-5) p-6 md:flex-row md:items-center">
      {/* Project Information */}
      <div className="flex flex-1 flex-col justify-between">
        <div className="text-(--brand-palette-5)">
          <h2 className="text-2xl font-bold sm:text-3xl">{project.title}</h2>
          <h3 className="mt-1 text-lg font-medium text-foreground/90 sm:text-xl">
            {project.role}
          </h3>

          <section className="mt-4 text-sm leading-5 text-foreground/80">
            <h4 className="font-semibold text-foreground">About the game</h4>
            <p className="mt-1">{project.about_description}</p>
          </section>

          <section className="mt-4 text-sm leading-5 text-foreground/80">
            <h4 className="font-semibold text-foreground">My contributions</h4>
            <ul className="text-sm space-y-1.5">
              {project.contributions.map((line: string) => (
                <li key={line} className="flex items-start gap-2">
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    fill="none"
                    viewBox="0 0 24 24"
                    strokeWidth={1.5}
                    stroke="currentColor"
                    className="size-4 shrink-0 mt-0.5"
                    aria-hidden="true"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      d="M8.25 6.75h12M8.25 12h12m-12 5.25h12M3.75 6.75h.007v.008H3.75V6.75Zm.375 0a.375.375 0 1 1-.75 0 .375.375 0 0 1 .75 0ZM3.75 12h.007v.008H3.75V12Zm.375 0a.375.375 0 1 1-.75 0 .375.375 0 0 1 .75 0Zm-.375 5.25h.007v.008H3.75v-.008Zm.375 0a.375.375 0 1 1-.75 0 .375.375 0 0 1 .75 0Z"
                    />
                  </svg>
                  <span>{line}</span>
                </li>
              ))}
            </ul>
          </section>
        </div>

        <a
          href={project.url || "#"}
          className="mt-6 inline-flex w-fit items-center rounded-full bg-(--brand-palette-5) px-4 py-2 text-sm font-semibold transition-transform hover:scale-105"
        >
          Learn More
        </a>
      </div>

      {/* Project Thumbnail */}
      <div className="w-full shrink-0 md:w-1/2 lg:w-[50%]">
        <div className="w-full overflow-hidden rounded-md border-4 border-(--brand-palette-5)">
          <Image
            src={project.thumbnail}
            alt={project.title}
            loading="eager"
            width={600}
            height={338}
            className="h-full w-full object-cover"
          />
        </div>
      </div>
    </article>
  );
}

export default Card;

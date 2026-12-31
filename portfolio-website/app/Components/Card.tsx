import { Project, TAG_COLORS } from "../Data/ProjectData";
import Image from "next/image";

export function Card({ project }: { project: Project }) {
  return (
    <article className="relative flex w-full max-w-4xl flex-col p-4 sm:p-6 gap-4 sm:gap-6 rounded-lg bg-(--brand-palette-4) border-2 sm:border-4 border-(--brand-palette-5) md:flex-row md:items-center">
      {/* Project Information */}
      <div className="flex flex-1 flex-col justify-between">
        <div className="text-(--brand-palette-5)">
          {project?.logo !== undefined ? (
            <div className="size-32 h-fit">
              <Image
                src={project.logo}
                alt={project.title}
                loading="eager"
                width={1396}
                height={816}
                className="object-cover"
              />
            </div>
          ) : (
            <h2 className="text-2xl font-bold sm:text-3xl">{project.title}</h2>
          )}
          <h3 className="text-lg font-medium text-foreground/90 sm:text-xl">
            {project.role_and_contributions[0]}
          </h3>

          <section className="mt-4 text-sm leading-5 text-foreground/80">
            <h4 className="font-semibold text-foreground">About the game</h4>
            <p className="mt-1">{project.about_description}</p>
          </section>

          <section className="mt-4 text-sm leading-5 text-foreground/80">
            <h4 className="font-semibold text-foreground pb-2">
              My contributions:
            </h4>
            {Object.entries(project.role_and_contributions || {}).map(
              ([role, contributions]) => (
                <div key={role} className="pb-2">
                  <h4 className="font-semibold text-foreground">{role}</h4>
                  <ul className="text-sm space-y-1.5">
                    {contributions.map((line: string) => (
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
                </div>
              ),
            )}
          </section>
        </div>

        {project?.url !== undefined && (
          <a
            href={project.url}
            className="mt-6 inline-flex w-fit items-center rounded-full bg-(--brand-palette-5) px-4 py-2 text-sm font-semibold transition-transform hover:scale-105"
          >
            Learn More
          </a>
        )}
      </div>

      {/* Project Footage / Thumbnail */}
      <div className="w-full md:shrink-0 md:w-1/2">
        <div className="overflow-hidden rounded-md border-4 border-(--brand-palette-5)">
          {project?.footage !== undefined ? (
            <video
              src={project.footage}
              preload="metadata"
              autoPlay
              muted
              loop
              playsInline
              className="aspect-video object-cover"
            />
          ) : project.thumbnail !== undefined ? (
            <Image
              src={project.thumbnail}
              alt={project.title}
              loading="eager"
              width={1920}
              height={1080}
              className="aspect-video object-cover"
            />
          ) : null}
        </div>
      </div>
    </article>
  );
}

export function MiniCard({ project }: { project: Project }) {
  return (
    <article
      className={`flex flex-col overflow-hidden rounded-lg bg-(--brand-palette-1) transition-transform ${project.url !== undefined ? "hover:scale-105" : null}`}
    >
      <a href={project.url} className="flex flex-1 flex-col">
        {/* Thumbnail */}
        <div className="w-full shrink-0 overflow-hidden">
          <Image
            src={project.thumbnail}
            alt={project.title}
            loading="eager"
            width={1920}
            height={1080}
            className="aspect-video w-full object-cover"
          />
        </div>

        {/* Card Body */}
        <div className="flex flex-1 flex-col justify-between p-4">
          <div>
            {/* Title & Time */}
            <div className="text-(--brand-palette-5)">
              <h2 className="flex flex-wrap items-center gap-3 text-2xl font-bold sm:text-3xl">
                <span>{project.title}</span>

                {/* WIP Badge */}
                {project.WIP && (
                  <span className="inline-flex items-center gap-1.5 rounded-full bg-amber-500 px-3 py-1 text-sm font-semibold text-white">
                    <svg
                      xmlns="http://www.w3.org/2000/svg"
                      fill="none"
                      viewBox="0 0 24 24"
                      strokeWidth="1.5"
                      stroke="currentColor"
                      className="size-4"
                      aria-hidden="true"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        d="M9.594 3.94c.09-.542.56-.94 1.11-.94h2.593c.55 0 1.02.398 1.11.94l.213 1.281c.063.374.313.686.645.87.074.04.147.083.22.127.325.196.72.257 1.075.124l1.217-.456a1.125 1.125 0 0 1 1.37.49l1.296 2.247a1.125 1.125 0 0 1-.26 1.431l-1.003.827c-.293.241-.438.613-.43.992a7.723 7.723 0 0 1 0 .255c-.008.378.137.75.43.991l1.004.827c.424.35.534.955.26 1.43l-1.298 2.247a1.125 1.125 0 0 1-1.369.491l-1.217-.456c-.355-.133-.75-.072-1.076.124a6.47 6.47 0 0 1-.22.128c-.331.183-.581.495-.644.869l-.213 1.281c-.09.543-.56.94-1.11.94h-2.594c-.55 0-1.019-.398-1.11-.94l-.213-1.281c-.062-.374-.312-.686-.644-.87a6.52 6.52 0 0 1-.22-.127c-.325-.196-.72-.257-1.076-.124l-1.217.456a1.125 1.125 0 0 1-1.369-.49l-1.297-2.247a1.125 1.125 0 0 1 .26-1.431l1.004-.827c.292-.24.437-.613.43-.991a6.932 6.932 0 0 1 0-.255c.007-.38-.138-.751-.43-.992l-1.004-.827a1.125 1.125 0 0 1-.26-1.43l1.297-2.247a1.125 1.125 0 0 1 1.37-.491l1.216.456c.356.133.751.072 1.076-.124.072-.044.146-.086.22-.128.332-.183.582-.495.644-.869l.214-1.28Z"
                      />
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        d="M15 12a3 3 0 1 1-6 0 3 3 0 0 1 6 0Z"
                      />
                    </svg>
                    WIP
                  </span>
                )}
              </h2>

              <h3 className="text-lg font-medium text-foreground/90 sm:text-xl">
                {project.time_spent}
              </h3>
            </div>

            {/* Tags */}
            <section className="mt-3 flex flex-wrap gap-2 text-sm">
              {project.tags.map((tag) => (
                <span
                  key={tag}
                  className="inline-flex w-fit items-center rounded-full px-3 py-1 text-sm font-semibold text-white"
                  style={{ backgroundColor: TAG_COLORS[tag] ?? "#4b5563" }}
                >
                  {tag}
                </span>
              ))}
            </section>
          </div>
        </div>
      </a>
    </article>
  );
}

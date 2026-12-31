import { ProjectData } from "../../../Data/ProjectData";
import Image from "next/image";

export default function page() {
  const currProject = ProjectData.find(
    (project) => project.title === "Blastphemy",
  );

  return (
    <div className="font-gaegu bg-(--brand-palette-2)">
      {/* Title Card */}
      <section>
        {/* Background Video / Image*/}
        <div className="relative flex justify-center items-center h-80 overflow-hidden">
          {currProject?.footage ? (
            <video
              src={currProject.footage}
              preload="metadata"
              autoPlay
              muted
              loop
              playsInline
              className="absolute inset-0 w-full h-full object-cover brightness-25"
            />
          ) : currProject?.media_and_caption?.[0] ? (
            <Image
              src={currProject.media_and_caption[0]}
              alt=""
              loading="eager"
              width={1920}
              height={1080}
              className="absolute inset-0 w-full h-full object-cover brightness-25"
            />
          ) : null}
          {/* Logo / Title */}
          <div className="absolute z-20 flex items-center justify-center w-full h-full">
            {currProject?.logo ? (
              <>
                <Image
                  src={currProject.logo}
                  alt={currProject.title || "Project Logo"}
                  loading="eager"
                  width={1396}
                  height={816}
                  className="max-h-full w-auto object-contain"
                />
                <span className="sr-only">{currProject.title}</span>
              </>
            ) : (
              <h1 className="text-(--brand-palette-1) text-4xl font-bold">
                {currProject?.title}
              </h1>
            )}
          </div>
        </div>
      </section>

      {/* About Body */}
      <section className="relative flex w-full flex-col rounded-lg md:flex-row md:items-center p-4">
        {/* About The Game / My Contrubtions */}
        <div className="p-8">
          <section className="">
            <h1 className="text-(--brand-palette-1) text-4xl font-bold">
              About the game:
            </h1>
            <p>{currProject?.about_description}</p>
            <section className="mt-4 text-sm leading-5 text-foreground/80">
              <h1 className="text-(--brand-palette-1) text-4xl font-bold mt-4">
                My contributions:
              </h1>
              {Object.entries(currProject?.role_and_contributions || {}).map(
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
          </section>
        </div>
        {/* Footage / Thumbnail */}
        <div className="w-full md:shrink-0 md:w-1/2">
          <div className="overflow-hidden rounded-md border-4 border-(--brand-palette-5)">
            {currProject?.footage !== undefined ? (
              <video
                src={currProject.footage}
                preload="metadata"
                autoPlay
                muted
                loop
                playsInline
                controls
                className=""
              />
            ) : currProject?.media_and_caption?.[0] !== undefined ? (
              <Image
                src={currProject.thumbnail}
                alt={currProject.title}
                loading="eager"
                width={1920}
                height={1080}
                className="aspect-video object-cover"
              />
            ) : null}
          </div>
        </div>
      </section>

      {/* Additional Info */}
      <div className="p-4">
        <h1 className="text-(--brand-palette-1) text-2xl md:text-4xl font-bold pb-4 flex justify-center">
          Additional Development Info
        </h1>
        <section className="grid md:grid-cols-2 gap-4">
          {Object.entries(currProject?.media_and_caption || {}).map(
            ([media, caption]) => {
              const cleanUrl = media.split("?")[0].toLowerCase();
              const isVideo = /\.(mp4|mkv|webm|mov)$/.test(cleanUrl);
              const isImage = /\.(png|jpe?g|webp|gif|avif)$/.test(cleanUrl);
              return (
                <article key={media}>
                  <div className="w-full overflow-hidden rounded-t-lg border-4 border-(--brand-palette-5)">
                    {isVideo ? (
                      <video
                        src={media}
                        preload="metadata"
                        autoPlay
                        muted
                        loop
                        playsInline
                        controls
                        className="aspect-video object-cover"
                      />
                    ) : isImage ? (
                      <Image
                        src={media}
                        alt={currProject?.title || "Project media"}
                        loading="eager"
                        width={1920}
                        height={1080}
                        className="aspect-video object-cover"
                      />
                    ) : null}
                  </div>
                  <p className="bg-(--brand-palette-3) border-4 border-(--brand-palette-5) rounded-b-lg p-2 text-lg">
                    {caption}
                  </p>
                </article>
              );
            },
          )}
        </section>
      </div>
    </div>
  );
}

import Image from "next/image";
import Carousel from "./Components/Carousel";
import { ProjectData } from "./Data/ProjectData";

function Divider({ title }: { title: string }) {
  return (
    <div
      id="Divider"
      className="flex flex-row justify-center items-center pt-4 font-gaegu text-(--brand-palette-1)"
    >
      <h1 className="flex items-center gap-2 text-5xl md:text-8xl text-center">
        <svg
          xmlns="http://www.w3.org/2000/svg"
          fill="none"
          viewBox="0 0 24 24"
          strokeWidth="1.5"
          stroke="currentColor"
          className="w-10 h-10 md:w-16 md:h-16 shrink-0"
          aria-hidden="true"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            d="M19.5 13.5 12 21m0 0-7.5-7.5M12 21V3"
          />
        </svg>
        <span>{title}</span>
        <svg
          xmlns="http://www.w3.org/2000/svg"
          fill="none"
          viewBox="0 0 24 24"
          strokeWidth="1.5"
          stroke="currentColor"
          className="w-10 h-10 md:w-16 md:h-16 shrink-0"
          aria-hidden="true"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            d="M19.5 13.5 12 21m0 0-7.5-7.5M12 21V3"
          />
        </svg>
      </h1>
    </div>
  );
}

function Namecard() {
  return (
    <div
      id="Namecard"
      className="relative flex justify-center items-center w-full h-[80vh] overflow-hidden font-gaegu"
    >
      <video
        src="/Videos/HighlightReel.mp4"
        preload="metadata"
        autoPlay
        muted
        loop
        playsInline
        className="absolute inset-0 w-full h-full object-cover brightness-25"
      />
      <div className="relative z-10 flex flex-col items-center justify-center p-4">
        <h1 className="text-4xl md:text-8xl text-(--brand-palette-1) text-center">
          Zayd Chowdhury
        </h1>
        <h2 className="text-xl md:text-2xl text-(--brand-palette-3) text-center p-2">
          Gameplay Programmer / Tech Designer
        </h2>
        <hr className="w-full my-2 h-px border-0 bg-(--brand-palette-5)" />
        <div className="container flex items-center justify-center space-x-4">
          <a
            href="/Documents/Zayd_Chowdhury_Resume.pdf"
            target="_blank"
            rel="noopener noreferrer"
            className="rounded-3xl text-(--brand-palette-1) px-3 py-2 text-xl md:text-2xl underline underline-offset-2"
          >
            Resume
          </a>
          <a
            href="/Portfolio"
            className="rounded-3xl text-(--brand-palette-1) px-3 py-2 text-xl md:text-2xl underline underline-offset-2"
          >
            Portfolio
          </a>
        </div>
      </div>
    </div>
  );
}

function About() {
  return (
    <div
      id="About"
      className="flex flex-col md:flex-row md:items-center p-8 gap-6"
    >
      <div className="md:w-1/4">
        <Image
          src="/Images/Headshot.jpg"
          alt="Zayd Chowdhury"
          loading="eager"
          width={1687}
          height={1687}
          className="object-cover rounded-full border-4 border-(--brand-palette-5)"
        />
      </div>
      <div className="flex flex-1 flex-col justify-between font-gaegu bg-(--brand-palette-2) rounded-md border-4 border-(--brand-palette-5) text-(--brand-palette-6) space-y-8 p-8">
        <h1 className="font-bold text-4xl md:text-8xl ">Meet Zayd</h1>
        <div className="space-y-4">
          <h2 className="text-2xl md:text-4xl">
            {`As a Computer Science and Game Design student at DigiPen Institute of Technology, 
            I enjoy tackling technical challenges and translating ideas into functional, scalable solutions.`}
          </h2>
          <h2 className="text-2xl md:text-4xl">
            {`Through academic projects, game jams, and independent development, 
            I have gained experience with software architecture, gameplay systems, debugging, and collaborating with cross-disciplinary teams.`}
          </h2>
          <h2 className="text-2xl md:text-4xl">
            {`I aim to create games that positively impact people's lives, 
            whether through emotional support for mental health or fostering 
            community connections.`}
          </h2>
        </div>
      </div>
    </div>
  );
}

function Contact() {
  return (
    <section id="Contact" className="px-6 p-16">
      <div className="mx-auto max-w-4xl text-center font-gaegu text-4xl md:text-8xl text-(--brand-palette-6)">
        <h2 className="text-(--brand-palette-5)">Contact Me</h2>
        <div className="mx-auto mt-10 grid w-full max-w-2xl justify-center items-center gap-6 text-left sm:grid-cols-2">
          <a
            className="group flex w-full max-w-sm min-w-0 items-center gap-4 hover:text-(--brand-palette-1)"
            href="mailto:manaphy909@gmail.com"
          >
            <span className="flex h-16 w-16 shrink-0 items-center justify-center rounded-xl transition-transform">
              <svg
                viewBox="0 0 24 24"
                aria-hidden="true"
                className="h-8 w-8 fill-none stroke-current stroke-2"
              >
                <rect x="3" y="5" width="18" height="14" rx="2"></rect>
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="m4 7 8 6 8-6"
                ></path>
              </svg>
            </span>
            <span className="min-w-0 truncate text-xl md:text-2xl underline underline-offset-2">
              manaphy909@gmail.com
            </span>
          </a>
          <a
            className="group flex w-full max-w-sm min-w-0 items-center gap-4 hover:text-(--brand-palette-1)"
            href="tel:(626)-215-7223"
          >
            <span className="flex h-16 w-16 shrink-0 items-center justify-center rounded-xl transition-transform">
              <svg
                viewBox="0 0 24 24"
                aria-hidden="true"
                className="h-8 w-8 fill-none stroke-current stroke-2"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M5.5 3.5h3l1.5 4-2 1.5a14 14 0 0 0 7 7l1.5-2 4 1.5v3c0 1.1-.9 2-2 2C10.5 20.5 3.5 13.5 3.5 5.5c0-1.1.9-2 2-2Z"
                ></path>
              </svg>
            </span>
            <span className="min-w-0 truncate text-xl md:text-2xl underline underline-offset-2">
              (626)-215-7223
            </span>
          </a>
          <a
            className="group flex w-full max-w-sm min-w-0 items-center gap-4 hover:text-(--brand-palette-1)"
            href="https://www.linkedin.com/in/zayd-chowdhury-00432b2a1/"
          >
            <span className="flex h-16 w-16 shrink-0 items-center justify-center rounded-xl transition-transform">
              <svg
                viewBox="0 0 24 24"
                aria-hidden="true"
                className="h-8 w-8 fill-current"
              >
                <path d="M5.2 3.5a2.2 2.2 0 1 1 0 4.4 2.2 2.2 0 0 1 0-4.4ZM3.3 9.3h3.8V21H3.3V9.3Zm6.1 0h3.6v1.6h.1c.5-.9 1.7-1.9 3.6-1.9 3.8 0 4.5 2.5 4.5 5.8V21h-3.8v-5.5c0-1.3 0-3-1.9-3s-2.2 1.4-2.2 2.9V21H9.4V9.3Z"></path>
              </svg>
            </span>
            <span className="min-w-0 truncate text-xl md:text-2xl underline underline-offset-2">
              LinkedIn Profile
            </span>
          </a>
          <a
            className="group flex w-full max-w-sm min-w-0 items-center gap-4 hover:text-(--brand-palette-1)"
            href="/Documents/Zayd_Chowdhury_Resume.pdf"
            target="_blank"
            rel="noopener noreferrer"
          >
            <span className="flex h-16 w-16 shrink-0 items-center justify-center rounded-xl transition-transform">
              <svg
                viewBox="0 0 24 24"
                aria-hidden="true"
                className="h-8 w-8 fill-none stroke-current stroke-2"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M6 3.5h8l4 4V20.5H6v-17Z"
                ></path>
                <path
                  strokeLinecap="round"
                  d="M14 3.5v4h4M9 12h6M9 15.5h6"
                ></path>
              </svg>
            </span>
            <span className="min-w-0 truncate text-xl md:text-2xl underline underline-offset-2">
              View My Resume
            </span>
          </a>
        </div>
      </div>
    </section>
  );
}

export default function Home() {
  return (
    <div>
      <Namecard />
      <div className="bg-(--brand-palette-2)">
        <Divider title="Projects" />
        <Carousel projectList={ProjectData} />
      </div>
      <div className="bg-(--brand-palette-4)">
        <About />
      </div>
      <div className="bg-(--brand-palette-3)">
        <Contact />
      </div>
    </div>
  );
}

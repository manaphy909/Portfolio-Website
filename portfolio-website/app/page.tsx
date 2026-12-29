import Carousel from "./Components/Carousel";
import Link from "next/link";
import Image from "next/image";
import { ProjectData } from "./Data/ProjectData";

function Header() {
  return (
    <header className="text-gray-500 border-b border-blue-600">
      <div className="container mx-auto flex p-5">
        <Link href="/">
          <span className="font-bold text-xl text-blue-400">
            Zayd Chowdhury
          </span>
        </Link>
        <nav className="ml-auto space-x-4">
          <Link href="/Portfolio">Portfolio</Link>
          <Link href="/Library">Library</Link>
          <Link href="/Contact">Contact</Link>
        </nav>
      </div>
    </header>
  );
}

function Contact() {
  return (
    <section className="bg-amber-400 px-6 pb-16 pt-28">
      <div className="mx-auto max-w-4xl text-center">
        <h2>Contact Me</h2>
        <div className="mx-auto mt-10 grid w-full max-w-2xl justify-center items-center gap-6 text-left sm:grid-cols-2">
          <a
            className="group flex w-full max-w-sm min-w-0 items-center gap-4"
            href="manaphy909@gmail.com"
          >
            <span className="flex h-16 w-16 shrink-0 items-center justify-center rounded-xl bg-amber-500 transition-transform group-hover:scale-105">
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
            <span className="min-w-0 truncate text-lg underline underline-offset-2">
              manaphy909@gmail.com
            </span>
          </a>
          <a
            className="group flex w-full max-w-sm min-w-0 items-center gap-4"
            href="(626)-215-7223"
          >
            <span className="flex h-16 w-16 shrink-0 items-center justify-center rounded-xl bg-amber-500 transition-transform group-hover:scale-105">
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
            <span className="min-w-0 truncate text-lg underline underline-offset-2">
              (626)-215-7223
            </span>
          </a>
          <a
            className="group flex w-full max-w-sm min-w-0 items-center gap-4"
            href="https://www.linkedin.com/in/zayd-chowdhury-00432b2a1/"
          >
            <span className="flex h-16 w-16 shrink-0 items-center justify-center rounded-xl bg-amber-500 transition-transform group-hover:scale-105">
              <svg
                viewBox="0 0 24 24"
                aria-hidden="true"
                className="h-8 w-8 fill-current"
              >
                <path d="M5.2 3.5a2.2 2.2 0 1 1 0 4.4 2.2 2.2 0 0 1 0-4.4ZM3.3 9.3h3.8V21H3.3V9.3Zm6.1 0h3.6v1.6h.1c.5-.9 1.7-1.9 3.6-1.9 3.8 0 4.5 2.5 4.5 5.8V21h-3.8v-5.5c0-1.3 0-3-1.9-3s-2.2 1.4-2.2 2.9V21H9.4V9.3Z"></path>
              </svg>
            </span>
            <span className="min-w-0 truncate text-lg underline underline-offset-2">
              LinkedIn Profile
            </span>
          </a>
          <a
            className="group flex w-full max-w-sm min-w-0 items-center gap-4"
            href="/resume"
          >
            <span className="flex h-16 w-16 shrink-0 items-center justify-center rounded-xl bg-amber-500 transition-transform group-hover:scale-105">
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
            <span className="min-w-0 truncate text-lg underline underline-offset-2">
              View My Resume
            </span>
          </a>
        </div>
      </div>
    </section>
  );
}

function Namecard() {
  return (
    <div className="relative flex justify-center items-center w-full h-screen overflow-hidden">
      <Image
        src="/Images/temp_bg.jpg"
        alt="test"
        loading="eager"
        fill
        className="object-cover brightness-50"
      />
      <div className="relative z-10 flex items-center justify-center p-4">
        <h2 className="text-2xl md:text-4xl font-bold text-white text-center">
          Zayd Chowdhury
        </h2>
      </div>
    </div>
  );
}

export default function Home() {
  return (
    <div>
      <Header />
      <Namecard />
      <Carousel projectList={ProjectData} />
      <Contact />
    </div>
  );
}

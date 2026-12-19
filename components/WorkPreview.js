"use client";

import Link from "next/link";
import {
  data_Priya_and_Lokash,
  data_akshay_sakshi,
  data_aditya_preeti,
  data_baby_shoot,
} from "../data";

function getDriveImg(url) {
  if (!url) return "";
  const match =
    url.match(/\/d\/([a-zA-Z0-9_-]+)/) ||
    url.match(/[?&]id=([a-zA-Z0-9_-]+)/);
  return match
    ? `https://drive.google.com/thumbnail?id=${match[1]}&sz=w1200`
    : url.trim();
}

const projects = [
  {
    number: 1,
    slug: "priya-Lokash",
    client: "Priya & Loukash",
    type: "Wedding",
    image: getDriveImg(data_Priya_and_Lokash?.[2]?.link),
  },
  {
    number: 2,
    slug: "akshay-sakshi",
    client: "Akshay & Sakshi",
    type: "Wedding",
    image: getDriveImg(data_akshay_sakshi?.[18]?.link),
  },
  {
    number: 3,
    slug: "aditya-preeti",
    client: "Aditya & Preeti",
    type: "Wedding",
    image: getDriveImg(data_aditya_preeti?.[19]?.link),
  },
  {
    number: 4,
    slug: "baby-shoot",
    client: "Baby Shoot",
    type: "Portrait",
    image: getDriveImg(data_baby_shoot?.[24]?.link),
  },
];

export default function WorkPreview() {
  return (
    <section className="border-t mb-8 border-black/10 px-[8%] py-18">
      {/* <p className="text-xs tracking-[3px] text-neutral-500">
        02 / PORTFOLIO
      </p> */}

      <h2 className="mb-12 mt-5 text-5xl sm:text-7xl">
        {/* Selected <em>work.</em> */}
      </h2>

      <div className="grid gap-8 sm:grid-cols-2 uppercase">
        {projects.map((project) => (
          <Link
            key={project.number}
            href={`/work?project=${project.slug}`}
            className="group block"
          >
            <div className="aspect-[3/4] w-full overflow-hidden">
              <img
                src={project.image}
                alt={`${project.client} Photography`}
                loading="lazy"
                referrerPolicy="no-referrer"
                className="h-full w-full object-cover object-top transition-transform duration-700 group-hover:scale-105"
              />
            </div>

            <h3 className="mt-4 text-xl font-editorial font-normal">
              {project.client}
            </h3>

            <p className="mt-1 text-sm text-neutral-500">
              {/* {project.type} */}
            </p>
          </Link>
        ))}
      </div>

      {/* <Link
        href="/work"
        className="mt-10 inline-block border-b border-black pb-2 text-sm transition hover:opacity-50"
      >
        VIEW ALL PROJECTS ↗
      </Link> */}
    </section>
  );
}
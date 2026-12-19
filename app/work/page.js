"use client";

import { Suspense, useEffect, useState } from "react";
import { useSearchParams } from "next/navigation";
import {
  data_Priya_and_Lokash,
  data_akshay_sakshi,
  data_aditya_preeti,
  data_baby_shoot,
} from "../../data";

function getDriveImg(url) {
  if (!url) return "";
  const match =
    url.match(/\/d\/([a-zA-Z0-9_-]+)/) ||
    url.match(/[?&]id=([a-zA-Z0-9_-]+)/);
  return match
    ? `https://drive.google.com/thumbnail?id=${match[1]}&sz=w1200`
    : url.trim();
}

const albums = [
  {
    number: "01",
    slug: "priya-Loukash",
    client: "PRIYA & LOUKESH",
    type: "WEDDING",
    cover: getDriveImg(data_Priya_and_Lokash?.[2]?.link),
    photos: (data_Priya_and_Lokash || []).map((item) => ({
      id: item.id,
      image: getDriveImg(item.link),
    })),
  },
  {
    number: "02",
    slug: "akshay-sakshi",
    client: "AKSHAY & SAKSHI",
    type: "WEDDING",
    cover: getDriveImg(data_akshay_sakshi?.[18]?.link),
    photos: (data_akshay_sakshi || []).map((item) => ({
      id: item.id,
      image: getDriveImg(item.link),
    })),
  },
  {
    number: "03",
    slug: "aditya-preeti",
    client: "ADITYA & PREETI",
    type: "WEDDING",
    cover: getDriveImg(data_aditya_preeti?.[19]?.link),
    photos: (data_aditya_preeti || []).map((item) => ({
      id: item.id,
      image: getDriveImg(item.link),
    })),
  },
  {
    number: "04",
    slug: "baby-shoot",
    client: "BABY SHOOT",
    type: "PORTRAIT",
    cover: getDriveImg(data_baby_shoot?.[24]?.link),
    photos: (data_baby_shoot || []).map((item) => ({
      id: item.id,
      image: getDriveImg(item.link),
    })),
  },
];

function WorkContent() {
  const searchParams = useSearchParams();
  const projectParam = searchParams.get("project");

  const [selectedSlug, setSelectedSlug] = useState(projectParam || "all");
  const [lightboxImg, setLightboxImg] = useState(null);

  useEffect(() => {
    setSelectedSlug(projectParam || "all");
  }, [projectParam]);

  const activeAlbum = albums.find((a) => a.slug === selectedSlug);

  return (
    <section className="mx-auto min-h-[calc(100vh-190px)] max-w-[1500px] px-[7%] py-12 sm:py-20 lg:px-[8%]">
      {/* <p className="text-[10px] font-bold tracking-[2px] text-muted">
        02 / SELECTED PROJECTS
      </p> */}

      <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-end">
        <h1 className="mb-0 text-6xl font-editorial font-medium leading-none tracking-[-4px] sm:text-8xl lg:text-[clamp(58px,8vw,112px)] lg:tracking-[-7px]">
          {activeAlbum ? (
            <>
              {activeAlbum.client.split("&")[0]}
              {activeAlbum.client.includes("&") && (
                <>
                  &amp;{" "}
                  <em className="font-editorial font-normal">
                    {activeAlbum.client.split("&")[1]}
                  </em>
                </>
              )}
            </>
          ) : (
            <>
              {/* Selected <em className="font-editorial font-normal">work</em> */}
            </>
          )}
        </h1>

        {/* <p className="mb-10 text-[13px] leading-7 font-nature text-muted">
          A collection of frames, colors
          <br />
          and visual identities.
        </p> */}
      </div>

      {/* Filter Tabs */}
      <div className="mb-5 flex flex-wrap gap-6 border-b border-black/10 pb-4 text-[11px] font-bold font-nature tracking-[2px]">
        {/* <button
          onClick={() => setSelectedSlug("all")}
          className={`uppercase transition ${
            selectedSlug === "all"
              ? "underline underline-offset-8 opacity-100"
              : "text-muted hover:opacity-70"
          }`}
        >
          ALL PROJECTS
        </button> */}

        {albums.map((album) => (
          <button
            key={album.slug}
            onClick={() => setSelectedSlug(album.slug)}
            className={`uppercase transition ${
              selectedSlug === album.slug
                ? "underline underline-offset-8 opacity-100"
                : "text-muted hover:opacity-70"
            }`}
          >
            {album.client}
          </button>
        ))}
      </div>

      {/* Mode 1: Specific Album Photos (Straight Aligned Vertical Divs) */}
      {activeAlbum ? (
        <div>
          <div className="mb-8 flex items-center justify-between">
            <span className="text-[10px] font-bold tracking-[2px] text-muted">
              {/* {activeAlbum.number} / {activeAlbum.type} — {activeAlbum.photos.length} FRAMES */}
            </span>
            <button
              onClick={() => setSelectedSlug("all")}
              className="text-[11px] font-bold tracking-[2px] underline underline-offset-4 hover:opacity-60"
            >
               BACK 
              {/* TO ALL PROJECTS */}
            </button>
          </div>

          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {activeAlbum.photos.map((photo) => (
              <article
                key={photo.id}
                onClick={() => setLightboxImg(photo.image)}
                className="cursor-pointer"
              >
                <div className="aspect-[3/4] w-full overflow-hidden bg-line">
                  <img
                    src={photo.image}
                    alt={`${activeAlbum.client} frame ${photo.id}`}
                    loading="lazy"
                    referrerPolicy="no-referrer"
                    className="h-full w-full object-cover object-top transition-transform duration-700 hover:scale-105"
                  />
                </div>
              </article>
            ))}
          </div>
        </div>
      ) : (
        /* Mode 2: All Projects Overview (Straight Aligned Vertical Divs) */
        <div className="grid grid-cols-1 gap-x-6 gap-y-10 sm:grid-cols-2">
          {albums.map((project) => (
            <article
              key={project.number}
              onClick={() => setSelectedSlug(project.slug)}
              className="cursor-pointer"
            >
              <div className="aspect-[3/4] w-full overflow-hidden bg-line">
                <img
                  src={project.cover}
                  alt={`${project.client} ${project.type} project`}
                  loading="lazy"
                  referrerPolicy="no-referrer"
                  className="h-full w-full object-cover object-top transition-transform duration-700 hover:scale-105"
                />
              </div>

              <div className="flex items-center justify-between pt-4">
                <div>
                  <span className="text-[9px] font-bold tracking-[2px] text-muted">
                    {/* {project.number} / {project.type} */}
                  </span>
                  <h2 className="mt-2 text-[17px] font-editorial">
                    {project.client}
                  </h2>
                </div>
                {/* <span className="text-2xl">↗</span> */}
              </div>
            </article>
          ))}
        </div>
      )}

      {/* Fullscreen Lightbox */}
      {lightboxImg && (
        <div
          onClick={() => setLightboxImg(null)}
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/90 p-4"
        >
          <img
            src={lightboxImg}
            alt="Full preview"
            referrerPolicy="no-referrer"
            className="max-h-[90vh] max-w-[90vw] object-contain"
          />
        </div>
      )}
    </section>
  );
}

export default function Work() {
  return (
    <Suspense fallback={<div className="px-[8%] py-20 text-sm text-muted">Loading work...</div>}>
      <WorkContent />
    </Suspense>
  );
}
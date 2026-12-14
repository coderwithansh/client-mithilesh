"use client";

import { useState } from "react";
import {
  data_Priya_and_Sharthak,
  data_akshay_sakshi,
  data_aditya_preeti,
  data_baby_shoot,
} from "../data";

function getDriveImg(url) {
  if (!url || typeof url !== "string") return "";
  const match =
    url.match(/\/d\/([a-zA-Z0-9_-]+)/) ||
    url.match(/[?&]id=([a-zA-Z0-9_-]+)/);
  return match
    ? `https://drive.google.com/thumbnail?id=${match[1]}&sz=w1200`
    : url.trim();
}

// Fallback pool: tumhare data.js ki photos + clean creative portrait fallback
const fallbackPhotos = [
  getDriveImg(data_Priya_and_Sharthak?.[0]?.link),
  getDriveImg(data_akshay_sakshi?.[0]?.link),
  getDriveImg(data_aditya_preeti?.[0]?.link),
  getDriveImg(data_baby_shoot?.[0]?.link),
  "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=900&q=85",
].filter(Boolean);

function getRandomFallback() {
  const index = Math.floor(Math.random() * fallbackPhotos.length);
  return fallbackPhotos[index];
}

export default function ClientPhoto({ src, alt = "Mithlesh AKD" }) {
  const initialSrc = getDriveImg(src) || getRandomFallback();
  const [imgSrc, setImgSrc] = useState(initialSrc);
  const [hasErrored, setHasErrored] = useState(false);

  const handleError = () => {
    if (!hasErrored) {
      setHasErrored(true);
      setImgSrc(getRandomFallback());
    } else {
      // Agar Drive fallback bhi fail ho toh guaranteed Unsplash portrait
      setImgSrc(
        "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=900&q=85"
      );
    }
  };

  return (
    <div className="aspect-[3/4] w-full overflow-hidden bg-neutral-100">
      <img
        src={imgSrc}
        alt={alt}
        referrerPolicy="no-referrer"
        onError={handleError}
        className="h-full w-full object-cover object-top transition-transform duration-700 hover:scale-105"
      />
    </div>
  );
}
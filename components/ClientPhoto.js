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
//   getDriveImg(data_Priya_and_Sharthak?.[0]?.link),
//   getDriveImg(data_akshay_sakshi?.[0]?.link),
//   getDriveImg(data_aditya_preeti?.[0]?.link),
//   getDriveImg(data_baby_shoot?.[0]?.link),
  "https://images.pexels.com/videos/6567878/pexels-photo-6567878.jpeg?cs=tinysrgb&dpr=1&w=500",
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
        "https://www.google.com/imgres?q=image%20sample&imgurl=https%3A%2F%2Fimages.pexels.com%2Fvideos%2F6567878%2Fpexels-photo-6567878.jpeg%3Fcs%3Dtinysrgb%26dpr%3D1%26w%3D500&imgrefurl=https%3A%2F%2Fwww.pexels.com%2Fsearch%2Fvideos%2Fsample%2F&docid=RksUw4gNLWf24M&tbnid=VVKHMqC-xSq29M&vet=12ahUKEwi159a0xNWYAxWtRWcHHQ7CHMw4FBCc8A56BQjFARAA..i&w=500&h=948&hcb=2&ved=2ahUKEwi159a0xNWYAxWtRWcHHQ7CHMw4FBCc8A56BQjFARAA"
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
        className="h-full w-full object-cover object-top transition-transform duration-700 shadow-[0_15px_25px_rgba(0,0,0,0.35)]
        "
        // hover:scale-105
      />
    </div>
  );
}
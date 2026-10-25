"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { Camera } from "lucide-react";
import { TEMPLATE_CONFIG } from "@/config/template";
import { getCirclePercentPosition, POSTER_ASPECT_RATIO } from "@/utils/geometry";
import { useFileInput } from "@/hooks/useFileInput";

export function PosterCanvas() {
  const { inputRef, openFilePicker, handleFileChange } = useFileInput();
  const circle = getCirclePercentPosition();

  const handleClick = () => {
    openFilePicker();
  };

  return (
    <div
      className="relative w-full select-none"
      style={{ aspectRatio: POSTER_ASPECT_RATIO }}
    >
      {/* Affiche officielle — fond jamais modifié */}
      <Image
        src={TEMPLATE_CONFIG.background}
        alt="Affiche de la caravane du Magal Juddu à Taïba Niassène"
        fill
        priority
        unoptimized
        sizes="(max-width: 768px) 100vw, 480px"
        className="object-contain pointer-events-none select-none"
      />

      {/* Zone interactive circulaire */}
      <motion.button
        type="button"
        aria-label="Cliquez pour insérer votre photo"
        onClick={handleClick}
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        whileHover="hover"
        transition={{ duration: 0.5 }}
        className="group absolute rounded-full cursor-pointer outline-none"
        style={{
          left: `${circle.leftPercent}%`,
          top: `${circle.topPercent}%`,
          width: `${circle.sizePercentOfWidth}%`,
          height: `${circle.sizePercentOfHeight}%`,
        }}
      >
        <motion.div
          variants={{
            hover: { boxShadow: "0 0 0 5px rgba(80, 80, 80, 0.2)" },
          }}
          className="absolute inset-[4%] rounded-full flex flex-col items-center justify-center gap-2 bg-gray-500/75 backdrop-blur-[1px] transition-shadow"
        >
          <Camera className="text-white drop-shadow" size="24%" strokeWidth={1.8} />
          <span className="text-white text-xs sm:text-sm font-semibold tracking-tight text-center px-2 drop-shadow leading-tight">
            Cliquez pour insérer
          </span>
        </motion.div>
      </motion.button>

      <input
        ref={inputRef}
        type="file"
        accept="image/*"
        className="hidden"
        onChange={handleFileChange}
      />
    </div>
  );
}

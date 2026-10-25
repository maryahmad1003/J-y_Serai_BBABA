"use client";

import { motion } from "framer-motion";
import { PosterCanvas } from "@/components/Poster/PosterCanvas";
import { CropModal } from "@/components/Cropper/CropModal";
import { ResultOverlay } from "@/components/Poster/ResultOverlay";
import { usePosterStore } from "@/store/usePosterStore";

export default function Home() {
  const error = usePosterStore((s) => s.error);
  const setError = usePosterStore((s) => s.setError);

  return (
    <main className="min-h-[100svh] w-full flex items-center justify-center bg-[#eef3fb] p-0 sm:p-6">
      <motion.div
        initial={{ opacity: 0, scale: 0.98 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.5, ease: "easeOut" }}
        className="relative shrink-0 overflow-hidden rounded-none bg-white sm:max-w-[calc(100vw-3rem)] sm:rounded-2xl sm:shadow-2xl"
        style={{ width: "min(100vw, 64.84svh, 800px)" }}
      >
        <PosterCanvas />
      </motion.div>

      <CropModal />
      <ResultOverlay />

      {error && (
        <div className="fixed bottom-4 left-1/2 -translate-x-1/2 z-[60] bg-red-600 text-white text-sm px-4 py-2.5 rounded-lg shadow-lg">
          <button onClick={() => setError(null)} className="font-medium">
            {error} — fermer
          </button>
        </div>
      )}
    </main>
  );
}

"use client";
import { motion, AnimatePresence } from "framer-motion";
import { useActiveExperience } from "@/hooks/useActiveExperience";
import Image from "next/image";

export default function LogoDisplay() {
  const { isInExperienceSection, assets, activeExperienceId } =
    useActiveExperience();

  if (!isInExperienceSection || !assets || !assets.logoPath) {
    return null;
  }

  // Use brand color background for companies with white logos (como)
  const needsColoredBackground = activeExperienceId === 3; // como has white logo
  // Logo is a square app icon with its own background — no white wrapper needed
  const hasOwnBackground = activeExperienceId === 5; // Brain Rot app icon

  return (
    <AnimatePresence mode="wait">
      <motion.div
        key={activeExperienceId}
        className="fixed top-20 left-8 z-50 pointer-events-none"
        initial={{ opacity: 0, scale: 0.7, x: -30 }}
        animate={{ opacity: 1, scale: 1, x: 0 }}
        exit={{ opacity: 0, scale: 0.7, x: -30 }}
        transition={{
          duration: 0.6,
          ease: "easeOut",
          type: "spring",
          stiffness: 120,
          damping: 25,
        }}
      >
        <div
          className={`backdrop-blur-sm rounded-xl shadow-2xl border ${
            hasOwnBackground
              ? "border-white/20 overflow-hidden p-0"
              : needsColoredBackground
              ? "border-white/40 p-4"
              : "bg-white/95 border-white/40 p-4"
          }`}
          style={
            hasOwnBackground
              ? { boxShadow: `0 15px 50px ${assets.brandColor}50, 0 5px 15px ${assets.brandColor}30` }
              : needsColoredBackground
              ? {
                  backgroundColor: `${assets.brandColor}`,
                  boxShadow: `0 15px 50px ${assets.brandColor}50, 0 5px 15px ${assets.brandColor}30`,
                }
              : {
                  boxShadow: `0 15px 50px ${assets.brandColor}50, 0 5px 15px ${assets.brandColor}30`,
                }
          }
        >
          <Image
            src={assets.logoPath}
            alt="Company Logo"
            width={120}
            height={40}
            className={hasOwnBackground ? "w-auto h-16 block" : "w-auto h-10"}
            priority
          />
        </div>
      </motion.div>
    </AnimatePresence>
  );
}

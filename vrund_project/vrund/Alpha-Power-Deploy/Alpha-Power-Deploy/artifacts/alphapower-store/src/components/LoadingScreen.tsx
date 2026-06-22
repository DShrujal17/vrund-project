import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { LogoMark } from "./LogoMark";

const DISPLAY_MS = 5800;

export function LoadingScreen({
  onFinish,
  displayMs = DISPLAY_MS,
}: {
  onFinish?: () => void;
  displayMs?: number;
}) {
  const [mounted, setMounted] = useState(false);
  const [visible, setVisible] = useState(true);

  useEffect(() => {
    setMounted(true);
    const t = setTimeout(() => setVisible(false), displayMs);
    return () => clearTimeout(t);
  }, [displayMs]);

  if (!mounted) return null;

  return (
    <AnimatePresence onExitComplete={onFinish}>
      {visible && (
        <motion.div
          className="fixed inset-0 z-[9999] flex items-center justify-center overflow-hidden"
          style={{ backgroundColor: "#03060d" }}
          initial={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.9, ease: "easeInOut" }}
        >
          <motion.div
            className="pointer-events-none absolute h-[60vmin] w-[60vmin] rounded-full"
            style={{
              background:
                "radial-gradient(circle, rgba(31,155,255,0.45) 0%, rgba(31,155,255,0) 70%)",
              filter: "blur(20px)",
            }}
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: [0, 0.9, 0.6], scale: [0.8, 1.05, 1] }}
            transition={{ duration: 4, ease: "easeInOut" }}
          />

          <motion.div
            className="relative flex flex-col items-center w-[48vmin] max-w-[420px]"
            initial={{ scale: 0.9, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ duration: 0.9, ease: "easeOut" }}
          >
            <motion.div
              className="w-full"
              animate={{
                filter: [
                  "drop-shadow(0 0 0px rgba(31,155,255,0))",
                  "drop-shadow(0 0 24px rgba(31,155,255,0.55))",
                  "drop-shadow(0 0 14px rgba(31,155,255,0.35))",
                ],
              }}
              transition={{ delay: 2.1, duration: 2.2, ease: "easeInOut" }}
            >
              <LogoMark className="h-auto w-full" />
            </motion.div>

            <motion.div
              className="mt-[3vmin] overflow-hidden"
              initial={{ opacity: 0, y: 14, clipPath: "inset(0 100% 0 0)" }}
              animate={{ opacity: 1, y: 0, clipPath: "inset(0 0% 0 0)" }}
              transition={{ delay: 3, duration: 1.1, ease: "easeOut" }}
            >
              <motion.span
                className="block bg-clip-text text-transparent font-semibold uppercase tracking-[0.45em] text-[5vmin] leading-none"
                style={{
                  backgroundImage:
                    "linear-gradient(110deg, #5db8ff 0%, #cfeaff 35%, #ffffff 50%, #cfeaff 65%, #5db8ff 100%)",
                  backgroundSize: "250% 100%",
                }}
                animate={{ backgroundPosition: ["150% 0%", "-150% 0%"] }}
                transition={{
                  delay: 3.6,
                  duration: 2.6,
                  ease: "easeInOut",
                  repeat: Infinity,
                  repeatDelay: 0.6,
                }}
              >
                ALPHAPOWER
              </motion.span>
            </motion.div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

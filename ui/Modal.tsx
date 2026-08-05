"use client";

import type { ReactNode } from "react";
import { AnimatePresence, motion } from "framer-motion";
import clsx from "clsx";

type ModalProps = {
  isOpen: boolean;
  onClose: () => void;
  children: ReactNode;
  labelledBy: string;
  contentClassName?: string;
  overlayClassName?: string;
};

export default function Modal({
  isOpen,
  onClose,
  children,
  labelledBy,
  contentClassName,
  overlayClassName,
}: ModalProps) {
  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onMouseDown={(event) => {
            if (event.target === event.currentTarget) onClose();
          }}
          className={clsx(
            "fixed inset-0 z-50 flex items-center justify-center bg-slate-950/45 p-5 backdrop-blur-sm",
            overlayClassName,
          )}
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.96, y: 16 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: 16 }}
            transition={{ type: "spring", damping: 26, stiffness: 300 }}
            role="dialog"
            aria-modal="true"
            aria-labelledby={labelledBy}
            className={clsx(
              "w-full max-w-md rounded-3xl bg-white shadow-2xl",
              contentClassName,
            )}
          >
            {children}
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

"use client";

import { MainLayout } from "@/components/layout/MainLayout";
import { ChatWindow } from "@/components/chat/ChatWindow";
import { PhotoGrid } from "@/components/visuals/PhotoGrid";
import { motion } from "framer-motion";

export default function Home() {
  return (
    <MainLayout>
      <div className="relative flex-1 flex items-center justify-center p-4 md:p-8">
        <PhotoGrid />

        <motion.div
          initial={{ opacity: 0, y: 40, scale: 0.95 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          transition={{
            type: "spring",
            stiffness: 300,
            damping: 30,
            mass: 1.2
          }}
          className="relative z-10 w-full max-w-2xl"
        >
          <ChatWindow />
        </motion.div>
      </div>
    </MainLayout>
  );
}

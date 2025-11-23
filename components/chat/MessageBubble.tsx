import { cn } from "@/lib/utils";
import { Message } from "@/lib/types";
import { motion } from "framer-motion";
import Image from "next/image";

interface MessageBubbleProps {
    message: Message;
}

export function MessageBubble({ message }: MessageBubbleProps) {
    const isBot = message.type === 'bot';

    return (
        <motion.div
            initial={{ opacity: 0, y: 20, scale: 0.9 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            transition={{
                type: "spring",
                stiffness: 500,
                damping: 30,
                mass: 1
            }}
            className={cn(
                "flex w-full mb-4",
                isBot ? "justify-start" : "justify-end"
            )}
        >
            <div className={cn(
                "flex max-w-[80%]",
                isBot ? "flex-row items-start" : "flex-row-reverse"
            )}>
                {isBot && (
                    <div className="w-8 h-8 rounded-full overflow-hidden flex-shrink-0 mr-3 border border-white/20 relative self-start">
                        <Image src="/bot-avatar.png" alt="Bot Avatar" fill className="object-cover" />
                    </div>
                )}

                <div
                    className={cn(
                        "text-base leading-relaxed",
                        isBot
                            ? "text-white px-0 py-1" // Transparent for bot, just text
                            : "bg-[#27272a] text-white px-5 py-3 rounded-2xl rounded-tr-sm shadow-sm" // Dark grey for user
                    )}
                >
                    {message.content}
                </div>
            </div>
        </motion.div>
    );
}

import { QuickAction } from "@/lib/types";
import { motion } from "framer-motion";

interface QuickActionsProps {
    actions: QuickAction[];
    onActionClick: (value: string) => void;
    disabled?: boolean;
}

export function QuickActions({ actions, onActionClick, disabled }: QuickActionsProps) {
    return (
        <div className="flex flex-wrap gap-2 mt-4">
            {actions.map((action, index) => (
                <motion.button
                    key={action.value}
                    initial={{ opacity: 0, y: 10, scale: 0.9 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    whileHover={{ scale: 1.05, backgroundColor: "rgba(255, 255, 255, 0.1)" }}
                    whileTap={{ scale: 0.95 }}
                    transition={{
                        type: "spring",
                        stiffness: 400,
                        damping: 25,
                        delay: index * 0.05
                    }}
                    onClick={() => onActionClick(action.value)}
                    disabled={disabled}
                    className="px-4 py-1.5 bg-transparent border border-[#E8BDF0] text-white text-[10px] font-medium rounded-full transition-colors disabled:opacity-50 disabled:cursor-not-allowed uppercase tracking-wide hover:bg-[#E8BDF0]/10"
                >
                    {action.label}
                </motion.button>
            ))}
        </div>
    );
}

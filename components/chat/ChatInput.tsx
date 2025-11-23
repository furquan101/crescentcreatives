import { useState, useRef, useEffect } from "react";
import { PaperPlaneRight } from "@phosphor-icons/react";
import { cn } from "@/lib/utils";

interface ChatInputProps {
    onSend: (message: string) => void;
    disabled?: boolean;
}

export function ChatInput({ onSend, disabled }: ChatInputProps) {
    const [input, setInput] = useState("");
    const inputRef = useRef<HTMLInputElement>(null);

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        if (input.trim() && !disabled) {
            onSend(input);
            setInput("");
        }
    };

    useEffect(() => {
        if (!disabled) {
            inputRef.current?.focus();
        }
    }, [disabled]);

    return (
        <form onSubmit={handleSubmit} className="relative flex items-center w-full">
            <input
                ref={inputRef}
                type="text"
                value={input}
                onChange={(e) => setInput(e.target.value)}
                placeholder="ASK A QUESTION?"
                disabled={disabled}
                className={cn(
                    "w-full py-3 pl-6 pr-14 rounded-xl bg-[#27272a] border border-white/20 text-white placeholder:text-white/40 focus:outline-none focus:ring-2 focus:ring-white/20 transition-all shadow-sm font-medium uppercase text-xs tracking-wide",
                    "disabled:opacity-50 disabled:cursor-not-allowed"
                )}
            />
            <button
                type="submit"
                disabled={!input.trim() || disabled}
                className={cn(
                    "absolute right-3 p-2 rounded-full bg-white text-black hover:bg-gray-200 transition-colors",
                    "disabled:opacity-30 disabled:cursor-not-allowed"
                )}
            >
                <PaperPlaneRight className="w-5 h-5" weight="fill" />
            </button>
        </form>
    );
}


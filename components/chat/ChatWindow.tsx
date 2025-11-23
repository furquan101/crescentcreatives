import { useRef, useEffect } from "react";
import Image from "next/image";
import { MessageBubble } from "./MessageBubble";
import { ChatInput } from "./ChatInput";
import { QuickActions } from "./QuickActions";
import { useChat } from "@/hooks/useChat";
import { QuickAction } from "@/lib/types";

const QUICK_ACTIONS: QuickAction[] = [
    { label: "About the Community", value: "Tell me about the community" },
    { label: "Join the Community", value: "How do I join?" },
    { label: "Contact Us", value: "Contact info" },
    { label: "Events", value: "What events do you run?" },
];

export function ChatWindow() {
    const { messages, isTyping, sendMessage } = useChat();
    const messagesEndRef = useRef<HTMLDivElement>(null);

    const scrollToBottom = () => {
        messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
    };

    useEffect(() => {
        scrollToBottom();
    }, [messages, isTyping]);

    return (
        <div className="flex flex-col h-[600px] w-full max-w-2xl mx-auto bg-[#18181b] rounded-3xl shadow-2xl overflow-hidden relative border border-white/10">
            {/* Header - Distinct Background with Blue Border */}
            <div className="p-4 pb-3 flex items-center gap-3 z-10 bg-[#27272a] border-b border-[#D9D9D9]">
                <div className="w-8 h-8 rounded-full overflow-hidden border border-white/20 relative">
                    <Image src="/bot-avatar.png" alt="Bot Avatar" fill className="object-cover" />
                </div>
                <div>
                    <h3 className="text-white font-medium font-outfit tracking-wider text-sm uppercase">CrescentCreativeBot</h3>
                </div>
            </div>

            {/* Messages Area */}
            <div className="flex-1 overflow-y-auto px-6 py-4 space-y-6 scrollbar-thin scrollbar-thumb-white/10">
                {messages.map((msg) => (
                    <MessageBubble key={msg.id} message={msg} />
                ))}
                {isTyping && (
                    <div className="flex items-center gap-2 text-white/50 text-sm ml-12">
                        <span>Typing...</span>
                    </div>
                )}
                <div ref={messagesEndRef} />
            </div>

            {/* Input Area */}
            <div className="p-6 bg-[#0f0f11] border-t border-white/5">
                <div className="mb-4">
                    <QuickActions actions={QUICK_ACTIONS} onActionClick={sendMessage} disabled={isTyping} />
                </div>
                <div className="relative">
                    <ChatInput onSend={sendMessage} disabled={isTyping} />
                </div>
            </div>
        </div>
    );
}

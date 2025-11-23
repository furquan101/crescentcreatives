import { useState, useCallback } from "react";
import { Message, MessageType } from "@/lib/types";

const INITIAL_MESSAGE: Message = {
    id: 'init',
    type: 'bot',
    content: "Hi, I'm Fatima, the Crescent Creatives chatbot. Want to learn about the community, join an event, or get support with your design journey?",
    timestamp: new Date(),
};

export function useChat() {
    const [messages, setMessages] = useState<Message[]>([INITIAL_MESSAGE]);
    const [isTyping, setIsTyping] = useState(false);

    const addMessage = useCallback((content: string, type: MessageType) => {
        const newMessage: Message = {
            id: Date.now().toString(),
            type,
            content,
            timestamp: new Date(),
        };
        setMessages((prev) => [...prev, newMessage]);
    }, []);

    const handleUserMessage = useCallback(async (content: string) => {
        addMessage(content, 'user');
        setIsTyping(true);

        // Simulate network delay
        setTimeout(() => {
            const lowerContent = content.toLowerCase();
            let response = "";

            // 1. About the Community
            if (lowerContent.match(/about|what is|who is|where are you|mission/)) {
                response = "Crescent Creatives is a grassroots design community started in London in 2024. We support designers from all walks of life, with a special focus on Muslim designers. \n\nIt’s not about being corporate—it’s about belonging, growth, and amplifying underrepresented voices. We’re community-driven, warm, and human.";
            }
            // 2. Joining & Membership
            else if (lowerContent.match(/join|sign up|membership|cost|free|global/)) {
                response = "We’d love to have you! It’s free to join and open to designers everywhere—not just in London. \n\nYou can join by clicking the 'Join the Community' button at the top right. Are you a student, a pro, or just starting out?";
            }
            // 3. Events & Workshops
            else if (lowerContent.match(/event|workshop|meetup|calendar|junior|sign up/)) {
                response = "We run all sorts of events—from Design Challenges and Portfolio Reviews to casual Socials. \n\nJuniors and beginners are 100% welcome! We usually announce upcoming events on our socials and newsletter. Want me to check what's coming up next?";
            }
            // 4. Resources, Help, Mentorship
            else if (lowerContent.match(/portfolio|career|ux|break into|support|mentor|help/)) {
                response = "That’s exactly what we’re here for. Whether you're stuck on a portfolio or looking to break into UX, our community is full of people happy to give feedback. \n\nWe also have a special focus on supporting Muslim designers in navigating faith-aware spaces. What specific help do you need right now?";
            }
            // 5. Community Values & Culture
            else if (lowerContent.match(/value|vibe|culture|expect/)) {
                response = "The vibe is all about kindness, respect, and collaboration. We lift each other up. \n\nWe’re a safe space for diverse backgrounds, so we expect everyone to be open, inclusive, and supportive. It’s a place to learn together, not compete.";
            }
            // 6. Logistics & Admin
            else if (lowerContent.match(/contact|team|founder|furquan|location|email/)) {
                response = "The community was started by Furquan and a group of passionate collaborators in London, but we operate globally online too. \n\nIf you need to reach the team directly, the best way is usually through our social channels or the contact form on the main site.";
            }
            // Greeting / General
            else if (lowerContent.match(/hi|hello|hey|start/)) {
                response = "Hi! I’m Fatima. Want to learn about the community, join an event, or get support with your design journey?";
            }
            // Fallback
            else {
                response = "I’m not 100% sure about that one yet, but I’d love to help. \n\nYou can try asking about 'joining', 'events', or 'mentorship'—or I can point you to the team if it's something specific!";
            }

            addMessage(response, 'bot');
            setIsTyping(false);
        }, 1000);
    }, [addMessage]);

    return {
        messages,
        isTyping,
        sendMessage: handleUserMessage,
    };
}

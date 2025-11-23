import { motion, useMotionValue, useSpring, useTransform } from "framer-motion";
import Image from "next/image";
import { useEffect } from "react";

export function PhotoGrid() {
    const mouseX = useMotionValue(0);
    const mouseY = useMotionValue(0);

    const springConfig = { damping: 25, stiffness: 150 };
    const springX = useSpring(mouseX, springConfig);
    const springY = useSpring(mouseY, springConfig);

    useEffect(() => {
        const handleMouseMove = (e: MouseEvent) => {
            const { innerWidth, innerHeight } = window;
            const x = (e.clientX / innerWidth) - 0.5;
            const y = (e.clientY / innerHeight) - 0.5;
            mouseX.set(x * 50); // Scale factor for movement range
            mouseY.set(y * 50);
        };

        window.addEventListener("mousemove", handleMouseMove);
        return () => window.removeEventListener("mousemove", handleMouseMove);
    }, [mouseX, mouseY]);

    // Transform values for different layers to create depth
    const x1 = useTransform(springX, (val) => val * 1);
    const y1 = useTransform(springY, (val) => val * 1);

    const x2 = useTransform(springX, (val) => val * -1.5);
    const y2 = useTransform(springY, (val) => val * -1.5);

    const x3 = useTransform(springX, (val) => val * 0.5);
    const y3 = useTransform(springY, (val) => val * 0.5);

    const x4 = useTransform(springX, (val) => val * -0.8);
    const y4 = useTransform(springY, (val) => val * -0.8);

    return (
        <div className="absolute inset-0 pointer-events-none overflow-hidden hidden lg:block">
            {/* Top Left */}
            <motion.div
                style={{ x: x1, y: y1 }}
                initial={{ opacity: 0, x: -50 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.8, delay: 0.5 }}
                className="absolute top-24 left-10 w-48 h-32 rounded-2xl shadow-lg rotate-[-6deg] overflow-hidden"
            >
                <Image src="/event-1.png" alt="Community Event 1" fill className="object-cover" />
            </motion.div>

            {/* Bottom Left */}
            <motion.div
                style={{ x: x2, y: y2 }}
                initial={{ opacity: 0, x: -50 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.8, delay: 0.7 }}
                className="absolute bottom-32 left-20 w-40 h-40 rounded-2xl shadow-lg rotate-[12deg] overflow-hidden"
            >
                <Image src="/event-2.png" alt="Community Event 2" fill className="object-cover" />
            </motion.div>

            {/* Top Right */}
            <motion.div
                style={{ x: x3, y: y3 }}
                initial={{ opacity: 0, x: 50 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.8, delay: 0.6 }}
                className="absolute top-32 right-12 w-56 h-36 rounded-2xl shadow-lg rotate-[4deg] overflow-hidden"
            >
                <Image src="/event-3.png" alt="Community Event 3" fill className="object-cover" />
            </motion.div>

            {/* Bottom Right */}
            <motion.div
                style={{ x: x4, y: y4 }}
                initial={{ opacity: 0, x: 50 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.8, delay: 0.8 }}
                className="absolute bottom-24 right-24 w-44 h-28 rounded-2xl shadow-lg rotate-[-8deg] overflow-hidden"
            >
                <Image src="/event-4.png" alt="Community Event 4" fill className="object-cover" />
            </motion.div>

            {/* Middle Left - New */}
            <motion.div
                style={{ x: x2, y: y2 }}
                initial={{ opacity: 0, x: -50 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.8, delay: 0.9 }}
                className="absolute top-[45%] left-8 w-36 h-36 rounded-2xl shadow-lg rotate-[8deg] overflow-hidden z-0 opacity-80"
            >
                <Image src="/event-5.png" alt="Community Event 5" fill className="object-cover" />
            </motion.div>

            {/* Middle Right - New */}
            <motion.div
                style={{ x: x3, y: y3 }}
                initial={{ opacity: 0, x: 50 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.8, delay: 1.0 }}
                className="absolute top-[50%] right-8 w-40 h-32 rounded-2xl shadow-lg rotate-[-5deg] overflow-hidden z-0 opacity-80"
            >
                <Image src="/event-6.png" alt="Community Event 6" fill className="object-cover" />
            </motion.div>

            {/* Bottom Center/Left - New */}
            <motion.div
                style={{ x: x1, y: y1 }}
                initial={{ opacity: 0, y: 50 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: 1.1 }}
                className="absolute bottom-5 left-10 w-32 h-32 rounded-2xl shadow-lg rotate-[3deg] overflow-hidden z-0 opacity-70"
            >
                <Image src="/event-7.png" alt="Community Event 7" fill className="object-cover" />
            </motion.div>
        </div>
    );
}

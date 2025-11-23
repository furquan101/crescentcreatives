import Link from "next/link";
// Button import removed as we are using inline styles for now
// Actually, I'll create a simple Button component later or inline it. Let's inline for now to save time, or create a reusable one.
// I'll create a reusable Button component in components/ui/button.tsx if I had one, but I don't.
// I'll just use standard elements with classes.

export function Navbar() {
    return (
        <div className="w-full flex justify-center pt-8 pb-4 z-50">
            <nav className="flex items-center justify-between px-8 py-3 bg-white rounded-full shadow-sm w-full max-w-2xl mx-4">
                <div className="flex items-center gap-2">
                    <Link href="/" className="text-lg font-bold tracking-widest font-outfit uppercase text-black">
                        CrescentCreatives
                    </Link>
                </div>

                <div className="flex items-center gap-6">
                    <Link href="#about" className="text-xs font-bold tracking-widest hover:text-crescent-teal transition-colors hidden sm:block uppercase text-black">
                        About
                    </Link>
                    <a
                        href="https://tally.so/r/n0jrK9"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="bg-black text-white px-4 py-2 rounded-full font-medium text-sm hover:bg-gray-800 transition-colors uppercase tracking-wide"
                    >
                        Join the Community
                    </a>
                </div>
            </nav>
        </div>
    );
}

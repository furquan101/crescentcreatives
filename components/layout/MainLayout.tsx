import { Navbar } from "./Navbar";

export function MainLayout({ children }: { children: React.ReactNode }) {
    return (
        <div className="min-h-screen flex flex-col relative overflow-hidden bg-gray-50 dark:bg-crescent-navy text-foreground font-sans">
            {/* Background Elements could go here */}
            <Navbar />
            <main className="flex-1 flex flex-col relative z-10">
                {children}
            </main>
        </div>
    );
}

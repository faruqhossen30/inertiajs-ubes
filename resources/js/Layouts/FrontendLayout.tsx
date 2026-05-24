import { ReactNode } from 'react';
import Navbar from '@/Components/Frontend/Navbar';
import Footer from '@/Components/Frontend/Footer';

interface FrontendLayoutProps {
    children: ReactNode;
}

export default function FrontendLayout({ children }: FrontendLayoutProps) {
    return (
        <div className="min-h-screen flex flex-col bg-white">
            <Navbar />
            <main className="flex-1">
                {children}
            </main>
            <Footer />
        </div>
    );
}

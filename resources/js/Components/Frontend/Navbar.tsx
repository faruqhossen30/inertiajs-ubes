import { Link, usePage } from '@inertiajs/react';
import { useState, useEffect } from 'react';
import { Menu, X, Globe, ChevronDown } from 'lucide-react';

const navLinks = [
    { label: 'Home', href: '/' },
    { label: 'About Us', href: '/about-us' },
    { label: 'Our Services', href: '/our-services' },
    { label: 'Apply Now', href: '/apply' },
    { label: 'Contact', href: '/contact' },
];

export default function Navbar() {
    const [isOpen, setIsOpen] = useState(false);
    const [scrolled, setScrolled] = useState(false);
    const { url, props } = usePage<any>();
    const auth = props.auth;

    useEffect(() => {
        const handleScroll = () => {
            setScrolled(window.scrollY > 20);
        };
        window.addEventListener('scroll', handleScroll);
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    const isActive = (href: string) => {
        if (href === '/') return url === '/';
        return url.startsWith(href);
    };

    return (
        <header
            className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
                scrolled
                    ? 'bg-white/95 backdrop-blur-md shadow-md border-b border-gray-100'
                    : 'bg-transparent'
            }`}
        >
            <div className="container mx-auto px-4 lg:px-8">
                <div className="flex items-center justify-between h-18 py-3">
                    {/* Logo */}
                    <Link href="/" className="flex items-center gap-3 group">
                        <div className="w-10 h-10 rounded-full bg-gradient-to-br from-navy to-brand-blue flex items-center justify-center shadow-md group-hover:scale-105 transition-transform">
                            <Globe className="w-5 h-5 text-white" />
                        </div>
                        <div className="leading-tight">
                            <div className={`font-bold text-lg leading-none transition-colors ${scrolled ? 'text-navy' : 'text-white'}`}
                                style={{ fontFamily: 'Outfit, sans-serif' }}>
                                <span className="text-gold">EURO</span>
                                <span>BANGLA</span>
                            </div>
                            <div className={`text-[10px] font-medium tracking-widest transition-colors ${scrolled ? 'text-gray-500' : 'text-white/70'}`}>
                                EMPLOYMENT SERVICES
                            </div>
                        </div>
                    </Link>

                    {/* Desktop Navigation */}
                    <nav className="hidden lg:flex items-center gap-1">
                        {navLinks.map((link) => (
                            <Link
                                key={link.href}
                                href={link.href}
                                className={`px-4 py-2 rounded-lg text-sm font-medium transition-all duration-200 ${
                                    isActive(link.href)
                                        ? 'bg-gold text-navy font-semibold'
                                        : scrolled
                                        ? 'text-gray-700 hover:text-navy hover:bg-gray-100'
                                        : 'text-white/90 hover:text-white hover:bg-white/10'
                                }`}
                            >
                                {link.label}
                            </Link>
                        ))}
                    </nav>

                    {/* Right side */}
                    <div className="hidden lg:flex items-center gap-3">
                        {auth?.user ? (
                            <Link
                                href="/dashboard"
                                className="px-5 py-2 rounded-lg bg-navy text-white text-sm font-semibold hover:bg-brand-blue transition-all shadow-md hover:shadow-lg"
                            >
                                Dashboard
                            </Link>
                        ) : (
                            <Link
                                href="/login"
                                className={`px-5 py-2 rounded-lg text-sm font-semibold transition-all border-2 ${
                                    scrolled
                                        ? 'border-navy text-navy hover:bg-navy hover:text-white'
                                        : 'border-white/70 text-white hover:bg-white hover:text-navy'
                                }`}
                            >
                                Admin Login
                            </Link>
                        )}
                    </div>

                    {/* Mobile Menu Toggle */}
                    <button
                        id="mobile-menu-btn"
                        onClick={() => setIsOpen(!isOpen)}
                        className={`lg:hidden p-2 rounded-lg transition-colors ${
                            scrolled ? 'text-navy hover:bg-gray-100' : 'text-white hover:bg-white/10'
                        }`}
                        aria-label="Toggle menu"
                    >
                        {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
                    </button>
                </div>
            </div>

            {/* Mobile Menu */}
            <div
                className={`lg:hidden transition-all duration-300 overflow-hidden ${
                    isOpen ? 'max-h-screen opacity-100' : 'max-h-0 opacity-0'
                } bg-white border-t border-gray-100 shadow-lg`}
            >
                <div className="container mx-auto px-4 py-4 space-y-1">
                    {navLinks.map((link) => (
                        <Link
                            key={link.href}
                            href={link.href}
                            onClick={() => setIsOpen(false)}
                            className={`block px-4 py-3 rounded-lg text-sm font-medium transition-colors ${
                                isActive(link.href)
                                    ? 'bg-navy text-white'
                                    : 'text-gray-700 hover:bg-gray-50 hover:text-navy'
                            }`}
                        >
                            {link.label}
                        </Link>
                    ))}
                    <div className="pt-2 border-t border-gray-100">
                        {auth?.user ? (
                            <Link
                                href="/dashboard"
                                className="block px-4 py-3 rounded-lg text-sm font-semibold bg-navy text-white text-center"
                            >
                                Dashboard
                            </Link>
                        ) : (
                            <Link
                                href="/login"
                                className="block px-4 py-3 rounded-lg text-sm font-semibold border-2 border-navy text-navy text-center hover:bg-navy hover:text-white transition-colors"
                            >
                                Admin Login
                            </Link>
                        )}
                    </div>
                </div>
            </div>
        </header>
    );
}

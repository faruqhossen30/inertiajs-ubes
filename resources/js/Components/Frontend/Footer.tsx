import { Link } from '@inertiajs/react';
import { Globe, Phone, Mail, MapPin, MessageCircle, ArrowRight } from 'lucide-react';

const quickLinks = [
    { label: 'Home', href: '/' },
    { label: 'About Us', href: '/about-us' },
    { label: 'Our Services', href: '/our-services' },
    { label: 'Apply Now', href: '/apply' },
    { label: 'Contact Us', href: '/contact' },
];

const services = [
    'Recruitment & Selection',
    'Visa & Immigration',
    'Documentation Support',
    'Integration & Ongoing Support',
    'Global Opportunities',
];

export default function Footer() {
    return (
        <footer className="bg-navy text-white">
            {/* Main Footer */}
            <div className="container mx-auto px-4 lg:px-8 py-16">
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
                    {/* Brand Column */}
                    <div className="lg:col-span-1">
                        <Link href="/" className="flex items-center gap-3 mb-5">
                            <div className="w-10 h-10 rounded-full bg-gradient-to-br from-brand-blue to-eu-green flex items-center justify-center shadow-md">
                                <Globe className="w-5 h-5 text-white" />
                            </div>
                            <div className="leading-tight">
                                <div className="font-bold text-lg leading-none" style={{ fontFamily: 'Outfit, sans-serif' }}>
                                    <span className="text-gold">EURO</span>
                                    <span className="text-white">BANGLA</span>
                                </div>
                                <div className="text-[10px] font-medium tracking-widest text-white/60">
                                    EMPLOYMENT SERVICES
                                </div>
                            </div>
                        </Link>
                        <p className="text-white/70 text-sm leading-relaxed mb-5">
                            Connecting qualified workers from Bangladesh with leading companies across Europe.
                            Building sustainable partnerships based on trust, professionalism, and fairness.
                        </p>
                        <p className="text-white/50 text-xs font-medium tracking-wider">
                            CONNECTING BANGLADESH TALENT WITH EUROPE
                        </p>
                    </div>

                    {/* Quick Links */}
                    <div>
                        <h4 className="font-semibold text-white mb-5 text-sm tracking-wider uppercase" style={{ fontFamily: 'Outfit, sans-serif' }}>
                            Quick Links
                        </h4>
                        <ul className="space-y-3">
                            {quickLinks.map((link) => (
                                <li key={link.href}>
                                    <Link
                                        href={link.href}
                                        className="text-white/70 hover:text-gold text-sm flex items-center gap-2 group transition-colors"
                                    >
                                        <ArrowRight className="w-3 h-3 text-gold/60 group-hover:translate-x-1 transition-transform" />
                                        {link.label}
                                    </Link>
                                </li>
                            ))}
                        </ul>
                    </div>

                    {/* Services */}
                    <div>
                        <h4 className="font-semibold text-white mb-5 text-sm tracking-wider uppercase" style={{ fontFamily: 'Outfit, sans-serif' }}>
                            Our Services
                        </h4>
                        <ul className="space-y-3">
                            {services.map((service) => (
                                <li key={service}>
                                    <Link
                                        href="/our-services"
                                        className="text-white/70 hover:text-gold text-sm flex items-center gap-2 group transition-colors"
                                    >
                                        <ArrowRight className="w-3 h-3 text-gold/60 group-hover:translate-x-1 transition-transform" />
                                        {service}
                                    </Link>
                                </li>
                            ))}
                        </ul>
                    </div>

                    {/* Contact Info */}
                    <div>
                        <h4 className="font-semibold text-white mb-5 text-sm tracking-wider uppercase" style={{ fontFamily: 'Outfit, sans-serif' }}>
                            Contact Us
                        </h4>
                        <ul className="space-y-4">
                            <li className="flex items-start gap-3">
                                <div className="w-8 h-8 rounded-lg bg-white/10 flex items-center justify-center shrink-0 mt-0.5">
                                    <Phone className="w-4 h-4 text-gold" />
                                </div>
                                <div>
                                    <p className="text-white/50 text-xs mb-0.5">Phone</p>
                                    <a href="tel:+4915217161577" className="text-white/90 hover:text-gold text-sm transition-colors">
                                        +49 1521 7161577
                                    </a>
                                </div>
                            </li>
                            <li className="flex items-start gap-3">
                                <div className="w-8 h-8 rounded-lg bg-white/10 flex items-center justify-center shrink-0 mt-0.5">
                                    <MessageCircle className="w-4 h-4 text-eu-green" />
                                </div>
                                <div>
                                    <p className="text-white/50 text-xs mb-0.5">WhatsApp</p>
                                    <a href="https://wa.me/4915217161577" target="_blank" rel="noopener noreferrer" className="text-white/90 hover:text-eu-green text-sm transition-colors">
                                        +49 1521 7161577
                                    </a>
                                </div>
                            </li>
                            <li className="flex items-start gap-3">
                                <div className="w-8 h-8 rounded-lg bg-white/10 flex items-center justify-center shrink-0 mt-0.5">
                                    <Mail className="w-4 h-4 text-gold" />
                                </div>
                                <div>
                                    <p className="text-white/50 text-xs mb-0.5">Email</p>
                                    <a href="mailto:EuroBanglaGlobal@gmail.com" className="text-white/90 hover:text-gold text-sm transition-colors">
                                        EuroBanglaGlobal@gmail.com
                                    </a>
                                </div>
                            </li>
                            <li className="flex items-start gap-3">
                                <div className="w-8 h-8 rounded-lg bg-white/10 flex items-center justify-center shrink-0 mt-0.5">
                                    <MapPin className="w-4 h-4 text-gold" />
                                </div>
                                <div>
                                    <p className="text-white/50 text-xs mb-0.5">Contact Person</p>
                                    <p className="text-white/90 text-sm">Badsha Khan</p>
                                </div>
                            </li>
                        </ul>
                    </div>
                </div>
            </div>

            {/* Bottom Bar */}
            <div className="border-t border-white/10">
                <div className="container mx-auto px-4 lg:px-8 py-5 flex flex-col md:flex-row items-center justify-between gap-3">
                    <p className="text-white/50 text-xs">
                        © {new Date().getFullYear()} EuroBangla Employment Services. All rights reserved.
                    </p>
                    <p className="text-white/40 text-xs">
                        Building Connections, Creating Futures
                    </p>
                </div>
            </div>
        </footer>
    );
}

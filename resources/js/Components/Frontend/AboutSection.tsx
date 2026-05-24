import { Link } from '@inertiajs/react';
import { ArrowRight, CheckCircle } from 'lucide-react';

const bullets = [
    'Specialized international recruitment agency',
    'Focused on connecting qualified workers from Bangladesh with Europe',
    'Full professional management of the hiring process',
    'Transparent and legally compliant procedures',
    'End-to-end support from screening to integration',
];

export default function AboutSection() {
    return (
        <section id="about" className="section-padding bg-white">
            <div className="container mx-auto px-4 lg:px-8">
                <div className="grid lg:grid-cols-2 gap-12 items-center">
                    {/* Left: Visual */}
                    <div className="relative order-2 lg:order-1">
                        <div className="relative">
                            {/* Background shape */}
                            <div className="absolute inset-0 rounded-3xl bg-gradient-to-br from-navy/5 to-brand-blue/10 -rotate-3 scale-105" />
                            <div className="relative bg-gradient-to-br from-navy to-brand-blue rounded-3xl p-8 lg:p-10 text-white shadow-2xl">
                                <div className="text-4xl mb-6">🌍</div>
                                <h3 className="text-2xl font-bold mb-4" style={{ fontFamily: 'Outfit, sans-serif' }}>
                                    About EuroBangla
                                </h3>
                                <p className="text-white/80 text-sm leading-relaxed mb-6">
                                    With extensive experience in international recruitment and workforce mobility, we manage the
                                    entire hiring process professionally, transparently, and in compliance with legal requirements.
                                </p>
                                <div className="grid grid-cols-2 gap-4">
                                    {[
                                        { n: '5+', l: 'Years Active' },
                                        { n: '500+', l: 'Workers Placed' },
                                        { n: '10+', l: 'EU Countries' },
                                        { n: '100%', l: 'Satisfaction' },
                                    ].map((s) => (
                                        <div key={s.l} className="bg-white/10 rounded-xl p-3 text-center">
                                            <div className="text-gold font-bold text-xl" style={{ fontFamily: 'Outfit, sans-serif' }}>{s.n}</div>
                                            <div className="text-white/60 text-xs">{s.l}</div>
                                        </div>
                                    ))}
                                </div>
                            </div>
                        </div>

                        {/* Floating badge */}
                        <div className="absolute -bottom-4 -right-4 bg-gold text-navy rounded-2xl p-4 shadow-xl">
                            <div className="font-bold text-lg" style={{ fontFamily: 'Outfit, sans-serif' }}>Trusted</div>
                            <div className="text-xs font-medium">Since 2019</div>
                        </div>
                    </div>

                    {/* Right: Content */}
                    <div className="order-1 lg:order-2">
                        <div className="inline-flex items-center gap-2 bg-brand-blue/10 text-brand-blue rounded-full px-4 py-1.5 text-sm font-semibold mb-5">
                            Who We Are
                        </div>
                        <h2 className="section-title text-navy mb-6">
                            About EuroBangla Employment Services
                        </h2>
                        <p className="text-gray-600 text-lg leading-relaxed mb-5">
                            We are a specialized international recruitment agency focused on connecting
                            qualified workers from Bangladesh with companies across Europe.
                        </p>
                        <p className="text-gray-600 leading-relaxed mb-8">
                            Our mission is to help European businesses meet their workforce demands by providing
                            reliable, motivated, and skilled employees — while giving Bangladeshi workers
                            access to quality employment opportunities abroad.
                        </p>

                        {/* Bullets */}
                        <ul className="space-y-3 mb-8">
                            {bullets.map((item) => (
                                <li key={item} className="flex items-start gap-3">
                                    <CheckCircle className="w-5 h-5 text-eu-green mt-0.5 shrink-0" />
                                    <span className="text-gray-700 text-sm">{item}</span>
                                </li>
                            ))}
                        </ul>

                        <Link
                            href="/about-us"
                            id="about-learn-more-btn"
                            className="inline-flex items-center gap-2 bg-navy text-white font-semibold px-6 py-3 rounded-xl hover:bg-brand-blue transition-all shadow-md"
                        >
                            Learn More About Us
                            <ArrowRight className="w-4 h-4" />
                        </Link>
                    </div>
                </div>
            </div>
        </section>
    );
}

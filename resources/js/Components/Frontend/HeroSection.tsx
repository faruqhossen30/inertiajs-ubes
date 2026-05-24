import { Link } from '@inertiajs/react';
import { ArrowRight, CheckCircle, Users, Globe } from 'lucide-react';
import { useEffect, useRef } from 'react';

const highlights = [
    'Professional Recruitment Team',
    'End-to-End Relocation Support',
    'Transparent & Ethical Process',
];

export default function HeroSection() {
    const heroRef = useRef<HTMLDivElement>(null);

    useEffect(() => {
        const observer = new IntersectionObserver(
            (entries) => {
                entries.forEach((entry) => {
                    if (entry.isIntersecting) {
                        entry.target.classList.add('fade-in-up');
                    }
                });
            },
            { threshold: 0.1 }
        );

        const elements = heroRef.current?.querySelectorAll('.animate-on-scroll');
        elements?.forEach((el) => observer.observe(el));

        return () => observer.disconnect();
    }, []);

    return (
        <section
            ref={heroRef}
            className="relative min-h-screen flex items-center overflow-hidden"
            style={{
                background: 'linear-gradient(135deg, #091e42 0%, #0D2B5E 40%, #1B4F9B 100%)',
            }}
        >
            {/* Background pattern */}
            <div className="absolute inset-0 overflow-hidden">
                {/* Gradient blobs */}
                <div className="absolute top-0 right-0 w-[600px] h-[600px] rounded-full opacity-10"
                    style={{ background: 'radial-gradient(circle, #F5A623 0%, transparent 70%)', transform: 'translate(30%, -30%)' }}
                />
                <div className="absolute bottom-0 left-0 w-[400px] h-[400px] rounded-full opacity-10"
                    style={{ background: 'radial-gradient(circle, #2D9E47 0%, transparent 70%)', transform: 'translate(-30%, 30%)' }}
                />

                {/* Grid pattern */}
                <div className="absolute inset-0 opacity-5"
                    style={{
                        backgroundImage: `linear-gradient(rgba(255,255,255,0.1) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.1) 1px, transparent 1px)`,
                        backgroundSize: '60px 60px'
                    }}
                />

                {/* Landmark silhouettes */}
                <svg className="absolute bottom-0 right-0 w-full h-64 opacity-10" viewBox="0 0 1400 280" preserveAspectRatio="xMidYMax meet" fill="white">
                    {/* Big Ben */}
                    <rect x="1050" y="80" width="30" height="200" />
                    <rect x="1040" y="60" width="50" height="25" />
                    <rect x="1055" y="40" width="20" height="25" />
                    <rect x="1063" y="20" width="4" height="25" />
                    {/* Eiffel Tower */}
                    <polygon points="1200,80 1180,280 1220,280" />
                    <polygon points="1200,80 1170,180 1230,180" />
                    <line x1="1200" y1="60" x2="1200" y2="80" strokeWidth="4" stroke="white" />
                    <rect x="1175" y="180" width="50" height="5" />
                    <rect x="1165" y="230" width="70" height="5" />
                    {/* Colosseum arches */}
                    <rect x="100" y="150" width="200" height="130" rx="5" />
                    <rect x="120" y="170" width="25" height="40" rx="12" fill="#091e42" />
                    <rect x="155" y="170" width="25" height="40" rx="12" fill="#091e42" />
                    <rect x="190" y="170" width="25" height="40" rx="12" fill="#091e42" />
                    <rect x="225" y="170" width="25" height="40" rx="12" fill="#091e42" />
                    <rect x="120" y="215" width="25" height="40" rx="12" fill="#091e42" />
                    <rect x="155" y="215" width="25" height="40" rx="12" fill="#091e42" />
                    <rect x="190" y="215" width="25" height="40" rx="12" fill="#091e42" />
                    <rect x="225" y="215" width="25" height="40" rx="12" fill="#091e42" />
                    {/* Brandenburg Gate */}
                    <rect x="550" y="120" width="200" height="160" />
                    <rect x="530" y="100" width="240" height="25" />
                    <rect x="540" y="140" width="30" height="140" fill="#091e42" />
                    <rect x="585" y="180" width="30" height="100" fill="#091e42" />
                    <rect x="630" y="180" width="30" height="100" fill="#091e42" />
                    <rect x="680" y="140" width="30" height="140" fill="#091e42" />
                </svg>
            </div>

            {/* Content */}
            <div className="relative z-10 container mx-auto px-4 lg:px-8 pt-24 pb-16">
                <div className="max-w-3xl">
                    {/* Badge */}
                    <div className="animate-on-scroll opacity-0 inline-flex items-center gap-2 bg-white/10 backdrop-blur-sm border border-white/20 rounded-full px-4 py-2 mb-8">
                        <Globe className="w-4 h-4 text-gold" />
                        <span className="text-white/90 text-sm font-medium">Your Trusted Partner for European Employment</span>
                    </div>

                    {/* Main Heading */}
                    <h1 className="animate-on-scroll opacity-0 text-white font-bold leading-tight mb-6"
                        style={{ fontFamily: 'Outfit, sans-serif', fontSize: 'clamp(2.5rem, 6vw, 4.5rem)', animationDelay: '0.1s' }}>
                        Connecting
                        <span className="block" style={{ color: '#F5A623' }}>Bangladesh Talent</span>
                        <span className="block">with Europe</span>
                    </h1>

                    {/* Subtext */}
                    <p className="animate-on-scroll opacity-0 text-white/80 text-lg lg:text-xl leading-relaxed mb-8"
                        style={{ animationDelay: '0.2s' }}>
                        We help skilled workers from Bangladesh build a better future in Europe.
                        From recruitment to integration — we handle it all, professionally and transparently.
                    </p>

                    {/* Highlights */}
                    <ul className="animate-on-scroll opacity-0 space-y-3 mb-10" style={{ animationDelay: '0.3s' }}>
                        {highlights.map((item) => (
                            <li key={item} className="flex items-center gap-3 text-white/90">
                                <CheckCircle className="w-5 h-5 text-eu-green shrink-0" />
                                <span className="text-sm font-medium">{item}</span>
                            </li>
                        ))}
                    </ul>

                    {/* CTA Buttons */}
                    <div className="animate-on-scroll opacity-0 flex flex-wrap gap-4" style={{ animationDelay: '0.4s' }}>
                        <Link
                            href="/apply"
                            id="hero-apply-btn"
                            className="inline-flex items-center gap-2 bg-gold text-navy font-bold px-8 py-4 rounded-xl hover:bg-gold-light transition-all shadow-lg hover:shadow-xl hover:-translate-y-0.5 text-base"
                        >
                            Apply Now
                            <ArrowRight className="w-5 h-5" />
                        </Link>
                        <Link
                            href="/our-services"
                            id="hero-services-btn"
                            className="inline-flex items-center gap-2 border-2 border-white/70 text-white font-bold px-8 py-4 rounded-xl hover:bg-white hover:text-navy transition-all text-base"
                        >
                            Our Services
                        </Link>
                    </div>
                </div>
            </div>

            {/* Bottom wave */}
            <div className="absolute bottom-0 left-0 right-0">
                <svg viewBox="0 0 1440 80" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-full">
                    <path d="M0,40 C360,80 1080,0 1440,40 L1440,80 L0,80 Z" fill="white" />
                </svg>
            </div>
        </section>
    );
}

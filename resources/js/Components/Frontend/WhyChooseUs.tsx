import { CheckCircle, Star } from 'lucide-react';

const reasons = [
    {
        title: 'Specialized in the European Labor Market',
        description: 'Deep knowledge of European employment laws, regulations, and labor market needs.',
    },
    {
        title: 'Access to Qualified & Motivated Workers',
        description: 'Our extensive network in Bangladesh provides access to skilled, vetted candidates.',
    },
    {
        title: 'End-to-End Recruitment & Relocation Support',
        description: 'From initial screening to arrival and integration — we manage the entire journey.',
    },
    {
        title: 'Transparent and Professional Processes',
        description: 'Every step is handled with full transparency, honesty, and legal compliance.',
    },
    {
        title: 'Strong Focus on Long-Term Cooperation',
        description: 'We build lasting partnerships between employers and workers for sustainable success.',
    },
];

export default function WhyChooseUs() {
    return (
        <section
            id="why-choose-us"
            className="section-padding relative overflow-hidden"
            style={{ background: 'linear-gradient(135deg, #091e42 0%, #0D2B5E 60%, #1B4F9B 100%)' }}
        >
            {/* Background decoration */}
            <div className="absolute inset-0 opacity-5"
                style={{
                    backgroundImage: `linear-gradient(rgba(255,255,255,0.15) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.15) 1px, transparent 1px)`,
                    backgroundSize: '50px 50px'
                }}
            />
            <div className="absolute top-0 right-0 w-96 h-96 rounded-full opacity-5"
                style={{ background: 'radial-gradient(circle, #F5A623, transparent 70%)', transform: 'translate(30%, -30%)' }}
            />

            <div className="relative z-10 container mx-auto px-4 lg:px-8">
                <div className="grid lg:grid-cols-2 gap-12 items-center">
                    {/* Left: Header + Reasons */}
                    <div>
                        <div className="inline-flex items-center gap-2 bg-gold/20 text-gold rounded-full px-4 py-1.5 text-sm font-semibold mb-5">
                            <Star className="w-4 h-4" />
                            Why Choose Us
                        </div>
                        <h2 className="text-3xl lg:text-4xl font-bold text-white mb-4 leading-tight"
                            style={{ fontFamily: 'Outfit, sans-serif' }}>
                            The Trusted Bridge Between
                            <span className="text-gold"> Bangladesh & Europe</span>
                        </h2>
                        <p className="text-white/70 text-lg mb-10 leading-relaxed">
                            We combine local expertise with international standards to deliver unmatched recruitment services.
                        </p>

                        <ul className="space-y-5">
                            {reasons.map((reason) => (
                                <li key={reason.title} className="flex gap-4 group">
                                    <div className="shrink-0 w-6 h-6 mt-0.5">
                                        <CheckCircle className="w-6 h-6 text-eu-green" />
                                    </div>
                                    <div>
                                        <h4 className="font-semibold text-white mb-1" style={{ fontFamily: 'Outfit, sans-serif' }}>
                                            {reason.title}
                                        </h4>
                                        <p className="text-white/60 text-sm leading-relaxed">
                                            {reason.description}
                                        </p>
                                    </div>
                                </li>
                            ))}
                        </ul>
                    </div>

                    {/* Right: Excellence Badge + Stats */}
                    <div className="flex flex-col items-center lg:items-end gap-6">
                        {/* Excellence Badge */}
                        <div className="relative w-56 h-56">
                            <div className="absolute inset-0 rounded-full border-4 border-gold/30 animate-spin" style={{ animationDuration: '20s' }} />
                            <div className="absolute inset-4 rounded-full border-2 border-gold/20" />
                            <div className="absolute inset-0 flex flex-col items-center justify-center text-center p-6">
                                <Star className="w-10 h-10 text-gold mb-2" />
                                <div className="text-gold font-bold text-xs tracking-widest uppercase mb-1">Committed to</div>
                                <div className="text-white font-bold text-xl" style={{ fontFamily: 'Outfit, sans-serif' }}>EXCELLENCE</div>
                                <div className="text-white/50 text-xs mt-1">Since 2019</div>
                            </div>
                        </div>

                        {/* Cards */}
                        <div className="grid grid-cols-2 gap-4 w-full max-w-sm">
                            {[
                                { label: 'Satisfied Clients', value: '100+' },
                                { label: 'Workers Placed', value: '500+' },
                                { label: 'EU Countries', value: '10+' },
                                { label: 'Success Rate', value: '98%' },
                            ].map((item) => (
                                <div key={item.label} className="bg-white/10 backdrop-blur-sm border border-white/10 rounded-2xl p-4 text-center">
                                    <div className="text-gold font-bold text-2xl mb-1" style={{ fontFamily: 'Outfit, sans-serif' }}>
                                        {item.value}
                                    </div>
                                    <div className="text-white/60 text-xs">{item.label}</div>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
}

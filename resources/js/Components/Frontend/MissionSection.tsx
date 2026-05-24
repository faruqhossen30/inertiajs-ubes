import { Target, Heart, Shield } from 'lucide-react';

const values = [
    { icon: Target, label: 'Mission', text: 'Build sustainable connections between international talent and European employers.' },
    { icon: Heart, label: 'Vision', text: 'Be the most trusted and ethical recruitment bridge between Bangladesh and Europe.' },
    { icon: Shield, label: 'Values', text: 'Trust, fairness, professionalism, transparency, and long-term partnerships.' },
];

export default function MissionSection() {
    return (
        <section id="mission" className="section-padding bg-gray-50">
            <div className="container mx-auto px-4 lg:px-8">
                <div className="grid lg:grid-cols-2 gap-12 items-center">
                    {/* Left: Text */}
                    <div>
                        <div className="inline-flex items-center gap-2 bg-navy/10 text-navy rounded-full px-4 py-1.5 text-sm font-semibold mb-5">
                            Our Purpose
                        </div>
                        <h2 className="section-title text-navy mb-6">
                            Our Mission & Vision
                        </h2>
                        <p className="text-gray-600 text-lg leading-relaxed mb-8">
                            We build sustainable connections between international talent and European employers.
                            Our work is based on <strong className="text-navy">trust, fairness, professionalism</strong>, and long-term partnerships.
                        </p>
                        <p className="text-gray-600 leading-relaxed mb-10">
                            We envision a world where skilled workers from Bangladesh can access quality employment opportunities in Europe,
                            contributing to both their personal growth and the economic development of host countries.
                        </p>

                        <div className="space-y-5">
                            {values.map((val) => (
                                <div key={val.label} className="flex gap-4">
                                    <div className="w-10 h-10 rounded-xl bg-navy flex items-center justify-center shrink-0">
                                        <val.icon className="w-5 h-5 text-gold" />
                                    </div>
                                    <div>
                                        <h4 className="font-semibold text-navy mb-1" style={{ fontFamily: 'Outfit, sans-serif' }}>
                                            {val.label}
                                        </h4>
                                        <p className="text-gray-600 text-sm leading-relaxed">{val.text}</p>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>

                    {/* Right: Visual */}
                    <div className="relative flex items-center justify-center">
                        {/* Decorative card */}
                        <div className="relative w-full max-w-sm">
                            <div className="absolute -top-4 -left-4 w-full h-full rounded-3xl bg-gold/20" />
                            <div className="absolute -bottom-4 -right-4 w-full h-full rounded-3xl bg-eu-green/10" />
                            <div className="relative bg-navy rounded-3xl p-8 text-white shadow-2xl">
                                <div className="text-center mb-8">
                                    <div className="text-5xl mb-4">🤝</div>
                                    <h3 className="text-xl font-bold mb-2" style={{ fontFamily: 'Outfit, sans-serif' }}>
                                        Building Connections,
                                    </h3>
                                    <h3 className="text-xl font-bold text-gold" style={{ fontFamily: 'Outfit, sans-serif' }}>
                                        Creating Futures
                                    </h3>
                                </div>
                                <div className="space-y-3 border-t border-white/10 pt-6">
                                    {[
                                        'Bangladesh → Europe Pipeline',
                                        'Full Legal Compliance',
                                        'Long-term Relationships',
                                        'Ethical Hiring Practices',
                                    ].map((item) => (
                                        <div key={item} className="flex items-center gap-2 text-sm text-white/80">
                                            <div className="w-1.5 h-1.5 rounded-full bg-gold shrink-0" />
                                            {item}
                                        </div>
                                    ))}
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
}

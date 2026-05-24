import { Head } from '@inertiajs/react';
import FrontendLayout from '@/Layouts/FrontendLayout';
import { CheckCircle, Target, Heart, Shield, Globe, Users, Award, Handshake } from 'lucide-react';

const values = [
    { icon: Shield, title: 'Trust', desc: 'We build relationships based on integrity and honesty.' },
    { icon: Heart, title: 'Fairness', desc: 'Equal opportunities and ethical treatment for all parties.' },
    { icon: Target, title: 'Professionalism', desc: 'High standards in every step of our service delivery.' },
    { icon: Globe, title: 'Transparency', desc: 'Open, clear communication throughout every process.' },
];

const team = [
    { name: 'Badsha Khan', role: 'Founder & Representative', initial: 'BK' },
];

const milestones = [
    { year: '2019', event: 'EuroBangla Employment Services founded' },
    { year: '2020', event: 'First successful worker placements in Germany & Poland' },
    { year: '2021', event: 'Expanded to 5 European countries' },
    { year: '2022', event: 'Reached 200+ successful placements' },
    { year: '2023', event: 'Established full visa & immigration support service' },
    { year: '2024', event: 'Expanded network to 10+ European countries' },
    { year: '2025', event: '500+ workers successfully placed in Europe' },
];

export default function AboutPage() {
    return (
        <FrontendLayout>
            <Head>
                <title>About Us — EuroBangla Employment Services</title>
                <meta name="description" content="Learn about EuroBangla Employment Services — our story, mission, values, and the team behind Bangladesh's trusted European recruitment agency." />
            </Head>

            {/* Page Hero */}
            <section
                className="pt-32 pb-20 relative overflow-hidden"
                style={{ background: 'linear-gradient(135deg, #091e42 0%, #0D2B5E 60%, #1B4F9B 100%)' }}
            >
                <div className="absolute inset-0 opacity-5"
                    style={{
                        backgroundImage: `linear-gradient(rgba(255,255,255,0.15) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.15) 1px, transparent 1px)`,
                        backgroundSize: '50px 50px'
                    }}
                />
                <div className="container mx-auto px-4 lg:px-8 relative z-10 text-center">
                    <div className="inline-flex items-center gap-2 bg-white/10 border border-white/20 rounded-full px-4 py-1.5 text-sm font-semibold text-white/90 mb-5">
                        <Globe className="w-4 h-4 text-gold" />
                        Who We Are
                    </div>
                    <h1 className="text-4xl lg:text-5xl font-bold text-white mb-4" style={{ fontFamily: 'Outfit, sans-serif' }}>
                        About <span className="text-gold">EuroBangla</span>
                    </h1>
                    <p className="text-white/70 text-lg max-w-2xl mx-auto">
                        Connecting Bangladesh Talent with Europe — Built on trust, fairness, and long-term partnerships.
                    </p>
                </div>
                <div className="absolute bottom-0 left-0 right-0">
                    <svg viewBox="0 0 1440 60" fill="none" className="w-full">
                        <path d="M0,30 C360,60 1080,0 1440,30 L1440,60 L0,60 Z" fill="white" />
                    </svg>
                </div>
            </section>

            {/* Company Story */}
            <section className="section-padding bg-white">
                <div className="container mx-auto px-4 lg:px-8">
                    <div className="grid lg:grid-cols-2 gap-12 items-start">
                        <div>
                            <div className="inline-flex items-center gap-2 bg-brand-blue/10 text-brand-blue rounded-full px-4 py-1.5 text-sm font-semibold mb-5">
                                Our Story
                            </div>
                            <h2 className="section-title text-navy mb-6">
                                Who We Are
                            </h2>
                            <p className="text-gray-600 text-lg leading-relaxed mb-5">
                                EuroBangla Employment Services is a specialized international recruitment agency focused on
                                connecting qualified workers from Bangladesh with companies across Europe.
                            </p>
                            <p className="text-gray-600 leading-relaxed mb-5">
                                Our mission is to help European businesses meet their workforce demands by providing
                                reliable, motivated, and skilled employees — while giving Bangladeshi workers
                                access to quality employment opportunities in Europe.
                            </p>
                            <p className="text-gray-600 leading-relaxed mb-8">
                                With extensive experience in international recruitment and workforce mobility, we manage the
                                entire hiring process professionally, transparently, and in compliance with all legal requirements.
                                We believe that when people have the right opportunity, they can build better futures for themselves and their families.
                            </p>

                            <div className="grid grid-cols-2 gap-4">
                                {[
                                    { n: '5+', l: 'Years Active' },
                                    { n: '500+', l: 'Workers Placed' },
                                    { n: '10+', l: 'EU Countries' },
                                    { n: '100+', l: 'Partner Companies' },
                                ].map((s) => (
                                    <div key={s.l} className="bg-gray-50 rounded-2xl p-5 text-center border border-gray-100">
                                        <div className="text-gold font-bold text-3xl mb-1" style={{ fontFamily: 'Outfit, sans-serif' }}>{s.n}</div>
                                        <div className="text-gray-500 text-sm">{s.l}</div>
                                    </div>
                                ))}
                            </div>
                        </div>

                        <div>
                            <h3 className="text-xl font-bold text-navy mb-6" style={{ fontFamily: 'Outfit, sans-serif' }}>
                                What Makes Us Different
                            </h3>
                            <div className="space-y-4">
                                {[
                                    'Specialized in European labor market compliance',
                                    'Access to a large pool of qualified, motivated workers from Bangladesh',
                                    'Full end-to-end recruitment and relocation support',
                                    'Transparent processes with ethical hiring practices',
                                    'Strong focus on integration and long-term employment success',
                                    'Experienced multilingual team familiar with EU employment laws',
                                    'Dedicated post-placement support for workers and employers',
                                ].map((item) => (
                                    <div key={item} className="flex gap-3 p-4 rounded-xl border border-gray-100 hover:border-brand-blue/20 hover:bg-blue-50/30 transition-colors">
                                        <CheckCircle className="w-5 h-5 text-eu-green shrink-0 mt-0.5" />
                                        <span className="text-gray-700 text-sm">{item}</span>
                                    </div>
                                ))}
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* Mission, Vision, Values */}
            <section className="section-padding bg-gray-50">
                <div className="container mx-auto px-4 lg:px-8">
                    <div className="text-center max-w-2xl mx-auto mb-14">
                        <h2 className="section-title text-navy">Mission, Vision & Values</h2>
                    </div>

                    {/* Mission & Vision */}
                    <div className="grid md:grid-cols-2 gap-6 mb-10">
                        <div className="bg-navy rounded-2xl p-8 text-white">
                            <div className="w-12 h-12 rounded-xl bg-gold/20 flex items-center justify-center mb-5">
                                <Target className="w-6 h-6 text-gold" />
                            </div>
                            <h3 className="text-xl font-bold mb-4" style={{ fontFamily: 'Outfit, sans-serif' }}>Our Mission</h3>
                            <p className="text-white/80 leading-relaxed">
                                To build sustainable connections between international talent and European employers.
                                Our work is based on trust, fairness, professionalism, and long-term partnerships
                                that benefit both workers and businesses.
                            </p>
                        </div>
                        <div className="bg-brand-blue rounded-2xl p-8 text-white">
                            <div className="w-12 h-12 rounded-xl bg-gold/20 flex items-center justify-center mb-5">
                                <Globe className="w-6 h-6 text-gold" />
                            </div>
                            <h3 className="text-xl font-bold mb-4" style={{ fontFamily: 'Outfit, sans-serif' }}>Our Vision</h3>
                            <p className="text-white/80 leading-relaxed">
                                To be the most trusted and ethical recruitment bridge between Bangladesh and Europe,
                                creating pathways for thousands of skilled workers to build better futures
                                while helping European employers find the talent they need.
                            </p>
                        </div>
                    </div>

                    {/* Core Values */}
                    <div className="grid grid-cols-2 lg:grid-cols-4 gap-5">
                        {values.map((val) => (
                            <div key={val.title} className="bg-white rounded-2xl p-6 border border-gray-100 text-center hover:border-brand-blue/20 hover:shadow-md transition-all hover:-translate-y-1">
                                <div className="w-12 h-12 rounded-xl bg-navy/5 flex items-center justify-center mb-4 mx-auto">
                                    <val.icon className="w-6 h-6 text-navy" />
                                </div>
                                <h4 className="font-bold text-navy mb-2" style={{ fontFamily: 'Outfit, sans-serif' }}>{val.title}</h4>
                                <p className="text-gray-500 text-sm leading-relaxed">{val.desc}</p>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Timeline / Milestones */}
            <section className="section-padding bg-white">
                <div className="container mx-auto px-4 lg:px-8">
                    <div className="text-center max-w-2xl mx-auto mb-14">
                        <div className="inline-flex items-center gap-2 bg-gold/10 text-gold-dark rounded-full px-4 py-1.5 text-sm font-semibold mb-4">
                            Our Journey
                        </div>
                        <h2 className="section-title text-navy">Our Milestones</h2>
                    </div>

                    <div className="max-w-3xl mx-auto">
                        <div className="relative">
                            {/* Timeline line */}
                            <div className="absolute left-8 top-0 bottom-0 w-0.5 bg-gradient-to-b from-navy via-brand-blue to-eu-green" />

                            <div className="space-y-6">
                                {milestones.map((m, i) => (
                                    <div key={m.year} className="flex gap-6 items-start">
                                        <div className="w-16 h-16 rounded-full bg-navy flex items-center justify-center shrink-0 z-10 shadow-lg">
                                            <span className="text-white text-xs font-bold">{m.year}</span>
                                        </div>
                                        <div className="flex-1 bg-gray-50 rounded-2xl p-5 border border-gray-100 hover:border-brand-blue/20 hover:shadow-sm transition-all mt-2">
                                            <p className="text-gray-700 text-sm">{m.event}</p>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* Team */}
            <section className="section-padding bg-gray-50">
                <div className="container mx-auto px-4 lg:px-8">
                    <div className="text-center max-w-2xl mx-auto mb-14">
                        <div className="inline-flex items-center gap-2 bg-brand-blue/10 text-brand-blue rounded-full px-4 py-1.5 text-sm font-semibold mb-4">
                            <Users className="w-4 h-4" />
                            Our Team
                        </div>
                        <h2 className="section-title text-navy">Meet the Team</h2>
                        <p className="text-gray-600 mt-4 text-lg">The people behind EuroBangla's success</p>
                    </div>
                    <div className="flex justify-center">
                        {team.map((member) => (
                            <div key={member.name} className="bg-white rounded-2xl p-8 text-center border border-gray-100 shadow-md w-64">
                                <div className="w-20 h-20 rounded-full bg-gradient-to-br from-navy to-brand-blue flex items-center justify-center text-white font-bold text-2xl mb-4 mx-auto shadow-lg">
                                    {member.initial}
                                </div>
                                <h3 className="font-bold text-navy text-lg mb-1" style={{ fontFamily: 'Outfit, sans-serif' }}>{member.name}</h3>
                                <p className="text-gray-500 text-sm">{member.role}</p>
                            </div>
                        ))}
                    </div>
                </div>
            </section>
        </FrontendLayout>
    );
}

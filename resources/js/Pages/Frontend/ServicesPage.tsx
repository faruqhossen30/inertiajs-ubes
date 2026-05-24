import { Head, Link } from '@inertiajs/react';
import FrontendLayout from '@/Layouts/FrontendLayout';
import { Search, Plane, FileText, Users, Globe, ArrowRight, CheckCircle } from 'lucide-react';

const services = [
    {
        id: 'recruitment',
        icon: Search,
        title: 'Recruitment & Candidate Selection',
        tagline: 'The right talent for your business needs',
        description: 'We identify and recruit suitable candidates based on the specific needs of our clients. Through structured screening and evaluation processes, we ensure that candidates meet the required qualifications, skills, and motivation.',
        features: [
            'In-depth job requirement analysis',
            'Structured interviews and skill assessments',
            'Background verification and reference checks',
            'Shortlisting and client presentation',
            'Post-placement performance follow-up',
        ],
        gradient: 'from-blue-500 to-brand-blue',
        bg: 'bg-blue-50',
        border: 'border-blue-200',
    },
    {
        id: 'visa',
        icon: Plane,
        title: 'Visa & Immigration Assistance',
        tagline: 'Smooth pathways to working in Europe',
        description: 'We support both employers and workers throughout the visa and immigration process, ensuring smooth and timely preparation for employment in Europe. Our team stays up-to-date with the latest immigration regulations.',
        features: [
            'Work visa application guidance',
            'Document preparation and review',
            'Coordination with embassies and authorities',
            'Tracking application status',
            'Pre-departure preparation support',
        ],
        gradient: 'from-navy to-brand-blue',
        bg: 'bg-slate-50',
        border: 'border-slate-200',
    },
    {
        id: 'documentation',
        icon: FileText,
        title: 'Documentation & Administrative Support',
        tagline: 'Accurate, efficient, and complete',
        description: 'Our team assists with all necessary documentation and coordinates administrative procedures efficiently and accurately. We handle the paperwork so you can focus on what matters most.',
        features: [
            'Contract preparation and review',
            'Work permit applications',
            'Official document translation',
            'Administrative coordination with employers',
            'Compliance with legal requirements',
        ],
        gradient: 'from-eu-green to-teal-500',
        bg: 'bg-green-50',
        border: 'border-green-200',
    },
    {
        id: 'integration',
        icon: Users,
        title: 'Integration & Ongoing Support',
        tagline: 'Beyond placement — building success',
        description: 'Successful recruitment goes beyond arrival. We assist workers with integration, orientation, and communication support to promote long-term employment success and stability in their new environment.',
        features: [
            'Pre-arrival orientation programs',
            'Workplace and cultural integration support',
            'Language assistance and communication',
            'Ongoing welfare check-ins',
            'Conflict resolution and mediation',
        ],
        gradient: 'from-gold to-amber-500',
        bg: 'bg-amber-50',
        border: 'border-amber-200',
    },
    {
        id: 'global',
        icon: Globe,
        title: 'Global Opportunities',
        tagline: 'Access to Europe-wide employment',
        description: 'We open doors to employment opportunities across multiple European countries. Our extensive network of partner companies gives workers access to a wide range of sectors and positions throughout Europe.',
        features: [
            'Network across 10+ European countries',
            'Partnerships with leading EU employers',
            'Access to diverse industries and roles',
            'Country-specific employment guidance',
            'International career development support',
        ],
        gradient: 'from-purple-500 to-indigo-500',
        bg: 'bg-purple-50',
        border: 'border-purple-200',
    },
];

const process = [
    { step: '01', title: 'Initial Consultation', desc: 'We discuss your needs — whether you are an employer looking for talent or a worker seeking opportunities in Europe.' },
    { step: '02', title: 'Matching & Selection', desc: 'We match suitable candidates based on skills, experience, and employer requirements through our structured evaluation process.' },
    { step: '03', title: 'Documentation & Visa', desc: 'We handle all paperwork, document preparation, and visa/immigration support to ensure a smooth process.' },
    { step: '04', title: 'Placement & Integration', desc: 'After placement, we provide ongoing support to both workers and employers for long-term success.' },
];

export default function ServicesPage() {
    return (
        <FrontendLayout>
            <Head>
                <title>Our Services — EuroBangla Employment Services</title>
                <meta name="description" content="Explore EuroBangla's comprehensive recruitment and workforce solutions: candidate selection, visa assistance, documentation, integration support, and global opportunities." />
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
                        What We Offer
                    </div>
                    <h1 className="text-4xl lg:text-5xl font-bold text-white mb-4" style={{ fontFamily: 'Outfit, sans-serif' }}>
                        Our <span className="text-gold">Services</span>
                    </h1>
                    <p className="text-white/70 text-lg max-w-2xl mx-auto">
                        Comprehensive end-to-end recruitment and relocation solutions tailored to connect the right talent with the right opportunity.
                    </p>
                </div>
                <div className="absolute bottom-0 left-0 right-0">
                    <svg viewBox="0 0 1440 60" fill="none" className="w-full">
                        <path d="M0,30 C360,60 1080,0 1440,30 L1440,60 L0,60 Z" fill="white" />
                    </svg>
                </div>
            </section>

            {/* Services Detail */}
            <section className="section-padding bg-white">
                <div className="container mx-auto px-4 lg:px-8">
                    <div className="space-y-16">
                        {services.map((service, index) => (
                            <div
                                key={service.id}
                                id={service.id}
                                className={`grid lg:grid-cols-2 gap-10 items-center ${index % 2 === 1 ? 'lg:grid-flow-dense' : ''}`}
                            >
                                {/* Icon/Visual */}
                                <div className={`${index % 2 === 1 ? 'lg:col-start-2' : ''}`}>
                                    <div className={`${service.bg} border ${service.border} rounded-3xl p-10 flex flex-col items-center text-center`}>
                                        <div className={`w-20 h-20 rounded-2xl bg-gradient-to-br ${service.gradient} flex items-center justify-center mb-6 shadow-lg`}>
                                            <service.icon className="w-10 h-10 text-white" />
                                        </div>
                                        <h3 className="text-xl font-bold text-navy mb-2" style={{ fontFamily: 'Outfit, sans-serif' }}>
                                            {service.tagline}
                                        </h3>
                                        <p className="text-gray-500 text-sm">{service.title}</p>
                                    </div>
                                </div>

                                {/* Content */}
                                <div className={`${index % 2 === 1 ? 'lg:col-start-1 lg:row-start-1' : ''}`}>
                                    <div className={`inline-flex items-center gap-2 bg-gradient-to-r ${service.gradient} text-white rounded-full px-4 py-1.5 text-sm font-semibold mb-4`}>
                                        <service.icon className="w-4 h-4" />
                                        Service {String(index + 1).padStart(2, '0')}
                                    </div>
                                    <h2 className="text-2xl lg:text-3xl font-bold text-navy mb-4" style={{ fontFamily: 'Outfit, sans-serif' }}>
                                        {service.title}
                                    </h2>
                                    <p className="text-gray-600 leading-relaxed mb-6">
                                        {service.description}
                                    </p>
                                    <ul className="space-y-3">
                                        {service.features.map((feat) => (
                                            <li key={feat} className="flex items-start gap-3">
                                                <CheckCircle className="w-5 h-5 text-eu-green shrink-0 mt-0.5" />
                                                <span className="text-gray-700 text-sm">{feat}</span>
                                            </li>
                                        ))}
                                    </ul>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* How It Works */}
            <section className="section-padding bg-gray-50">
                <div className="container mx-auto px-4 lg:px-8">
                    <div className="text-center max-w-2xl mx-auto mb-14">
                        <div className="inline-flex items-center gap-2 bg-brand-blue/10 text-brand-blue rounded-full px-4 py-1.5 text-sm font-semibold mb-4">
                            Our Process
                        </div>
                        <h2 className="section-title text-navy">How It Works</h2>
                        <p className="text-gray-600 mt-4 text-lg">A simple, transparent, 4-step process from consultation to placement.</p>
                    </div>

                    <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
                        {process.map((step, i) => (
                            <div key={step.step} className="relative">
                                {i < process.length - 1 && (
                                    <div className="hidden lg:block absolute top-8 left-full w-full h-0.5 bg-gradient-to-r from-brand-blue to-eu-green z-0" style={{ width: 'calc(100% - 2rem)', left: '50%' }} />
                                )}
                                <div className="relative z-10 bg-white rounded-2xl p-6 border border-gray-100 hover:border-brand-blue/30 hover:shadow-md transition-all text-center">
                                    <div className="w-16 h-16 rounded-2xl bg-navy flex items-center justify-center mx-auto mb-4 shadow-md">
                                        <span className="text-gold font-bold text-lg" style={{ fontFamily: 'Outfit, sans-serif' }}>{step.step}</span>
                                    </div>
                                    <h3 className="font-bold text-navy mb-3" style={{ fontFamily: 'Outfit, sans-serif' }}>{step.title}</h3>
                                    <p className="text-gray-600 text-sm leading-relaxed">{step.desc}</p>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* FAQ */}
            <section className="section-padding bg-white">
                <div className="container mx-auto px-4 lg:px-8">
                    <div className="max-w-3xl mx-auto">
                        <div className="text-center mb-14">
                            <h2 className="section-title text-navy">Frequently Asked Questions</h2>
                        </div>
                        <div className="space-y-4">
                            {[
                                { q: 'Who can apply for jobs through EuroBangla?', a: 'Any qualified worker from Bangladesh with relevant skills and experience in our target industries can apply. We welcome applications from all skill levels.' },
                                { q: 'How long does the recruitment process take?', a: 'The process typically takes 4-12 weeks, depending on the position, visa requirements, and individual circumstances.' },
                                { q: 'What documents do I need to apply?', a: 'You will need a valid passport, educational certificates, work experience documents, and a recent CV. We guide you through the exact requirements.' },
                                { q: 'Is there a fee for workers?', a: 'We follow ethical recruitment practices and comply with all regulations regarding recruitment fees. Contact us for specific information.' },
                                { q: 'Which European countries do you work with?', a: 'We work with companies in Germany, Poland, Czech Republic, Netherlands, Belgium, Austria, and several other European countries.' },
                            ].map((faq) => (
                                <details key={faq.q} className="group bg-gray-50 rounded-2xl border border-gray-100 overflow-hidden">
                                    <summary className="flex items-center justify-between p-5 cursor-pointer font-semibold text-navy hover:text-brand-blue transition-colors list-none">
                                        <span style={{ fontFamily: 'Outfit, sans-serif' }}>{faq.q}</span>
                                        <span className="text-brand-blue text-xl group-open:rotate-45 transition-transform">+</span>
                                    </summary>
                                    <div className="px-5 pb-5">
                                        <p className="text-gray-600 text-sm leading-relaxed">{faq.a}</p>
                                    </div>
                                </details>
                            ))}
                        </div>
                    </div>
                </div>
            </section>

            {/* CTA */}
            <section className="py-16 bg-gray-50">
                <div className="container mx-auto px-4 lg:px-8 text-center">
                    <h2 className="text-3xl font-bold text-navy mb-4" style={{ fontFamily: 'Outfit, sans-serif' }}>
                        Ready to Get Started?
                    </h2>
                    <p className="text-gray-600 mb-8 max-w-xl mx-auto">
                        Apply now and take the first step towards your European career.
                    </p>
                    <div className="flex flex-wrap justify-center gap-4">
                        <Link
                            href="/apply"
                            id="services-apply-btn"
                            className="inline-flex items-center gap-2 bg-navy text-white font-semibold px-8 py-4 rounded-xl hover:bg-brand-blue transition-all shadow-md hover:shadow-lg"
                        >
                            Apply Now <ArrowRight className="w-5 h-5" />
                        </Link>
                        <Link
                            href="/contact"
                            className="inline-flex items-center gap-2 border-2 border-navy text-navy font-semibold px-8 py-4 rounded-xl hover:bg-navy hover:text-white transition-all"
                        >
                            Contact Us
                        </Link>
                    </div>
                </div>
            </section>
        </FrontendLayout>
    );
}

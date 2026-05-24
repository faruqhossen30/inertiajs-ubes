import { Link } from '@inertiajs/react';
import { Search, FileText, Plane, Users, Globe, ArrowRight } from 'lucide-react';

const services = [
    {
        icon: Search,
        title: 'Recruitment & Candidate Selection',
        description: 'We identify and recruit suitable candidates based on client needs. Through structured screening and evaluation, we ensure candidates meet required qualifications, skills, and motivation.',
        color: 'from-blue-500 to-brand-blue',
        bg: 'bg-blue-50',
    },
    {
        icon: Plane,
        title: 'Visa & Immigration Assistance',
        description: 'We support both employers and workers throughout the visa and immigration process, ensuring smooth and timely preparation for employment in Europe.',
        color: 'from-navy to-brand-blue',
        bg: 'bg-slate-50',
    },
    {
        icon: FileText,
        title: 'Documentation & Admin Support',
        description: 'Our team assists with all necessary documentation and coordinates administrative procedures efficiently and accurately for a seamless hiring process.',
        color: 'from-eu-green to-teal-500',
        bg: 'bg-green-50',
    },
    {
        icon: Users,
        title: 'Integration & Ongoing Support',
        description: 'Successful recruitment goes beyond arrival. We assist workers with integration, orientation, and communication support to promote long-term employment success.',
        color: 'from-gold to-amber-500',
        bg: 'bg-amber-50',
    },
    {
        icon: Globe,
        title: 'Global Opportunities',
        description: 'Access to worldwide employment opportunities. We connect talented individuals from Bangladesh with leading companies across multiple European countries.',
        color: 'from-purple-500 to-indigo-500',
        bg: 'bg-purple-50',
    },
];

export default function ServicesSection() {
    return (
        <section id="services" className="section-padding bg-gray-50">
            <div className="container mx-auto px-4 lg:px-8">
                {/* Header */}
                <div className="text-center max-w-2xl mx-auto mb-14">
                    <div className="inline-flex items-center gap-2 bg-brand-blue/10 text-brand-blue rounded-full px-4 py-1.5 text-sm font-semibold mb-4">
                        What We Offer
                    </div>
                    <h2 className="section-title text-navy">Our Services</h2>
                    <p className="text-gray-600 mt-4 text-lg leading-relaxed">
                        End-to-end recruitment and relocation solutions tailored to connect the right talent with the right opportunity.
                    </p>
                </div>

                {/* Services Grid */}
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-10">
                    {services.map((service, index) => (
                        <div
                            key={service.title}
                            className={`${service.bg} rounded-2xl p-6 border border-transparent hover:border-brand-blue/20 transition-all duration-300 hover:-translate-y-1 hover:shadow-lg group`}
                            style={{ animationDelay: `${index * 0.1}s` }}
                        >
                            {/* Icon */}
                            <div className={`w-12 h-12 rounded-xl bg-gradient-to-br ${service.color} flex items-center justify-center mb-5 shadow-md group-hover:scale-110 transition-transform`}>
                                <service.icon className="w-6 h-6 text-white" />
                            </div>

                            {/* Content */}
                            <h3 className="font-bold text-navy mb-3 text-lg" style={{ fontFamily: 'Outfit, sans-serif' }}>
                                {service.title}
                            </h3>
                            <p className="text-gray-600 text-sm leading-relaxed">
                                {service.description}
                            </p>
                        </div>
                    ))}
                </div>

                {/* CTA */}
                <div className="text-center">
                    <Link
                        href="/our-services"
                        id="services-learn-more-btn"
                        className="inline-flex items-center gap-2 bg-navy text-white font-semibold px-8 py-3.5 rounded-xl hover:bg-brand-blue transition-all shadow-md hover:shadow-lg"
                    >
                        Explore All Services
                        <ArrowRight className="w-5 h-5" />
                    </Link>
                </div>
            </div>
        </section>
    );
}

import { Link } from '@inertiajs/react';
import { Phone, Mail, MessageCircle, User, ArrowRight } from 'lucide-react';

export default function ContactSection() {
    return (
        <section id="contact" className="section-padding bg-white">
            <div className="container mx-auto px-4 lg:px-8">
                {/* Header */}
                <div className="text-center max-w-2xl mx-auto mb-14">
                    <div className="inline-flex items-center gap-2 bg-brand-blue/10 text-brand-blue rounded-full px-4 py-1.5 text-sm font-semibold mb-4">
                        Get In Touch
                    </div>
                    <h2 className="section-title text-navy">Contact Us</h2>
                    <p className="text-gray-600 mt-4 text-lg leading-relaxed">
                        Ready to start your journey? Reach out to us and we'll get back to you as soon as possible.
                    </p>
                </div>

                <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-5 mb-10">
                    {/* Phone */}
                    <a
                        href="tel:+4915217161577"
                        className="flex flex-col items-center text-center p-6 rounded-2xl border border-gray-100 hover:border-brand-blue/30 hover:shadow-lg transition-all duration-300 hover:-translate-y-1 group"
                    >
                        <div className="w-14 h-14 rounded-2xl bg-navy flex items-center justify-center mb-4 group-hover:bg-brand-blue transition-colors shadow-md">
                            <Phone className="w-6 h-6 text-white" />
                        </div>
                        <h4 className="font-semibold text-navy mb-1 text-sm" style={{ fontFamily: 'Outfit, sans-serif' }}>Phone</h4>
                        <p className="text-gray-600 text-sm">+49 1521 7161577</p>
                    </a>

                    {/* WhatsApp */}
                    <a
                        href="https://wa.me/4915217161577"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex flex-col items-center text-center p-6 rounded-2xl border border-gray-100 hover:border-eu-green/30 hover:shadow-lg transition-all duration-300 hover:-translate-y-1 group"
                    >
                        <div className="w-14 h-14 rounded-2xl bg-eu-green flex items-center justify-center mb-4 group-hover:bg-eu-green-dark transition-colors shadow-md">
                            <MessageCircle className="w-6 h-6 text-white" />
                        </div>
                        <h4 className="font-semibold text-navy mb-1 text-sm" style={{ fontFamily: 'Outfit, sans-serif' }}>WhatsApp</h4>
                        <p className="text-gray-600 text-sm">+49 1521 7161577</p>
                    </a>

                    {/* Email */}
                    <a
                        href="mailto:EuroBanglaGlobal@gmail.com"
                        className="flex flex-col items-center text-center p-6 rounded-2xl border border-gray-100 hover:border-gold/30 hover:shadow-lg transition-all duration-300 hover:-translate-y-1 group"
                    >
                        <div className="w-14 h-14 rounded-2xl bg-gold flex items-center justify-center mb-4 group-hover:bg-gold-dark transition-colors shadow-md">
                            <Mail className="w-6 h-6 text-white" />
                        </div>
                        <h4 className="font-semibold text-navy mb-1 text-sm" style={{ fontFamily: 'Outfit, sans-serif' }}>Email</h4>
                        <p className="text-gray-600 text-sm break-all">EuroBanglaGlobal@gmail.com</p>
                    </a>

                    {/* Contact Person */}
                    <div className="flex flex-col items-center text-center p-6 rounded-2xl border border-gray-100 bg-gray-50">
                        <div className="w-14 h-14 rounded-2xl bg-brand-blue/10 flex items-center justify-center mb-4 shadow-md">
                            <User className="w-6 h-6 text-brand-blue" />
                        </div>
                        <h4 className="font-semibold text-navy mb-1 text-sm" style={{ fontFamily: 'Outfit, sans-serif' }}>Contact Person</h4>
                        <p className="text-gray-600 text-sm font-medium">Badsha Khan</p>
                        <p className="text-gray-400 text-xs mt-1">Representative</p>
                    </div>
                </div>

                {/* CTA to full contact page */}
                <div className="text-center">
                    <Link
                        href="/contact"
                        id="contact-full-page-btn"
                        className="inline-flex items-center gap-2 bg-navy text-white font-semibold px-8 py-3.5 rounded-xl hover:bg-brand-blue transition-all shadow-md hover:shadow-lg"
                    >
                        Send Us a Message
                        <ArrowRight className="w-5 h-5" />
                    </Link>
                </div>
            </div>
        </section>
    );
}

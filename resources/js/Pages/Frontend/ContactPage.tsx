import { Head, useForm } from '@inertiajs/react';
import FrontendLayout from '@/Layouts/FrontendLayout';
import { Phone, Mail, MessageCircle, User, MapPin, Send, CheckCircle } from 'lucide-react';

export default function ContactPage() {
    const { data, setData, post, processing, errors, wasSuccessful, reset } = useForm({
        name: '',
        email: '',
        phone: '',
        subject: '',
        message: '',
    });

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        post('/contact', {
            onSuccess: () => reset(),
        });
    };

    return (
        <FrontendLayout>
            <Head>
                <title>Contact Us — EuroBangla Employment Services</title>
                <meta name="description" content="Get in touch with EuroBangla Employment Services. Contact us by phone, WhatsApp, or email. We're here to help you start your European career journey." />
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
                        Get In Touch
                    </div>
                    <h1 className="text-4xl lg:text-5xl font-bold text-white mb-4" style={{ fontFamily: 'Outfit, sans-serif' }}>
                        Contact <span className="text-gold">Us</span>
                    </h1>
                    <p className="text-white/70 text-lg max-w-2xl mx-auto">
                        Have a question or ready to start? We'd love to hear from you.
                    </p>
                </div>
                <div className="absolute bottom-0 left-0 right-0">
                    <svg viewBox="0 0 1440 60" fill="none" className="w-full">
                        <path d="M0,30 C360,60 1080,0 1440,30 L1440,60 L0,60 Z" fill="white" />
                    </svg>
                </div>
            </section>

            {/* Contact Section */}
            <section className="section-padding bg-white">
                <div className="container mx-auto px-4 lg:px-8">
                    <div className="grid lg:grid-cols-2 gap-12">
                        {/* Left: Contact Info */}
                        <div>
                            <h2 className="text-2xl font-bold text-navy mb-6" style={{ fontFamily: 'Outfit, sans-serif' }}>
                                Get In Touch
                            </h2>
                            <p className="text-gray-600 leading-relaxed mb-8">
                                Whether you're an employer looking for talent or a worker seeking opportunities in Europe,
                                our team is ready to help. Reach out through any of the channels below.
                            </p>

                            {/* Contact Cards */}
                            <div className="space-y-4 mb-8">
                                <a
                                    href="tel:+4915217161577"
                                    className="flex items-center gap-4 p-5 rounded-2xl border border-gray-100 hover:border-brand-blue/30 hover:shadow-md transition-all group"
                                >
                                    <div className="w-12 h-12 rounded-xl bg-navy flex items-center justify-center shrink-0 group-hover:bg-brand-blue transition-colors shadow-md">
                                        <Phone className="w-5 h-5 text-white" />
                                    </div>
                                    <div>
                                        <p className="text-xs text-gray-400 mb-0.5 font-medium">Phone</p>
                                        <p className="font-semibold text-navy text-sm">+49 1521 7161577</p>
                                    </div>
                                </a>

                                <a
                                    href="https://wa.me/4915217161577"
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="flex items-center gap-4 p-5 rounded-2xl border border-gray-100 hover:border-eu-green/30 hover:shadow-md transition-all group"
                                >
                                    <div className="w-12 h-12 rounded-xl bg-eu-green flex items-center justify-center shrink-0 group-hover:bg-eu-green-dark transition-colors shadow-md">
                                        <MessageCircle className="w-5 h-5 text-white" />
                                    </div>
                                    <div>
                                        <p className="text-xs text-gray-400 mb-0.5 font-medium">WhatsApp</p>
                                        <p className="font-semibold text-navy text-sm">+49 1521 7161577</p>
                                    </div>
                                </a>

                                <a
                                    href="mailto:EuroBanglaGlobal@gmail.com"
                                    className="flex items-center gap-4 p-5 rounded-2xl border border-gray-100 hover:border-gold/30 hover:shadow-md transition-all group"
                                >
                                    <div className="w-12 h-12 rounded-xl bg-gold flex items-center justify-center shrink-0 group-hover:bg-gold-dark transition-colors shadow-md">
                                        <Mail className="w-5 h-5 text-white" />
                                    </div>
                                    <div>
                                        <p className="text-xs text-gray-400 mb-0.5 font-medium">Email</p>
                                        <p className="font-semibold text-navy text-sm break-all">EuroBanglaGlobal@gmail.com</p>
                                    </div>
                                </a>

                                <div className="flex items-center gap-4 p-5 rounded-2xl border border-gray-100 bg-gray-50">
                                    <div className="w-12 h-12 rounded-xl bg-brand-blue/10 flex items-center justify-center shrink-0">
                                        <User className="w-5 h-5 text-brand-blue" />
                                    </div>
                                    <div>
                                        <p className="text-xs text-gray-400 mb-0.5 font-medium">Contact Person</p>
                                        <p className="font-semibold text-navy text-sm">Badsha Khan</p>
                                        <p className="text-gray-400 text-xs">Representative</p>
                                    </div>
                                </div>
                            </div>

                            {/* Business Hours */}
                            <div className="bg-gray-50 rounded-2xl p-5 border border-gray-100">
                                <h4 className="font-bold text-navy mb-3 text-sm" style={{ fontFamily: 'Outfit, sans-serif' }}>
                                    Business Hours
                                </h4>
                                <div className="space-y-2 text-sm">
                                    <div className="flex justify-between">
                                        <span className="text-gray-500">Monday – Friday</span>
                                        <span className="font-medium text-navy">9:00 AM – 6:00 PM (CET)</span>
                                    </div>
                                    <div className="flex justify-between">
                                        <span className="text-gray-500">Saturday</span>
                                        <span className="font-medium text-navy">10:00 AM – 2:00 PM (CET)</span>
                                    </div>
                                    <div className="flex justify-between">
                                        <span className="text-gray-500">Sunday</span>
                                        <span className="font-medium text-gray-400">Closed</span>
                                    </div>
                                </div>
                            </div>
                        </div>

                        {/* Right: Contact Form */}
                        <div>
                            {wasSuccessful ? (
                                <div className="bg-eu-green/10 border border-eu-green/30 rounded-2xl p-10 text-center">
                                    <CheckCircle className="w-16 h-16 text-eu-green mx-auto mb-4" />
                                    <h3 className="text-2xl font-bold text-navy mb-2" style={{ fontFamily: 'Outfit, sans-serif' }}>
                                        Message Sent!
                                    </h3>
                                    <p className="text-gray-600">
                                        Thank you for reaching out. We will respond to your inquiry within 1-2 business days.
                                    </p>
                                </div>
                            ) : (
                                <form
                                    id="contact-form"
                                    onSubmit={handleSubmit}
                                    className="bg-gray-50 rounded-2xl p-8 border border-gray-100"
                                >
                                    <h3 className="text-xl font-bold text-navy mb-6" style={{ fontFamily: 'Outfit, sans-serif' }}>
                                        Send Us a Message
                                    </h3>

                                    <div className="grid md:grid-cols-2 gap-4 mb-4">
                                        <div>
                                            <label htmlFor="contact-name" className="block text-sm font-semibold text-gray-700 mb-1.5">
                                                Full Name <span className="text-red-500">*</span>
                                            </label>
                                            <input
                                                id="contact-name"
                                                type="text"
                                                value={data.name}
                                                onChange={e => setData('name', e.target.value)}
                                                placeholder="Your full name"
                                                className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:outline-none focus:border-brand-blue focus:ring-2 focus:ring-brand-blue/20 bg-white text-sm transition-all"
                                            />
                                            {errors.name && <p className="text-red-500 text-xs mt-1">{errors.name}</p>}
                                        </div>

                                        <div>
                                            <label htmlFor="contact-email" className="block text-sm font-semibold text-gray-700 mb-1.5">
                                                Email Address <span className="text-red-500">*</span>
                                            </label>
                                            <input
                                                id="contact-email"
                                                type="email"
                                                value={data.email}
                                                onChange={e => setData('email', e.target.value)}
                                                placeholder="your@email.com"
                                                className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:outline-none focus:border-brand-blue focus:ring-2 focus:ring-brand-blue/20 bg-white text-sm transition-all"
                                            />
                                            {errors.email && <p className="text-red-500 text-xs mt-1">{errors.email}</p>}
                                        </div>

                                        <div>
                                            <label htmlFor="contact-phone" className="block text-sm font-semibold text-gray-700 mb-1.5">
                                                Phone Number
                                            </label>
                                            <input
                                                id="contact-phone"
                                                type="tel"
                                                value={data.phone}
                                                onChange={e => setData('phone', e.target.value)}
                                                placeholder="+880 ..."
                                                className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:outline-none focus:border-brand-blue focus:ring-2 focus:ring-brand-blue/20 bg-white text-sm transition-all"
                                            />
                                        </div>

                                        <div>
                                            <label htmlFor="contact-subject" className="block text-sm font-semibold text-gray-700 mb-1.5">
                                                Subject <span className="text-red-500">*</span>
                                            </label>
                                            <input
                                                id="contact-subject"
                                                type="text"
                                                value={data.subject}
                                                onChange={e => setData('subject', e.target.value)}
                                                placeholder="e.g. Job Inquiry, Partnership"
                                                className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:outline-none focus:border-brand-blue focus:ring-2 focus:ring-brand-blue/20 bg-white text-sm transition-all"
                                            />
                                            {errors.subject && <p className="text-red-500 text-xs mt-1">{errors.subject}</p>}
                                        </div>
                                    </div>

                                    <div className="mb-6">
                                        <label htmlFor="contact-message" className="block text-sm font-semibold text-gray-700 mb-1.5">
                                            Message <span className="text-red-500">*</span>
                                        </label>
                                        <textarea
                                            id="contact-message"
                                            rows={5}
                                            value={data.message}
                                            onChange={e => setData('message', e.target.value)}
                                            placeholder="Tell us how we can help you..."
                                            className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:outline-none focus:border-brand-blue focus:ring-2 focus:ring-brand-blue/20 bg-white text-sm transition-all resize-none"
                                        />
                                        {errors.message && <p className="text-red-500 text-xs mt-1">{errors.message}</p>}
                                    </div>

                                    <button
                                        id="contact-submit-btn"
                                        type="submit"
                                        disabled={processing}
                                        className="w-full bg-navy text-white font-bold py-4 rounded-xl hover:bg-brand-blue transition-all shadow-md hover:shadow-lg disabled:opacity-60 flex items-center justify-center gap-2"
                                    >
                                        <Send className="w-4 h-4" />
                                        {processing ? 'Sending...' : 'Send Message'}
                                    </button>
                                </form>
                            )}
                        </div>
                    </div>
                </div>
            </section>
        </FrontendLayout>
    );
}

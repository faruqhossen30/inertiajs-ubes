import { Head, useForm } from '@inertiajs/react';
import FrontendLayout from '@/Layouts/FrontendLayout';
import { Briefcase, Upload, CheckCircle, AlertCircle } from 'lucide-react';

const positions = [
    'Manufacturing & Industrial',
    'Logistics & Warehousing',
    'Construction',
    'Hospitality & Catering',
    'Healthcare & Nursing',
    'Agriculture',
    'Technical & Skilled Trades',
    'Other',
];

const experiences = [
    'Less than 1 year',
    '1 - 3 years',
    '3 - 5 years',
    '5 - 10 years',
    'More than 10 years',
];

export default function ApplyPage() {
    const { data, setData, post, processing, errors, wasSuccessful, reset } = useForm({
        name: '',
        email: '',
        phone: '',
        position: '',
        experience: '',
        country: '',
        message: '',
        cv: null as File | null,
    });

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        post('/apply', {
            forceFormData: true,
            onSuccess: () => reset(),
        });
    };

    return (
        <FrontendLayout>
            <Head>
                <title>Apply Now — EuroBangla Employment Services</title>
                <meta name="description" content="Apply for jobs in Europe through EuroBangla Employment Services. Submit your application and CV today." />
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
                        <Briefcase className="w-4 h-4 text-gold" />
                        Start Your Journey
                    </div>
                    <h1 className="text-4xl lg:text-5xl font-bold text-white mb-4" style={{ fontFamily: 'Outfit, sans-serif' }}>
                        Apply <span className="text-gold">Now</span>
                    </h1>
                    <p className="text-white/70 text-lg max-w-2xl mx-auto">
                        Fill in the form below and we'll get back to you to discuss your opportunities in Europe.
                    </p>
                </div>
                <div className="absolute bottom-0 left-0 right-0">
                    <svg viewBox="0 0 1440 60" fill="none" className="w-full">
                        <path d="M0,30 C360,60 1080,0 1440,30 L1440,60 L0,60 Z" fill="white" />
                    </svg>
                </div>
            </section>

            {/* Form Section */}
            <section className="section-padding bg-white">
                <div className="container mx-auto px-4 lg:px-8">
                    <div className="grid lg:grid-cols-3 gap-10 items-start">
                        {/* Sidebar Info */}
                        <div className="space-y-5">
                            <div className="bg-navy rounded-2xl p-6 text-white">
                                <h3 className="font-bold text-lg mb-4" style={{ fontFamily: 'Outfit, sans-serif' }}>
                                    What Happens Next?
                                </h3>
                                <div className="space-y-4">
                                    {[
                                        { n: '1', t: 'We review your application within 2-3 business days' },
                                        { n: '2', t: 'Our team contacts you for an initial interview' },
                                        { n: '3', t: 'We match you with suitable European employers' },
                                        { n: '4', t: 'We support you through the visa & relocation process' },
                                    ].map((item) => (
                                        <div key={item.n} className="flex gap-3">
                                            <div className="w-7 h-7 rounded-full bg-gold flex items-center justify-center text-navy font-bold text-xs shrink-0">
                                                {item.n}
                                            </div>
                                            <p className="text-white/80 text-sm">{item.t}</p>
                                        </div>
                                    ))}
                                </div>
                            </div>

                            <div className="bg-gray-50 rounded-2xl p-6 border border-gray-100">
                                <h4 className="font-bold text-navy mb-3" style={{ fontFamily: 'Outfit, sans-serif' }}>
                                    Need Help?
                                </h4>
                                <p className="text-gray-600 text-sm mb-3">
                                    Contact us directly if you have questions about the application process.
                                </p>
                                <a href="https://wa.me/4915217161577" target="_blank" rel="noopener noreferrer"
                                    className="inline-flex items-center gap-2 text-eu-green text-sm font-semibold hover:underline">
                                    WhatsApp: +49 1521 7161577
                                </a>
                            </div>
                        </div>

                        {/* Application Form */}
                        <div className="lg:col-span-2">
                            {wasSuccessful ? (
                                <div className="bg-eu-green/10 border border-eu-green/30 rounded-2xl p-10 text-center">
                                    <CheckCircle className="w-16 h-16 text-eu-green mx-auto mb-4" />
                                    <h3 className="text-2xl font-bold text-navy mb-2" style={{ fontFamily: 'Outfit, sans-serif' }}>
                                        Application Submitted!
                                    </h3>
                                    <p className="text-gray-600">
                                        Thank you for applying. We will review your application and contact you within 2-3 business days.
                                    </p>
                                </div>
                            ) : (
                                <form
                                    id="job-application-form"
                                    onSubmit={handleSubmit}
                                    className="bg-gray-50 rounded-2xl p-8 border border-gray-100"
                                >
                                    <h2 className="text-2xl font-bold text-navy mb-6" style={{ fontFamily: 'Outfit, sans-serif' }}>
                                        Job Application Form
                                    </h2>

                                    <div className="grid md:grid-cols-2 gap-5 mb-5">
                                        {/* Full Name */}
                                        <div>
                                            <label htmlFor="apply-name" className="block text-sm font-semibold text-gray-700 mb-1.5">
                                                Full Name <span className="text-red-500">*</span>
                                            </label>
                                            <input
                                                id="apply-name"
                                                type="text"
                                                value={data.name}
                                                onChange={e => setData('name', e.target.value)}
                                                placeholder="Your full name"
                                                className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:outline-none focus:border-brand-blue focus:ring-2 focus:ring-brand-blue/20 bg-white text-sm transition-all"
                                            />
                                            {errors.name && <p className="text-red-500 text-xs mt-1">{errors.name}</p>}
                                        </div>

                                        {/* Email */}
                                        <div>
                                            <label htmlFor="apply-email" className="block text-sm font-semibold text-gray-700 mb-1.5">
                                                Email Address <span className="text-red-500">*</span>
                                            </label>
                                            <input
                                                id="apply-email"
                                                type="email"
                                                value={data.email}
                                                onChange={e => setData('email', e.target.value)}
                                                placeholder="your@email.com"
                                                className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:outline-none focus:border-brand-blue focus:ring-2 focus:ring-brand-blue/20 bg-white text-sm transition-all"
                                            />
                                            {errors.email && <p className="text-red-500 text-xs mt-1">{errors.email}</p>}
                                        </div>

                                        {/* Phone */}
                                        <div>
                                            <label htmlFor="apply-phone" className="block text-sm font-semibold text-gray-700 mb-1.5">
                                                Phone Number <span className="text-red-500">*</span>
                                            </label>
                                            <input
                                                id="apply-phone"
                                                type="tel"
                                                value={data.phone}
                                                onChange={e => setData('phone', e.target.value)}
                                                placeholder="+880 ..."
                                                className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:outline-none focus:border-brand-blue focus:ring-2 focus:ring-brand-blue/20 bg-white text-sm transition-all"
                                            />
                                            {errors.phone && <p className="text-red-500 text-xs mt-1">{errors.phone}</p>}
                                        </div>

                                        {/* Country */}
                                        <div>
                                            <label htmlFor="apply-country" className="block text-sm font-semibold text-gray-700 mb-1.5">
                                                Current Country
                                            </label>
                                            <input
                                                id="apply-country"
                                                type="text"
                                                value={data.country}
                                                onChange={e => setData('country', e.target.value)}
                                                placeholder="e.g. Bangladesh"
                                                className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:outline-none focus:border-brand-blue focus:ring-2 focus:ring-brand-blue/20 bg-white text-sm transition-all"
                                            />
                                        </div>

                                        {/* Position */}
                                        <div>
                                            <label htmlFor="apply-position" className="block text-sm font-semibold text-gray-700 mb-1.5">
                                                Position of Interest <span className="text-red-500">*</span>
                                            </label>
                                            <select
                                                id="apply-position"
                                                value={data.position}
                                                onChange={e => setData('position', e.target.value)}
                                                className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:outline-none focus:border-brand-blue focus:ring-2 focus:ring-brand-blue/20 bg-white text-sm transition-all"
                                            >
                                                <option value="">Select a sector...</option>
                                                {positions.map(p => <option key={p} value={p}>{p}</option>)}
                                            </select>
                                            {errors.position && <p className="text-red-500 text-xs mt-1">{errors.position}</p>}
                                        </div>

                                        {/* Experience */}
                                        <div>
                                            <label htmlFor="apply-experience" className="block text-sm font-semibold text-gray-700 mb-1.5">
                                                Years of Experience
                                            </label>
                                            <select
                                                id="apply-experience"
                                                value={data.experience}
                                                onChange={e => setData('experience', e.target.value)}
                                                className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:outline-none focus:border-brand-blue focus:ring-2 focus:ring-brand-blue/20 bg-white text-sm transition-all"
                                            >
                                                <option value="">Select experience...</option>
                                                {experiences.map(e => <option key={e} value={e}>{e}</option>)}
                                            </select>
                                        </div>
                                    </div>

                                    {/* CV Upload */}
                                    <div className="mb-5">
                                        <label htmlFor="apply-cv" className="block text-sm font-semibold text-gray-700 mb-1.5">
                                            Upload CV / Resume
                                        </label>
                                        <label
                                            htmlFor="apply-cv"
                                            className="flex flex-col items-center justify-center w-full h-32 border-2 border-dashed border-gray-300 rounded-xl cursor-pointer hover:border-brand-blue hover:bg-blue-50/30 transition-all"
                                        >
                                            <Upload className="w-8 h-8 text-gray-400 mb-2" />
                                            <span className="text-gray-500 text-sm">
                                                {data.cv ? (data.cv as File).name : 'Click to upload CV (PDF, DOC, DOCX)'}
                                            </span>
                                            <input
                                                id="apply-cv"
                                                type="file"
                                                accept=".pdf,.doc,.docx"
                                                onChange={e => setData('cv', e.target.files?.[0] ?? null)}
                                                className="hidden"
                                            />
                                        </label>
                                        {errors.cv && <p className="text-red-500 text-xs mt-1">{errors.cv}</p>}
                                    </div>

                                    {/* Message */}
                                    <div className="mb-7">
                                        <label htmlFor="apply-message" className="block text-sm font-semibold text-gray-700 mb-1.5">
                                            Additional Message
                                        </label>
                                        <textarea
                                            id="apply-message"
                                            rows={4}
                                            value={data.message}
                                            onChange={e => setData('message', e.target.value)}
                                            placeholder="Tell us about yourself, your skills, and why you want to work in Europe..."
                                            className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:outline-none focus:border-brand-blue focus:ring-2 focus:ring-brand-blue/20 bg-white text-sm transition-all resize-none"
                                        />
                                    </div>

                                    <button
                                        id="apply-submit-btn"
                                        type="submit"
                                        disabled={processing}
                                        className="w-full bg-navy text-white font-bold py-4 rounded-xl hover:bg-brand-blue transition-all shadow-md hover:shadow-lg disabled:opacity-60 disabled:cursor-not-allowed"
                                    >
                                        {processing ? 'Submitting...' : 'Submit Application'}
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

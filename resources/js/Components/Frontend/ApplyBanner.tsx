import { Link } from '@inertiajs/react';
import { ArrowRight, Briefcase } from 'lucide-react';

export default function ApplyBanner() {
    return (
        <section className="py-16 relative overflow-hidden">
            <div
                className="container mx-auto px-4 lg:px-8"
            >
                <div
                    className="relative rounded-3xl p-10 lg:p-14 overflow-hidden"
                    style={{ background: 'linear-gradient(135deg, #0D2B5E 0%, #1B4F9B 100%)' }}
                >
                    {/* Decorations */}
                    <div className="absolute top-0 right-0 w-64 h-64 rounded-full opacity-10"
                        style={{ background: 'radial-gradient(circle, #F5A623, transparent)', transform: 'translate(30%, -30%)' }}
                    />
                    <div className="absolute bottom-0 left-0 w-48 h-48 rounded-full opacity-10"
                        style={{ background: 'radial-gradient(circle, #2D9E47, transparent)', transform: 'translate(-30%, 30%)' }}
                    />

                    <div className="relative z-10 flex flex-col lg:flex-row items-center justify-between gap-8">
                        <div className="text-center lg:text-left">
                            <div className="inline-flex items-center gap-2 bg-gold/20 text-gold rounded-full px-4 py-1.5 text-sm font-semibold mb-4">
                                <Briefcase className="w-4 h-4" />
                                Start Your European Career
                            </div>
                            <h2 className="text-3xl lg:text-4xl font-bold text-white mb-3" style={{ fontFamily: 'Outfit, sans-serif' }}>
                                Ready to Work in Europe?
                            </h2>
                            <p className="text-white/70 text-lg max-w-xl">
                                Submit your application today and let us connect you with the right opportunity in Europe.
                                Your dream, our responsibility.
                            </p>
                        </div>
                        <div className="flex flex-col sm:flex-row gap-4 shrink-0">
                            <Link
                                href="/apply"
                                id="apply-banner-btn"
                                className="inline-flex items-center justify-center gap-2 bg-gold text-navy font-bold px-8 py-4 rounded-xl hover:bg-gold-light transition-all shadow-lg hover:shadow-xl hover:-translate-y-0.5 text-base whitespace-nowrap"
                            >
                                Apply Now
                                <ArrowRight className="w-5 h-5" />
                            </Link>
                            <Link
                                href="/contact"
                                className="inline-flex items-center justify-center gap-2 border-2 border-white/50 text-white font-semibold px-8 py-4 rounded-xl hover:bg-white hover:text-navy transition-all text-base whitespace-nowrap"
                            >
                                Contact Us
                            </Link>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
}

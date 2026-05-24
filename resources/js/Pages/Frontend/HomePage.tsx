import { Head } from '@inertiajs/react';
import { PageProps } from '@/types';
import FrontendLayout from '@/Layouts/FrontendLayout';
import HeroSection from '@/Components/Frontend/HeroSection';
import StatsBar from '@/Components/Frontend/StatsBar';
import AboutSection from '@/Components/Frontend/AboutSection';
import ServicesSection from '@/Components/Frontend/ServicesSection';
import IndustriesSection from '@/Components/Frontend/IndustriesSection';
import WhyChooseUs from '@/Components/Frontend/WhyChooseUs';
import MissionSection from '@/Components/Frontend/MissionSection';
import ApplyBanner from '@/Components/Frontend/ApplyBanner';
import ContactSection from '@/Components/Frontend/ContactSection';

export default function HomePage({ auth }: PageProps) {
    return (
        <FrontendLayout>
            <Head>
                <title>EuroBangla Employment Services — Connecting Bangladesh Talent with Europe</title>
                <meta name="description" content="EuroBangla Employment Services is a specialized international recruitment agency connecting qualified workers from Bangladesh with companies across Europe. Professional, transparent, and legally compliant hiring." />
                <meta name="keywords" content="employment agency, Bangladesh, Europe, recruitment, manpower, visa assistance, job abroad" />
                <meta property="og:title" content="EuroBangla Employment Services" />
                <meta property="og:description" content="Your trusted partner for recruitment and workforce solutions. Connecting Bangladesh talent with Europe." />
            </Head>

            <HeroSection />
            <StatsBar />
            <AboutSection />
            <ServicesSection />
            <IndustriesSection />
            <WhyChooseUs />
            <MissionSection />
            <ApplyBanner />
            <ContactSection />
        </FrontendLayout>
    );
}

import { useEffect, useRef, useState } from 'react';
import { Users, Award, Globe, ThumbsUp } from 'lucide-react';

const stats = [
    { icon: Users, value: 50, suffix: '+', label: 'Professional Team', color: 'text-gold' },
    { icon: Award, value: 5, suffix: '+', label: 'Years of Experience', color: 'text-eu-green' },
    { icon: Globe, value: 10, suffix: '+', label: 'Countries in Europe', color: 'text-gold' },
    { icon: ThumbsUp, value: 100, suffix: '%', label: 'Client Satisfaction', color: 'text-eu-green' },
];

function AnimatedCounter({ target, suffix }: { target: number; suffix: string }) {
    const [count, setCount] = useState(0);
    const ref = useRef<HTMLSpanElement>(null);
    const started = useRef(false);

    useEffect(() => {
        const observer = new IntersectionObserver(
            ([entry]) => {
                if (entry.isIntersecting && !started.current) {
                    started.current = true;
                    let start = 0;
                    const duration = 1500;
                    const step = target / (duration / 16);
                    const timer = setInterval(() => {
                        start += step;
                        if (start >= target) {
                            setCount(target);
                            clearInterval(timer);
                        } else {
                            setCount(Math.floor(start));
                        }
                    }, 16);
                }
            },
            { threshold: 0.5 }
        );
        if (ref.current) observer.observe(ref.current);
        return () => observer.disconnect();
    }, [target]);

    return (
        <span ref={ref}>
            {count}{suffix}
        </span>
    );
}

export default function StatsBar() {
    return (
        <section className="bg-white py-10 relative z-10">
            <div className="container mx-auto px-4 lg:px-8">
                <div className="grid grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-8">
                    {stats.map((stat) => (
                        <div
                            key={stat.label}
                            className="flex flex-col items-center text-center p-6 rounded-2xl bg-gray-50 border border-gray-100 hover:border-brand-blue/20 hover:bg-blue-50/30 transition-all duration-300 group"
                        >
                            <div className="w-14 h-14 rounded-xl bg-navy/5 group-hover:bg-navy/10 flex items-center justify-center mb-4 transition-colors">
                                <stat.icon className="w-7 h-7 text-navy" />
                            </div>
                            <div className={`text-3xl lg:text-4xl font-bold mb-1 ${stat.color}`}
                                style={{ fontFamily: 'Outfit, sans-serif' }}>
                                <AnimatedCounter target={stat.value} suffix={stat.suffix} />
                            </div>
                            <p className="text-gray-600 text-sm font-medium">{stat.label}</p>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
}

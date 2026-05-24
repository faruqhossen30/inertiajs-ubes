import { Factory, Truck, HardHat, UtensilsCrossed, HeartPulse, Leaf, Wrench } from 'lucide-react';

const industries = [
    {
        icon: Factory,
        title: 'Manufacturing & Industrial',
        description: 'Factory workers, machine operators, production line staff',
        color: 'text-blue-600',
        bg: 'bg-blue-50',
    },
    {
        icon: Truck,
        title: 'Logistics & Warehousing',
        description: 'Drivers, warehouse staff, logistics coordinators',
        color: 'text-orange-600',
        bg: 'bg-orange-50',
    },
    {
        icon: HardHat,
        title: 'Construction',
        description: 'Civil workers, electricians, plumbers, engineers',
        color: 'text-yellow-600',
        bg: 'bg-yellow-50',
    },
    {
        icon: UtensilsCrossed,
        title: 'Hospitality & Catering',
        description: 'Hotel staff, chefs, waiters, catering personnel',
        color: 'text-pink-600',
        bg: 'bg-pink-50',
    },
    {
        icon: HeartPulse,
        title: 'Healthcare & Nursing',
        description: 'Nurses, care assistants, medical support staff',
        color: 'text-red-600',
        bg: 'bg-red-50',
    },
    {
        icon: Leaf,
        title: 'Agriculture',
        description: 'Farm workers, harvesters, agro-technicians',
        color: 'text-green-600',
        bg: 'bg-green-50',
    },
    {
        icon: Wrench,
        title: 'Technical & Skilled Trades',
        description: 'Mechanics, technicians, skilled tradespeople',
        color: 'text-indigo-600',
        bg: 'bg-indigo-50',
    },
];

export default function IndustriesSection() {
    return (
        <section id="industries" className="section-padding bg-white">
            <div className="container mx-auto px-4 lg:px-8">
                {/* Header */}
                <div className="text-center max-w-2xl mx-auto mb-14">
                    <div className="inline-flex items-center gap-2 bg-eu-green/10 text-eu-green rounded-full px-4 py-1.5 text-sm font-semibold mb-4">
                        Sectors We Cover
                    </div>
                    <h2 className="section-title text-navy">Industries We Serve</h2>
                    <p className="text-gray-600 mt-4 text-lg leading-relaxed">
                        We source qualified talent across a wide range of industries to match European employer needs.
                    </p>
                </div>

                {/* Industries Grid */}
                <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-5">
                    {industries.map((industry, index) => (
                        <div
                            key={industry.title}
                            className="flex flex-col items-center text-center p-5 rounded-2xl border border-gray-100 hover:border-brand-blue/30 hover:shadow-md transition-all duration-300 hover:-translate-y-1 group cursor-default"
                        >
                            <div className={`w-14 h-14 ${industry.bg} rounded-2xl flex items-center justify-center mb-4 group-hover:scale-110 transition-transform`}>
                                <industry.icon className={`w-7 h-7 ${industry.color}`} />
                            </div>
                            <h3 className="font-semibold text-navy text-sm mb-2 leading-tight" style={{ fontFamily: 'Outfit, sans-serif' }}>
                                {industry.title}
                            </h3>
                            <p className="text-gray-500 text-xs leading-relaxed hidden md:block">
                                {industry.description}
                            </p>
                        </div>
                    ))}

                    {/* More Industries card */}
                    <div className="flex flex-col items-center text-center p-5 rounded-2xl border-2 border-dashed border-brand-blue/30 hover:border-brand-blue transition-all duration-300 group cursor-default bg-blue-50/30">
                        <div className="w-14 h-14 bg-navy/5 rounded-2xl flex items-center justify-center mb-4">
                            <span className="text-2xl font-bold text-navy">+</span>
                        </div>
                        <h3 className="font-semibold text-navy text-sm mb-2" style={{ fontFamily: 'Outfit, sans-serif' }}>
                            And More...
                        </h3>
                        <p className="text-gray-500 text-xs leading-relaxed hidden md:block">
                            Contact us to discuss your specific industry needs
                        </p>
                    </div>
                </div>
            </div>
        </section>
    );
}

import { Zap, Shield, Heart, Check } from "lucide-react";

export default function Pricing() {
    const topFeatures = [
        {
            icon: <Zap size={24} className="text-[#FFFFFF]" />,
            title: "Pay-per-Note Model",
            desc: "Purchase only the notes you need. No subscriptions, no recurring fees.",
        },
        {
            icon: <Shield size={24} className="text-[#FFFFFF]" />,
            title: "No Hidden Fees",
            desc: "Clear and transparent pricing. What you see is what you pay.",
        },
        {
            icon: <Heart size={24} className="text-[#FFFFFF]" />,
            title: "Best Value for Students",
            desc: "Affordable pricing designed specifically for self-study students.",
        },
    ];

    const whatsIncluded = [
        "Instant download after purchase",
        "Free updates to note content",
        "Money-back guarantee",
        "Lifetime access to purchased notes",
        "Secure payment processing",
        "24/7 customer support",
    ];

    return (
        <section className="w-full py-12 sm:py-16 md:py-20 lg:py-24 xl:py-24 bg-gradient-to-br from-[#F9FAFB] to-[#FFFFFF]">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">

                <h2 className="text-2xl sm:text-3xl md:text-3xl lg:text-4xl xl:text-4xl font-bold text-[#1F2937] mb-2 sm:mb-3">
                    Simple & Affordable
                </h2>

                <p className="text-[#4A5565] text-sm sm:text-base md:text-base lg:text-lg xl:text-lg max-w-2xl mx-auto mb-8 sm:mb-12 md:mb-14 lg:mb-16 xl:mb-16 px-4 sm:px-0">
                    Pay only for the notes you need. No subscriptions, no commitments.
                </p>

                <div className="grid grid-cols-1 sm:grid-cols-1 md:grid-cols-3 lg:grid-cols-3 xl:grid-cols-3 gap-4 sm:gap-6 md:gap-8 lg:gap-8 xl:gap-8 mb-8 sm:mb-12 md:mb-14 lg:mb-16 xl:mb-16">
                    {topFeatures.map((item, i) => (
                        <div
                            key={i}
                            className="bg-[#FFFFFF] border-[0.53px] border-[#E5E7EB] rounded-2xl p-4 sm:p-6 md:p-8 lg:p-8 xl:p-8 shadow-sm hover:shadow-md transition text-center md:text-left"
                        >
                            <div className="w-10 h-10 sm:w-12 sm:h-12 md:w-12 md:h-12 lg:w-12 lg:h-12 xl:w-12 xl:h-12 rounded-xl bg-gradient-to-br from-[#FF8904] to-[#FF6900] flex items-center justify-center mb-3 sm:mb-4 mx-auto md:mx-0">
                                {item.icon}
                            </div>

                            <h3 className="text-base sm:text-lg md:text-lg lg:text-lg xl:text-lg font-semibold text-[#101828] mb-2">
                                {item.title}
                            </h3>

                            <p className="text-[#4A5565] text-xs sm:text-sm md:text-sm lg:text-sm xl:text-sm leading-relaxed">
                                {item.desc}
                            </p>
                        </div>
                    ))}
                </div>

                <div className="flex justify-center">
                    <div
                        className="w-full md:w-4/5 lg:w-4/5 xl:w-4/5 bg-gradient-to-br from-[#5B00A6] to-[#7C3AED] p-6 sm:p-8 md:p-10 lg:p-10 xl:p-10 rounded-2xl sm:rounded-3xl shadow-xl  md:text-left text-[#FFFFFF]"
                    >
                        {/* Badge */}
                        <span className="inline-flex gap-2 items-center h-8 sm:h-9 w-fit bg-[#FF6900] text-[#FFFFFF] text-xs sm:text-sm md:text-sm lg:text-sm xl:text-sm font-semibold px-3 sm:px-4 sm:py-2 py-1.5 rounded-full mb-4 sm:mb-6">
                            <Zap size={14} className="sm:w-4 sm:h-4 text-[#FFFFFF]" />
                            <span className="p-2 sm:p-4 md:p-2">Best Value for Self-Study Students</span>
                            {/* <span className="">Best Value</span> */}
                        </span>

                        {/* Title */}
                        <h3 className="text-xl sm:text-2xl md:text-[28px] lg:text-[28px] xl:text-[28px] font-bold mb-3 sm:mb-4 text-[#FFFFFF]">What&apos;s Included</h3>

                        <p className="text-[#F3E8FF] text-sm sm:text-base md:text-base lg:text-base xl:text-base mb-6 sm:mb-8 max-w-xl mx-auto md:mx-0">
                            Every note purchase comes with these benefits at no extra cost.
                        </p>

                        {/* Checklist */}
                        <div className="grid grid-cols-1 sm:grid-cols-1 md:grid-cols-2 lg:grid-cols-2 xl:grid-cols-2 gap-x-6 sm:gap-x-8 md:gap-x-10 lg:gap-x-10 xl:gap-x-10 gap-y-3 sm:gap-y-4 mb-6 sm:mb-8">
                            {whatsIncluded.map((label, i) => (
                                <div key={i} className="flex items-center justify-center md:justify-start gap-3">
                                    <div className="w-5 h-5 sm:w-6 sm:h-6 rounded-full bg-[#05DF72] flex items-center justify-center flex-shrink-0">
                                        <Check size={14} className="sm:w-4 sm:h-4" strokeWidth={3} />
                                    </div>

                                    <span className="text-[#FFFFFF] text-xs sm:text-sm md:text-sm lg:text-sm xl:text-sm">{label}</span>
                                </div>
                            ))}
                        </div>

                        {/* CTA Button */}
                        <button
                            className="bg-[#FFFFFF] text-[#5B00A6] font-semibold px-4 sm:px-6 md:px-6 lg:px-6 xl:px-6 py-2.5 sm:py-3 md:py-3 lg:py-3 xl:py-3 rounded-full shadow-md hover:shadow-lg transition cursor-pointer text-sm sm:text-base md:text-base lg:text-base xl:text-base"
                        >
                            Start Browsing Notes
                        </button>
                    </div>
                </div>

            </div>
        </section>
    );
}

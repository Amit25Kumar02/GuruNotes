import { Download, ShieldCheck, Lock, Star } from "lucide-react";

export default function TrustStrip() {
    const stats = [
        {
            icon: <Download size={22} className="text-[#F54900]" />,
            label: "5L+ Downloads",
        },
        {
            icon: <ShieldCheck size={22} className="text-[#F54900]" />,
            label: "No Data Collected",
        },
        {
            icon: <Lock size={22} className="text-[#F54900]" />,
            label: "No Data Shared",
        },
        {
            icon: <Star size={22} className="text-[#F54900]" />,
            label: "Rated 3+ on Google Play",
        },
    ];

    return (
        <section className="w-full bg-[#F97316] py-10 border-[border-width: 0.53px 0px 0.53px 0px;

border-style: solid;

border-color: #E5E7EB;

] ">
            <div className="max-w-7xl mx-auto px-4 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">

                {stats.map((item, index) => (
                    <div
                        key={index}
                        className="
              bg-[#F9FAFB] rounded-2xl border-[0.53px] border-[#E5E7EB] px-6 py-4 flex items-center gap-4 
              shadow-[0_4px_12px_rgba(0,0,0,0.06)]
            "
                    >
                        {/* Icon Background */}
                        <div className="bg-[#FFEDD4] rounded-xl p-3 flex items-center justify-center">
                            {item.icon}
                        </div>

                        {/* Label */}
                        <p className="text-[#364153] font-medium">{item.label}</p>
                    </div>
                ))}

            </div>
        </section>
    );
}

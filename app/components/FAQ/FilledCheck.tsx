"use client";

import { useState } from "react";
import { Plus, Minus } from "lucide-react";

export default function FilledCheck() {
    const faqs = [
        {
            q: "How do I purchase notes?",
            a: "Simply download the Guru Notes app from Google Play, browse the notes by exam or subject, and click on the notes you want to purchase. Complete the secure payment process, and the notes will be instantly available for download to your device.",
        },
        {
            q: "Can I access notes offline?",
            a: "Yes. Once downloaded, you can access your notes anytime without an internet connection.",
        },
        {
            q: "Is my payment information secure?",
            a: "Absolutely. We use industry-standard security and do not store sensitive payment details.",
        },
        {
            q: "What exams do you cover?",
            a: "We cover a wide range of exams including SSC, Banking, Railway, Teaching, and more.",
        },
        {
            q: "How do I contact support?",
            a: "You can reach our support team through the in-app help section or via email.",
        },
        {
            q: "Do I need to pay a subscription?",
            a: "No. Guru Notes uses a simple pay-per-note model with no recurring fees.",
        },
    ];

    const [openIndex, setOpenIndex] = useState(0);

    return (
        <section className="w-full py-24 bg-white">
            <div className="max-w-4xl mx-auto px-4 text-center">

                <h2 className="text-3xl md:text-4xl font-bold text-[#1F2937] mb-3">
                    Frequently Asked Questions
                </h2>

                <p className="text-[#4A5565] max-w-xl mx-auto mb-12">
                    Everything you need to know about Guru Notes. Can&apos;t find what you&apos;re looking for? Contact our support team.
                </p>

                <div className="space-y-4">
                    {faqs.map((item, i) => {
                        const open = openIndex === i;

                        return (
                            <div
                                key={i}
                                className="bg-[#FFFFFF] border-[0.53px] border-[#E5E7EB] rounded-2xl p-5 shadow-sm transition"
                            >
                                <button
                                    className="flex w-full items-center justify-between text-left"
                                    onClick={() => setOpenIndex(open ? -1 : i)}
                                >
                                    <span className="font-semibold text-[#101828] text-lg md:text-base">
                                        {item.q}
                                    </span>

                                    <div className="text-[#4A5565] bg-[#F3F4F6] rounded-full  flex items-center justify-center w-8 h-8 cursor-pointer">
                                        {open ? (
                                            <Minus size={22} className="text-[#FFFFFF] bg-[#5B00A6] rounded-full  w-full h-full" />
                                        ) : (
                                            <Plus size={22} />
                                        )}
                                    </div>
                                </button>

                                {/* Answer */}
                                {open && (
                                    <div className="mt-4 text-[#4A5565] text-sm text-left py-4">
                                        <div
                                            className="h-[3px] w-20 rounded-full mb-4"
                                            style={{
                                                background:
                                                    "linear-gradient(to top, #F97316 , #5B00A6)",
                                            }}
                                        ></div>
                                        {item.a}
                                    </div>
                                )}

                            </div>
                        );
                    })}
                </div>

            </div>
        </section>
    );
}

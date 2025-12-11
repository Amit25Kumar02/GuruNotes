import { Download, Search, CreditCard } from "lucide-react";

export default function HowItWorks() {
  const steps = [
    {
      icon: <Download size={40} className="text-[#6B1CC8]" />,
      title: "Download the App",
      desc: "Install Guru Notes from Google Play in seconds. Quick, easy, and free to download.",
    },
    {
      icon: <Search size={40} className="text-[#6B1CC8]" />,
      title: "Choose Your Exam & Subject",
      desc: "Browse our curated collection of notes tailored to your specific exam and syllabus.",
    },
    {
      icon: <CreditCard size={40} className="text-[#6B1CC8]" />,
      title: "Purchase & Download Notes",
      desc: "Pay securely and download notes instantly. Study offline anytime, anywhere.",
    },
  ];

  return (
    <section className="w-full py-20 bg-[#F4EBFF]"> 
      <div className="max-w-7xl mx-auto px-4 text-center">

      
        <h2 className="text-3xl md:text-4xl font-bold text-[#1F2937] mb-3">
          How Guru Notes Works
        </h2>

        <p className="text-[#1F2937] max-w-2xl mx-auto mb-14">
          Get started in three simple steps and transform your exam preparation.
        </p>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {steps.map((step, i) => (
            <div
              key={i}
              className="
                bg-[#7D1AF2] p-10 rounded-3xl shadow-lg 
                flex flex-col items-center text-center gap-6
                hover:shadow-xl transition
              "
            >
              <div className="bg-[#FFFFFF] p-4 rounded-xl shadow flex items-center justify-center">
                {step.icon}
              </div>
              <h3 className="text-[#FFFFFF] text-xl font-semibold">{step.title}</h3>
              <p className="text-[#FFFFFF] text-sm leading-relaxed">
                {step.desc}
              </p>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}

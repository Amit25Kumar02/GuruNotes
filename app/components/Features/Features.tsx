import { Sparkles, Grid, Download, Wifi, ShieldCheck, BookOpen } from "lucide-react";

export default function Features() {
  const features = [
    {
      icon: <Sparkles size={28} />,
      title: "Expert-Curated Notes",
      desc: "High-quality notes designed by educators specifically for exam success and comprehensive understanding.",
    },
    {
      icon: <Grid size={28} />,
      title: "Exam-wise & Subject-wise",
      desc: "Quickly find notes organized by exam category and subjects. Filter, search, and discover exactly what you need.",
    },
    {
      icon: <Download size={28} />,
      title: "Instant Download",
      desc: "Purchase and download notes to your device in seconds. Access your library anytime, anywhere.",
    },
    {
      icon: <Wifi size={28} />,
      title: "Offline Access",
      desc: "Study anytime, even without internet. Downloaded notes are available offline for uninterrupted learning.",
    },
    {
      icon: <ShieldCheck size={28} />,
      title: "Secure & Private",
      desc: "Your privacy matters. We collect no personal data and share nothing with third parties. Study with confidence.",
    },
    {
      icon: <BookOpen size={28} />,
      title: "Comprehensive Coverage",
      desc: "From school exams to competitive tests. Find notes for SSC, Railway, Banking, Teaching exams, and more.",
    },
  ];

  return (
    <section className="w-full py-24 bg-gradient-to-br from-[#FFFFFF] to-[#F9FAFB]">
      <div className="max-w-7xl mx-auto px-4 text-center">

        
        <h2 className="text-3xl md:text-4xl font-bold text-[#1F2937] mb-3">
          Why Use Guru Notes?
        </h2>

        <p className="text-[#4A5565] max-w-2xl mx-auto mb-14">
          Everything you need to study smarter and faster, all in one place.
        </p>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8 ">
          {features.map((item, i) => (
            <div
              key={i}
              className="bg-[#FFFFFF] border-[0.53px] border-[#E5E7EB] rounded-2xl p-8 shadow-sm hover:shadow-md transition text-center md:text-left flex flex-col gap-4"
            >
             
              <div className="w-14 h-14 bg-gradient-to-br from-[#5B00A6] to-[#7C3AED] rounded-xl flex items-center justify-center text-[#FFFFFF] mx-auto md:mx-0">
                {item.icon}
              </div>

            
              <h3 className="text-lg font-semibold text-[#101828]">{item.title}</h3>

           
              <p className="text-[#4A5565] text-sm leading-relaxed">
                {item.desc}
              </p>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}

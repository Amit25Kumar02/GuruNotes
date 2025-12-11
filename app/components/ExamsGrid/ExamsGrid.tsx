import { Book, Globe, Briefcase, FileText, Users, GraduationCap, History, Landmark } from "lucide-react";

export default function ExamsGrid() {
  const subjects = [
    { icon: <Globe size={32} />, label: "Geography", color:"bg-gradient-to-br from-[#2B7FFF] to-[#155DFC]" },
    { icon: <Book size={32} />, label: "GK व शैक्षिक परिदृश्य", color: "bg-gradient-to-br from-[#AD46FF] to-[#9810FA]" },
    { icon: <Briefcase size={32} />, label: "REET", color: "bg-gradient-to-br from-[#00C950] to-[#00A63E]" },
    { icon: <FileText size={32} />, label: "पशु परिचर नोट्स", color: "bg-gradient-to-br from-[#FF6900] to-[#F54900]" },
    { icon: <Users size={32} />, label: "आंगनवाड़ी नोट्स", color: "bg-gradient-to-br from-[#F6339A] to-[#E60076]" },
    { icon: <GraduationCap size={32} />, label: "राजस्थान अध्ययन", color: "bg-gradient-to-br from-[#615FFF] to-[#4F39F6]" },
    { icon: <History size={32} />, label: "History (इतिहास)", color: "bg-gradient-to-br from-[#FB2C36] to-[#E7000B]" },
    { icon: <Landmark size={32} />, label: "Polity (राजव्यवस्था)", color: "bg-gradient-to-br from-[#00BBA7] to-[#009689]" },
  ];

  return (
    <section className="w-full py-20 bg-gradient-to-br from-[#F9FAFB] to-[#FFFFFF]">
      <div className="max-w-7xl mx-auto px-4 text-center">

        {/* Heading */}
        <h2 className="text-3xl md:text-4xl font-bold text-[#1F2937] mb-3">
          Notes for Popular Exams & Subjects
        </h2>

        {/* Subheading */}
        <p className="text-[#4A5565] max-w-[650px] mx-auto mb-10 px-4">
          Find notes tailored to your syllabus, covering a wide range of competitive and academic exams.
        </p>

        {/* Grid */}
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-6 mb-10">
          {subjects.map((item, i) => (
            <div
              key={i}
              className="
                bg-[#FFFFFF] border-[1.6px] border-[#E5E7EB] rounded-2xl shadow-sm hover:shadow-md 
                transition p-6 flex flex-col items-center gap-4 cursor-pointer
              "
            >
              {/* Icon bubble */}
              <div className={`${item.color} text-[#FFFFFF] p-4 rounded-xl`}>
                {item.icon}
              </div>

              {/* Label */}
              <p className="font-semibold text-[#101828]">{item.label}</p>
            </div>
          ))}
        </div>

     
        <a
          href="#"
          className="
            bg-[#6B1CC8] hover:bg-[#5A17A8] transition text-[#FFFFFF] 
            px-8 py-3 rounded-full font-semibold inline-block shadow-md
          "
        >
          Explore All Categories
        </a>
      </div>
    </section>
  );
}

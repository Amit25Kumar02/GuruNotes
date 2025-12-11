import Image from "next/image";
import { Quote, Star } from "lucide-react";
import user1 from "@/public/assets/testimonials/Ellipse 1.png";
import user2 from "@/public/assets/testimonials/Ellipse 2.png";
import user3 from "@/public/assets/testimonials/Ellipse 3.png";

export default function Testimonials() {
  const testimonials = [
    {
      text: `"Guru Notes has been a game-changer for my SSC preparation. The notes are well-organized and cover every topic comprehensively. I can study offline during my commute!"`,
      name: "Priya Sharma",
      role: "SSC Aspirant",
      img: user1,
    },
    {
      text: `"The quality of notes is exceptional. I love how I can download them and study anytime. The privacy focus gives me peace of mind. Highly recommended!"`,
      name: "Rahul Kumar",
      role: "Banking Exam Student",
      img: user2,
    },
    {
      text: `"As a board exam student, I needed concise yet complete notes. Guru Notes delivered exactly that. The app is so easy to use and the notes helped me score well!"`,
      name: "Anjali Patel",
      role: "Class 12 Student",
      img: user3,
    },
  ];

  return (
    <section className="w-full py-24 bg-[#FFFFFF]">
      <div className="max-w-7xl mx-auto px-4 text-center">

        <h2 className="text-3xl md:text-4xl font-bold text-[#1F2937] mb-3">
          What Students Are Saying
        </h2>

        <p className="text-[#4A5565] max-w-2xl mx-auto mb-16">
          Join thousands of successful students who trust Guru Notes for their exam preparation.
        </p>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {testimonials.map((item, i) => (
            <div
              key={i}
              className="bg-gradient-to-br from-[#F9FAFB] to-[#FFFFFF] border-[0.53px] border-[#E5E7EB] rounded-2xl p-8 shadow-sm hover:shadow-md transition text-left relative"
            >

              <Quote
                size={36}
                className="text-[#DBEAFE] absolute top-6 right-6"
              />

              <div className="flex gap-1 text-[#FDC700] mb-4">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} size={20} fill="#FDC700" stroke="none" />
                ))}
              </div>

              <p className="text-[#364153] text-sm leading-relaxed mb-6">
                {item.text}
              </p>

              <div className="flex items-center gap-3">
                <Image
                  src={item.img}
                  width={58}
                  height={58}
                  alt={item.name}
                  className="rounded-full shadow"
                />
                <div>
                  <p className="font-semibold text-[#101828]">{item.name}</p>
                  <p className="text-sm text-[#4A5565]">{item.role}</p>
                </div>
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}

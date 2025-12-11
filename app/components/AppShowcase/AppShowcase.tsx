import Image from "next/image";
import screen1 from  "@/public/assets/app-preview/screen-1.png";
import screen2 from  "@/public/assets/app-preview/screen-2.png";
import screen3 from  "@/public/assets/app-preview/screen-1.png";
import screen4 from  "@/public/assets/app-preview/screen-2.png";

export default function AppShowcase() {
    const screens = [screen1, screen2, screen3, screen4];

  return (
    <section className="w-full py-24 bg-gradient-to-br from-[#FFFFFF] to-[#F9FAFB]">
      <div className="max-w-7xl mx-auto px-4 text-center">

        {/* Heading */}
        <h2 className="text-3xl md:text-4xl font-bold text-[#1F2937] mb-3">
          A Quick Look at the App
        </h2>

        {/* Subheading */}
        <p className="text-[#4A5565] max-w-2xl mx-auto mb-14">
          Explore the intuitive interface designed to make studying effortless.
        </p>

        {/* Mobile screens grid */}
        <div className="
          grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 
          gap-10 justify-items-center
        ">
          {screens.map((src, i) => (
            <div key={i} className="relative">
              <Image
                src={src}
                alt={`App screenshot ${i + 1}`}
                width={320}
                height={675}
                className="rounded-3xl shadow-xl"
              />
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}

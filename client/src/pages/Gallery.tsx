import { Navbar } from "../components/sections/Navbar";
import { Footer } from "../components/sections/Footer";
import { GallerySection } from "../components/sections/GallerySection";
import { ChevronRight, Camera } from "lucide-react";
import { GlobalReveal } from "../components/ui/GlobalReveal";

export default function Gallery() {
  return (
    <div className="min-h-screen flex flex-col bg-[#0a1121]">
      <Navbar />
      <GlobalReveal>

      {/* Hero Banner */}
      <div className="bg-gradient-to-br from-[#0a1121] via-[#0f1d36] to-[#162033] pt-[100px] sm:pt-[110px] pb-12 sm:pb-16 px-4 sm:px-6 relative overflow-hidden">
        <div className="absolute inset-0 opacity-10">
          <div className="absolute top-10 left-10 w-72 h-72 bg-[#f97316] rounded-full blur-[120px]"></div>
          <div className="absolute bottom-10 right-10 w-96 h-96 bg-blue-500 rounded-full blur-[150px]"></div>
        </div>
        <div className="relative z-10 flex flex-col items-center justify-center text-center w-full">
          <Camera size={36} className="text-[#f97316] mb-4" />
          <h1 className="text-4xl md:text-5xl font-extrabold text-white mb-4 leading-tight">
            Project Gallery
          </h1>
          <p className="text-gray-300 text-lg max-w-2xl leading-relaxed text-center">
            Explore our on-site execution, infrastructure developments, and completed projects across all our divisions.
          </p>
        </div>
      </div>

      <GallerySection />
      </GlobalReveal>
      <Footer />
    </div>
  );
}

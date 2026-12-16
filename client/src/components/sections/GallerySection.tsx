import { Camera } from "lucide-react";
import { useState } from "react";

const galleryData = {
  "All": [] as { src: string; label: string }[],
  "Pabitra Workshop": [
    { src: "/images/gallery/pabitra/thumbs_IMAG0435.jpg", label: "Pabitra Workshop" },
    { src: "/images/gallery/pabitra/thumbs_IMAG0437.jpg", label: "Pabitra Workshop" },
    { src: "/images/gallery/pabitra/thumbs_IMAG0702.jpg", label: "Pabitra Workshop" },
    { src: "/images/gallery/pabitra/thumbs_IMAG0705.jpg", label: "Pabitra Workshop" },
    { src: "/images/gallery/pabitra/thumbs_IMAG0706-2.jpg", label: "Pabitra Workshop" },
    { src: "/images/gallery/pabitra/thumbs_IMAG0706.jpg", label: "Pabitra Workshop" },
    { src: "/images/gallery/pabitra/thumbs_IMG-20180109-WA0000.jpg", label: "Pabitra Workshop" },
    { src: "/images/gallery/pabitra/thumbs_Picture-365.jpg", label: "Pabitra Workshop" },
    { src: "/images/gallery/pabitra/thumbs_WhatsApp-Image-2019-11-11-at-1.07.57-PM.jpg", label: "Pabitra Workshop" },
    { src: "/images/gallery/pabitra/thumbs_WhatsApp-Image-2019-11-11-at-1.08.31-PM-1.jpg", label: "Pabitra Workshop" },
    { src: "/images/gallery/pabitra/thumbs_gallery1.jpg", label: "Pabitra Workshop" },
    { src: "/images/gallery/pabitra/thumbs_gallery2.jpg", label: "Pabitra Workshop" },
    { src: "/images/gallery/pabitra/thumbs_gallery3.jpg", label: "Pabitra Workshop" },
    { src: "/images/gallery/pabitra/thumbs_gallery4.jpg", label: "Pabitra Workshop" },
    { src: "/images/gallery/pabitra/thumbs_gallery5.jpg", label: "Pabitra Workshop" },
    { src: "/images/gallery/pabitra/thumbs_gallery6.jpg", label: "Pabitra Workshop" },
    { src: "/images/gallery/pabitra/thumbs_work-pabitra7.jpg", label: "Pabitra Workshop" },
    { src: "/images/gallery/pabitra/thumbs_work-pabitra9.jpg", label: "Pabitra Workshop" },
  ],
  "Sonali Industries": [
    { src: "/images/gallery/sonali/sonali-prdct1.jpg", label: "Sonali Industries" },
    { src: "/images/gallery/sonali/sonali-prdct2.jpg", label: "Sonali Industries" },
    { src: "/images/gallery/sonali/sonali-prdct5.jpg", label: "Sonali Industries" },
    { src: "/images/gallery/sonali/sonali-prdct6.jpg", label: "Sonali Industries" },
    { src: "/images/gallery/sonali/sonali-prdct9.jpg", label: "Sonali Industries" },
    { src: "/images/gallery/sonali/thumbs_IMAG0701.jpg", label: "Sonali Industries" },
    { src: "/images/gallery/sonali/thumbs_IMAG0705.jpg", label: "Sonali Industries" },
    { src: "/images/gallery/sonali/thumbs_IMAG0706-1.jpg", label: "Sonali Industries" },
    { src: "/images/gallery/sonali/thumbs_gallery1.jpg", label: "Sonali Industries" },
    { src: "/images/gallery/sonali/thumbs_gallery2.jpg", label: "Sonali Industries" },
    { src: "/images/gallery/sonali/thumbs_gallery3.jpg", label: "Sonali Industries" },
    { src: "/images/gallery/sonali/thumbs_gallery4.jpg", label: "Sonali Industries" },
    { src: "/images/gallery/sonali/thumbs_gallery5.jpg", label: "Sonali Industries" },
    { src: "/images/gallery/sonali/thumbs_work-pabitra7.jpg", label: "Sonali Industries" },
    { src: "/images/gallery/sonali/thumbs_work-pabitra9.jpg", label: "Sonali Industries" },
  ],
  "Mitali Transformers": [
    { src: "/images/gallery/mitali/mitali-industries-gallery.jpg", label: "Mitali Transformers" },
    { src: "/images/gallery/mitali/thumbs_DSC01042.jpg", label: "Mitali Transformers" },
    { src: "/images/gallery/mitali/thumbs_DSC07903.jpg", label: "Mitali Transformers" },
    { src: "/images/gallery/mitali/thumbs_DSC07904.jpg", label: "Mitali Transformers" },
    { src: "/images/gallery/mitali/thumbs_DSC07907.jpg", label: "Mitali Transformers" },
    { src: "/images/gallery/mitali/thumbs_DSC_0122.jpg", label: "Mitali Transformers" },
    { src: "/images/gallery/mitali/thumbs_DSC_0125.jpg", label: "Mitali Transformers" },
    { src: "/images/gallery/mitali/thumbs_DSC_0126-1.jpg", label: "Mitali Transformers" },
    { src: "/images/gallery/mitali/thumbs_DSC_0127.jpg", label: "Mitali Transformers" },
    { src: "/images/gallery/mitali/thumbs_DSC_0129.jpg", label: "Mitali Transformers" },
    { src: "/images/gallery/mitali/thumbs_DSC_0130.jpg", label: "Mitali Transformers" },
    { src: "/images/gallery/mitali/thumbs_DSC_0131.jpg", label: "Mitali Transformers" },
    { src: "/images/gallery/mitali/thumbs_DSC_0140.jpg", label: "Mitali Transformers" },
  ],
};

// Build "All" from the other categories
galleryData["All"] = [
  ...galleryData["Pabitra Workshop"],
  ...galleryData["Sonali Industries"],
  ...galleryData["Mitali Transformers"],
];

const tabs = Object.keys(galleryData) as Array<keyof typeof galleryData>;

export function GallerySection() {
  const [activeFilter, setActiveFilter] = useState<keyof typeof galleryData>("All");

  const images = galleryData[activeFilter];

  return (
    <section className="py-12 bg-[#fcfbf9] flex-1">
      {/* Filter Tabs */}
      <div className="container mx-auto px-6 mb-10 text-center">
        {/* Filter Tabs */}
        <div className="flex items-center gap-2 overflow-x-auto pb-2 sm:pb-0 sm:flex-wrap sm:justify-center">
          {tabs.map((tab) => (
            <button
              key={tab}
              onClick={() => setActiveFilter(tab)}
              className={`px-4 sm:px-5 py-2 sm:py-2.5 rounded-full text-xs sm:text-sm font-bold transition-all duration-300 whitespace-nowrap ${
                activeFilter === tab
                  ? "bg-[#0a1121] text-white shadow-lg"
                  : "bg-white text-gray-600 border border-gray-200 hover:border-[#f97316] hover:text-[#f97316]"
              }`}
            >
              {tab}
              <span className={`ml-2 text-xs px-1.5 py-0.5 rounded-full ${
                activeFilter === tab ? "bg-white/20 text-white" : "bg-gray-100 text-gray-500"
              }`}>
                {galleryData[tab].length}
              </span>
            </button>
          ))}
        </div>
      </div>

      {/* Image Grid */}
      <div className="container mx-auto px-6 max-w-7xl">
        <div className="columns-1 sm:columns-2 md:columns-3 lg:columns-4 gap-3 sm:gap-4 space-y-3 sm:space-y-4">
          {images.map((img, idx) => (
            <div
              key={`${activeFilter}-${idx}`}
              className="break-inside-avoid relative group rounded-2xl overflow-hidden bg-white shadow-sm border border-gray-100"
            >
              <img
                src={img.src}
                alt={`${img.label} ${idx + 1}`}
                className="w-full h-auto object-cover group-hover:scale-105 transition-transform duration-700 ease-in-out"
                loading="lazy"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end p-4">
                <span className="text-white text-xs font-bold tracking-wide bg-[#f97316] px-3 py-1 rounded-full">
                  {img.label}
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

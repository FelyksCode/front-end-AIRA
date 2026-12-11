import { useEffect, useState, useRef, type TouchEvent } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";

export interface Researcher {
  id: string;
  name: string;
  image: string;
  role?: string;
}

const researchers: Researcher[] = [
  {
    id: "marlinda-vasty-overbeek",
    name: "Marlinda Vasty Overbeek, S.Kom, M.Kom",
    image: "/researchers/marlinda-vasty-overbeek.jpg",
  },
  {
    id: "eunike-endariahna-surbakti",
    name: "Eunike Endariahna Surbakti, S.Kom., M.T.I.",
    image: "/researchers/eunike-endariahna-surbakti.jpg",
  },
  {
    id: "david-agustriawan",
    name: "David Agustriawan, S.Kom., M.Sc., Ph.D.",
    image: "/researchers/david-agustriawan.jpg",
  },
  {
    id: "moeljono-widjaja",
    name: "Moeljono Widjaja, B.Sc., M.Sc., Ph.D.",
    image: "/researchers/moeljono-widjaja.jpg",
  },
];

function getVisibleCount(width: number): number {
  if (width >= 1024) return 3;
  if (width >= 640) return 2;
  return 1;
}

export default function ResearchersSection() {
  const [visibleCount, setVisibleCount] = useState<number>(() =>
    typeof window !== "undefined" ? getVisibleCount(window.innerWidth) : 3
  );
  const [currentIndex, setCurrentIndex] = useState(0);
  const touchStartX = useRef<number | null>(null);

  useEffect(() => {
    const handleResize = () => {
      setVisibleCount(getVisibleCount(window.innerWidth));
    };
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  const maxIndex = Math.max(0, researchers.length - visibleCount);
  const canNavigate = maxIndex > 0;

  useEffect(() => {
    if (currentIndex > maxIndex) {
      setCurrentIndex(maxIndex);
    }
  }, [currentIndex, maxIndex]);

  const handlePrev = () => {
    if (!canNavigate) return;
    setCurrentIndex((prev) => (prev <= 0 ? maxIndex : prev - 1));
  };

  const handleNext = () => {
    if (!canNavigate) return;
    setCurrentIndex((prev) => (prev >= maxIndex ? 0 : prev + 1));
  };

  const handleTouchStart = (e: TouchEvent<HTMLDivElement>) => {
    touchStartX.current = e.touches[0].clientX;
  };

  const handleTouchEnd = (e: TouchEvent<HTMLDivElement>) => {
    if (touchStartX.current === null || !canNavigate) return;
    const delta = touchStartX.current - e.changedTouches[0].clientX;
    if (Math.abs(delta) > 40) {
      if (delta > 0) handleNext();
      else handlePrev();
    }
    touchStartX.current = null;
  };

  const slideCount = maxIndex + 1;

  return (
    <section className="bg-slate-50 border-b border-slate-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 lg:py-20">
        {/* Header */}
        <div className="text-center mb-12">
          <span
            className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full
              bg-cyan-50 text-cyan-700 text-xs font-semibold border border-cyan-200 mb-3"
          >
            AIRA · UMN
          </span>
          <h2 className="text-3xl font-bold text-[#1E3A5F] mb-3">
            Researchers
          </h2>
          <p className="text-slate-600 max-w-xl mx-auto text-sm sm:text-base">
            Meet the researchers behind the Artificial Intelligence Research Group
            at Universitas Multimedia Nusantara.
          </p>
        </div>

        {/* Carousel Wrapper */}
        <div className="relative">
          {/* Prev Button */}
          <button
            type="button"
            onClick={handlePrev}
            disabled={!canNavigate}
            aria-label="Previous researcher"
            className="hidden sm:flex absolute left-0 top-1/2 -translate-y-1/2 -translate-x-2 lg:-translate-x-5 z-10
              w-10 h-10 rounded-full bg-white border border-slate-200 shadow-sm
              items-center justify-center text-[#1E3A5F]
              hover:bg-slate-50 hover:border-slate-300 transition-colors
              disabled:opacity-40 disabled:cursor-not-allowed"
          >
            <ChevronLeft size={20} />
          </button>

          {/* Viewport */}
          <div
            className="overflow-hidden px-1 py-2"
            onTouchStart={handleTouchStart}
            onTouchEnd={handleTouchEnd}
          >
            <div
              className={`flex transition-transform duration-300 ease-out ${
                !canNavigate ? "justify-center" : ""
              }`}
              style={{
                transform: canNavigate
                  ? `translateX(-${(currentIndex * 100) / visibleCount}%)`
                  : undefined,
              }}
            >
              {researchers.map((researcher) => (
                <div
                  key={researcher.id}
                  className="shrink-0 px-3"
                  style={{
                    width: canNavigate
                      ? `${100 / visibleCount}%`
                      : undefined,
                  }}
                >
                  <div
                    className={`group bg-white rounded-2xl border border-slate-200 shadow-sm
                      hover:shadow-md hover:-translate-y-0.5 transition-all duration-200
                      overflow-hidden h-full flex flex-col ${
                        !canNavigate ? "w-72 sm:w-80" : "w-full"
                      }`}
                  >
                    <div className="aspect-[3/4] w-full overflow-hidden bg-slate-100">
                      <img
                        src={researcher.image}
                        alt={researcher.name}
                        loading="lazy"
                        className="w-full h-full object-cover object-center
                          group-hover:scale-[1.03] transition-transform duration-300"
                      />
                    </div>
                    <div className="p-5 text-center flex-1 flex flex-col justify-center">
                      <h3 className="text-base font-semibold text-[#1E3A5F] leading-snug">
                        {researcher.name}
                      </h3>
                      {researcher.role && (
                        <p className="text-xs text-slate-500 mt-1">
                          {researcher.role}
                        </p>
                      )}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Next Button */}
          <button
            type="button"
            onClick={handleNext}
            disabled={!canNavigate}
            aria-label="Next researcher"
            className="hidden sm:flex absolute right-0 top-1/2 -translate-y-1/2 translate-x-2 lg:translate-x-5 z-10
              w-10 h-10 rounded-full bg-white border border-slate-200 shadow-sm
              items-center justify-center text-[#1E3A5F]
              hover:bg-slate-50 hover:border-slate-300 transition-colors
              disabled:opacity-40 disabled:cursor-not-allowed"
          >
            <ChevronRight size={20} />
          </button>
        </div>

        {/* Mobile Controls & Pagination Dots */}
        <div className="flex items-center justify-center gap-4 mt-8">
          <button
            type="button"
            onClick={handlePrev}
            disabled={!canNavigate}
            aria-label="Previous researcher"
            className="sm:hidden w-9 h-9 rounded-full bg-white border border-slate-200 shadow-sm
              flex items-center justify-center text-[#1E3A5F]
              disabled:opacity-40 disabled:cursor-not-allowed"
          >
            <ChevronLeft size={18} />
          </button>

          <div className="flex items-center gap-2" role="tablist" aria-label="Researchers slides">
            {Array.from({ length: slideCount }).map((_, idx) => (
              <button
                key={idx}
                type="button"
                role="tab"
                aria-selected={idx === currentIndex}
                aria-label={`Slide ${idx + 1}`}
                onClick={() => setCurrentIndex(idx)}
                className={`h-2 rounded-full transition-all duration-200 ${
                  idx === currentIndex
                    ? "w-6 bg-[#1E3A5F]"
                    : "w-2 bg-slate-300 hover:bg-slate-400"
                }`}
              />
            ))}
          </div>

          <button
            type="button"
            onClick={handleNext}
            disabled={!canNavigate}
            aria-label="Next researcher"
            className="sm:hidden w-9 h-9 rounded-full bg-white border border-slate-200 shadow-sm
              flex items-center justify-center text-[#1E3A5F]
              disabled:opacity-40 disabled:cursor-not-allowed"
          >
            <ChevronRight size={18} />
          </button>
        </div>
      </div>
    </section>
  );
}

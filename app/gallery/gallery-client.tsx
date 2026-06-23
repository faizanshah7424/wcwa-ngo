"use client";

import { useState } from "react";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";
import { urlFor } from "@/sanity/lib/image";

interface GalleryItem {
  _id: string;
  title: string;
  category: string;
  image: any;
}

const categories = [
  "All",
  "Education",
  "Women",
  "Health",
  "Relief",
  "Community",
  "Climate",
];

export default function GalleryClient({ initialItems }: { initialItems: GalleryItem[] }) {
  const [activeCategory, setActiveCategory] = useState("All");

  const filteredGallery =
    activeCategory === "All"
      ? initialItems
      : initialItems.filter(
          (item) =>
            item.category &&
            item.category.toLowerCase() === activeCategory.toLowerCase()
        );

  return (
    <>
      {/* Category Pills */}
      <div className="flex flex-wrap gap-3">
        {categories.map((item) => {
          const isActive = activeCategory === item;
          return (
            <button
              key={item}
              onClick={() => setActiveCategory(item)}
              className={`rounded-full px-6 py-3 font-semibold transition duration-300 border ${
                isActive
                  ? "bg-[#8B1775] border-[#8B1775] text-white shadow-md shadow-[#8B1775]/20"
                  : "bg-white border-[#A81D8D]/15 text-[#8B1775] hover:bg-[#A81D8D]/5 hover:border-[#8B1775]"
              }`}
            >
              {item}
            </button>
          );
        })}
      </div>

      {/* Gallery Grid */}
      <div className="pb-24 pt-12">
        {filteredGallery.length === 0 ? (
          <div className="text-center text-slate-500 py-16 bg-white rounded-3xl border border-[#A81D8D]/5">
            No images found for this category. Add images in Sanity Studio.
          </div>
        ) : (
          <motion.div
            layout
            className="grid gap-8 md:grid-cols-2 lg:grid-cols-3"
          >
            <AnimatePresence mode="popLayout">
              {filteredGallery.map((item) => {
                const imageUrl = item.image ? urlFor(item.image).url() : "/bg.png";
                return (
                  <motion.div
                    layout
                    initial={{ opacity: 0, scale: 0.9 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.9 }}
                    transition={{ duration: 0.3 }}
                    key={item._id || item.title}
                    className="group overflow-hidden rounded-[32px] bg-white shadow-sm border border-[#A81D8D]/5 transition duration-500 hover:-translate-y-2 hover:shadow-[0_20px_60px_rgba(168,29,141,0.12)] hover:border-[#A81D8D]/15"
                  >
                    {/* Image */}
                    <div className="relative h-[350px] overflow-hidden">
                      <Image
                        src={imageUrl}
                        alt={item.title}
                        fill
                        sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                        className="object-cover transition duration-700 group-hover:scale-105"
                      />

                      <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/30 to-transparent" />

                      {/* Overlay */}
                      <div className="absolute bottom-6 left-6 right-6">
                        <span className="inline-flex rounded-full bg-white/20 px-4 py-2 text-xs font-semibold text-white backdrop-blur-md border border-white/10 uppercase tracking-wider">
                          {item.category}
                        </span>

                        <h3 className="mt-3 text-2xl font-bold text-white leading-tight">
                          {item.title}
                        </h3>
                      </div>
                    </div>
                  </motion.div>
                );
              })}
            </AnimatePresence>
          </motion.div>
        )}
      </div>
    </>
  );
}

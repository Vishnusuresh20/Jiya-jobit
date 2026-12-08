import React from "react";
import { weddingData } from "../data/weddingData";

export const Footer: React.FC = () => {
  return (
    <footer className="py-16 px-4 bg-[#FAF7F2] border-t border-[#C5A059]/30 text-center">
      <div className="max-w-xl mx-auto space-y-4">
        <p className="text-xs tracking-[0.3em] text-[#C5A059] font-medium uppercase mb-2">
          With Love
        </p>

        <div className="font-britani text-[#3A2E2B] py-2 flex flex-col items-center justify-center">
          <h2 className="text-3xl sm:text-5xl font-normal leading-tight">
            {weddingData.couple.groom}
          </h2>
          <span className="text-2xl sm:text-4xl text-[#C5A059] my-1 font-normal">
            &amp;
          </span>
          <h2 className="text-3xl sm:text-5xl font-normal leading-tight">
            {weddingData.couple.bride}
          </h2>
        </div>

        <p className="font-serif text-sm tracking-widest text-[#3A2E2B] font-medium">
          {weddingData.wedding.date.toUpperCase()}
        </p>

        <p className="font-sans text-xs sm:text-sm tracking-widest text-[#C5A059] font-normal whitespace-nowrap pt-2">
          “Two hearts, one journey, blessed by God.”
        </p>

        <div className="w-12 h-[1px] bg-[#C5A059]/40 mx-auto mt-6" />
        
        <p className="text-[10px] text-[#5C534E]/70 uppercase tracking-widest pt-4">
          {weddingData.wedding.venue} • {weddingData.wedding.location}
        </p>
      </div>
    </footer>
  );
};

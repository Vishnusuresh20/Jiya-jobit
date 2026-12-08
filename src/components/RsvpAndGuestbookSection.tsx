import React from "react";
import { SaveTheDateCard } from "./SaveTheDateSection";
import { GuestbookCard } from "./GuestbookSection";

export const RsvpAndGuestbookSection: React.FC = () => {
  return (
    <section id="rsvp-guestbook" className="py-20 px-4 bg-[#F5EFEB]">
      <div className="max-w-5xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-8 items-stretch">
        <SaveTheDateCard />
        <GuestbookCard />
      </div>
    </section>
  );
};

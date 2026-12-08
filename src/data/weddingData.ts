export interface WeddingData {
  couple: {
    bride: string;
    groom: string;
    brideShort: string;
    groomShort: string;
    initials: string;
  };
  wedding: {
    date: string;
    day: string;
    rawDate: string; // ISO format for countdown
    time: string;
    venue: string;
    location: string;
    city: string;
    state?: string;
    mapsUrl: string;
  };
  reception?: {
    date: string;
    time: string;
    venue: string;
    location: string;
    city: string;
    state?: string;
    mapsUrl: string;
  };
  family: {
    brideParents: string;
    brideFather: string;
    brideMother: string;
    groomParents: string;
    groomFather: string;
    groomMother: string;
  };
  verse: {
    text: string;
    reference: string;
  };
  whatsappNumber: string;
  message: string;
  timeline: Array<{
    time: string;
    title: string;
    venue: string;
    description: string;
  }>;
  story: Array<{
    title: string;
    subtitle: string;
    content: string;
  }>;
  gallery: Array<{
    id: number;
    url: string;
    title: string;
    caption: string;
    aspectRatio: string;
  }>;
}

export const weddingData: WeddingData = {
  couple: {
    bride: "Jiya Joy",
    groom: "Jobit Joy",
    brideShort: "Jiya",
    groomShort: "Jobit",
    initials: "J & J",
  },

  wedding: {
    date: "Monday, 28 December 2026",
    day: "Monday",
    rawDate: "2026-12-28T10:30:00+05:30",
    time: "10:30 AM",
    venue: "St. John Maria Vianney Church",
    location: "Panikankudy",
    city: "Panikankudy",
    mapsUrl: "https://maps.app.goo.gl/N9g5iNSHDsNdm15eA?g_st=iw",
  },

  family: {
    brideParents: "Joy & Leelamma",
    brideFather: "Joy",
    brideMother: "Leelamma",
    groomParents: "Joy & Jessy",
    groomFather: "Joy",
    groomMother: "Jessy",
  },

  verse: {
    text: "“The Lord God said, ‘It is not good for the man to live alone. I will make a suitable companion to help him.’”",
    reference: "Genesis 2:18",
  },

  whatsappNumber: "918113875801",

  message:
    "With the blessings of our beloved parents and families, we joyfully invite you to celebrate the wedding of Jiya Joy and Jobit Joy as they begin their new journey together in Christ. Your presence and blessings will make our special day even more meaningful.",

  timeline: [
    {
      time: "10:30 AM",
      title: "The Wedding Ceremony",
      venue: "St. John Maria Vianney Church, Panikankudy",
      description: "Sacred Christian nuptial ceremony and covenant blessing on Monday, 28 December 2026 at Panikankudy.",
    },
  ],

  story: [
    {
      title: "HOW WE MET",
      subtitle: "A divine alignment",
      content:
        "Our journey began under God's watchful grace, brought together by shared faith, family values, and a quiet understanding that our paths were meant to intertwine. What started as simple conversations blossomed into a deep, unshakable bond of love and trust.",
    },
    {
      title: "OUR JOURNEY",
      subtitle: "Walking in faith and love",
      content:
        "Through every season, we have grown together in prayer, joy, and mutual devotion. Guided by Christ’s love and supported by our beloved parents, we learned that love is patient, kind, and anchored in divine purpose.",
    },
    {
      title: "THE PROMISE",
      subtitle: "Forever in Christ",
      content:
        "As we step forward into holy matrimony on December 28, 2026, we vow to honor, cherish, and walk hand-in-hand for all the days of our lives. 'We love because He first loved us.' (1 John 4:19)",
    },
  ],

  gallery: [
    {
      id: 1,
      url: "/images/bride.png",
      title: "Jiya & Jobit",
      caption: "Moments of Love",
      aspectRatio: "portrait",
    },
    {
      id: 2,
      url: "/images/church_art.png",
      title: "St. John Maria Vianney Church, Panikankudy",
      caption: "Sacred Ceremony Venue Illustration",
      aspectRatio: "square",
    },
  ],
};

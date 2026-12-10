export interface WeddingEvent {
  id: string; // 'garba' | 'vidhi' | 'lagna' | 'reception'
  name: string;
  subtitle: string;
  date: string;
  time: string;
  muhuratNote?: string;
  venueName: string;
  hallName: string;
  cityState: string;
  address: string;
  dressCode: string;
  dressCodeColorHex: string;
  dressCodeSuggestion: string;
  lodgingName?: string;
  lodgingUrl?: string;
  description: string;
  iconName: 'sun' | 'flame' | 'music' | 'sparkles';
  googleMapsUrl: string;
  calendarEvent: {
    title: string;
    description: string;
    location: string;
    startDate: string;
    endDate: string;
  };
}

export interface WeddingConfig {
  couple: {
    groom: {
      firstName: string;
      fullName: string;
      parents: string;
      bio?: string;
    };
    bride: {
      firstName: string;
      fullName: string;
      parents: string;
      bio?: string;
    };
    hashtag: string;
  };
  frontPage: {
    om: string;
    invocationSanskrit: string;
    invocationEnglish: string;
    shlokaSanskrit: string;
    shlokaEnglish: string;
    blessingIntro: string;
    hosts: string;
    inviteLine: string;
    ceremonyHeadline: string;
    bridePrefix: string;
    groomPrefix: string;
    groomParentsLine1: string;
    groomParentsLine2: string;
    closingLine: string;
    bestWishesLabel: string;
    bestWishesFamilies: {
      names: string;
      family: string;
    }[];
    bestWishesAdditional: string;
    giftNote: string;
  };
  invitationNote: string;
  weddingDate: string; // ISO date for countdown
  displayDateText: string;
  locationCity: string;
  venuesList: {
    role: string;
    name: string;
    address: string;
    googleMapsUrl: string;
    note?: string;
  }[];
  venueOverview: {
    name: string;
    cityState: string;
    fullAddress: string;
    googleMapsDirectionsUrl: string;
    holidayInnName: string;
    holidayInnAddress: string;
    holidayInnUrl: string;
    accommodationsNote: string;
  };
  events: WeddingEvent[];
  rsvp: {
    deadline: string;
    contactPhone: string; // WhatsApp phone number with country code
    contactName: string;
  };
}

export const weddingConfig: WeddingConfig = {
  couple: {
    groom: {
      firstName: "Shreyas",
      fullName: "Shreyas",
      parents: "Smt Rekha & Shree Venugopal Krishnapura",
      bio: "Excited to celebrate this blessed milestone with our dearest family and friends."
    },
    bride: {
      firstName: "Neevedita",
      fullName: "Neevedita",
      parents: "Smt Arati & Shree Ketan Goswami",
      bio: "Looking forward to welcoming you to our wedding celebrations in Atlanta."
    },
    hashtag: "#NeeveditaAndShreyas"
  },

  frontPage: {
    om: "ॐ",
    invocationSanskrit: "श्री गणेशाय नमः",
    invocationEnglish: "Shree Ganeshaya Namaha",
    shlokaSanskrit: "सफलं जीवितम् तस्य यस्य पुण्यो गृहाश्रम॥",
    shlokaEnglish: "Successful are those whose married life is auspicious.",
    blessingIntro: "With Ishwara Krupa and blessing of elders,",
    hosts: "Smt Arati & Shree Ketan Goswami",
    inviteLine: "are delighted to invite you to the",
    ceremonyHeadline: "Vivaha Samskara of their beloved daughter",
    bridePrefix: "Chi.",
    groomPrefix: "Chi.",
    groomParentsLine1: "son of Smt Rekha and",
    groomParentsLine2: "Shree Venugopal Krishnapura",
    closingLine: "Your presence and blessings would make this occasion even more special.",
    bestWishesLabel: "Best Wishes,",
    bestWishesFamilies: [
      {
        names: "Smt Pushpa & Shree Gajendra Goswami",
        family: "Goswami Family"
      },
      {
        names: "Smt Sushila & Late Shree Hariprasad Joshi",
        family: "Joshi Family"
      }
    ],
    bestWishesAdditional: "Abhishek, Aaditya, Nishka",
    giftNote: "No boxed gifts"
  },

  invitationNote: "Together with our families, we joyfully welcome you to our wedding celebrations in Atlanta, Georgia. Please enter your name below to view your personal ceremony schedule and RSVP.",

  // Target date for countdown (May 28, 2027 - Garba at 6:00 PM)
  weddingDate: "2027-05-28T18:00:00",
  displayDateText: "May 28 – 30, 2027",
  locationCity: "Atlanta, Georgia",

  venuesList: [
    {
      role: "Garba",
      name: "South Forsyth Middle School",
      address: "4670 Windermere Pkwy, Cumming, GA 30041",
      googleMapsUrl: "https://maps.google.com/?q=South+Forsyth+Middle+School,+4670+Windermere+Pkwy,+Cumming,+GA+30041",
      note: "May 28th, 6 PM onwards • Join us for dinner. Suggested lodging: Holiday Inn Express."
    },
    {
      role: "Ganesha Sthapana, Mandap Muhurta & Pithi",
      name: "Goswami Residence",
      address: "8205 St Marlo Fairway Dr, Duluth, GA 30097",
      googleMapsUrl: "https://maps.google.com/?q=8205+St.+Marlo+Fairway+Drive,+Duluth,+GA+30097",
      note: "May 29th, 9 AM – 1 PM • Join us for lunch. Suggested lodging: Holiday Inn Express."
    },
    {
      role: "Vivah Samkara & Reception",
      name: "Atlanta Evergreen Lakeside Resort",
      address: "4021 Lakeview Dr, Stone Mountain, GA 30083",
      googleMapsUrl: "https://maps.google.com/?q=Atlanta+Evergreen+Lakeside+Resort,+4021+Lakeview+Dr,+Stone+Mountain,+GA+30083",
      note: "May 30th • Vivah Samkara (8 AM – 1 PM) & Cocktail Hour & Reception (6 PM onwards)."
    }
  ],

  venueOverview: {
    name: "Atlanta Evergreen Lakeside Resort",
    cityState: "Stone Mountain, Georgia",
    fullAddress: "4021 Lakeview Dr, Stone Mountain, GA 30083",
    googleMapsDirectionsUrl: "https://maps.google.com/?q=Atlanta+Evergreen+Lakeside+Resort,+4021+Lakeview+Dr,+Stone+Mountain,+GA+30083",
    holidayInnName: "Holiday Inn Express & Suites (Suwanee)",
    holidayInnAddress: "7146 McGinnis Ferry Rd, Suwanee, GA 30024",
    holidayInnUrl: "https://www.ihg.com/holidayinnexpress/hotels/us/en/find-hotels/select-roomrate?fromRedirect=true&qSrt=sBR&qIta=99801505&icdv=99801505&qSlH=ATLJC&qCiD=28&qCiMy=042027&qCoD=29&qCoMy=042027&qGrpCd=KGW&setPMCookies=true&qSHBrC=EX&qDest=7146%20Mcginnis%20Ferry%20Rd.,%20Suwanee,%20GA,%20US&showApp=true&adjustMonth=false&srb_u=1&qRmFltr=",
    accommodationsNote: "Suggested Lodging: Holiday Inn Express (with wedding group rate) for Friday & Saturday celebrations in Cumming/Duluth, and Atlanta Evergreen Lakeside Resort for Sunday's Vivah Samkara and Cocktail Hour & Reception."
  },

  events: [
    {
      id: "garba",
      name: "Garba",
      subtitle: "Traditional Garba & Dhol Night",
      date: "Friday, May 28, 2027",
      time: "6:00 PM onwards • Join us for dinner",
      muhuratNote: "Join us for dinner",
      venueName: "South Forsyth Middle School",
      hallName: "South Forsyth Middle School",
      cityState: "Cumming, GA",
      address: "4670 Windermere Pkwy, Cumming, GA 30041",
      dressCode: "Indian (Alt: Western or floor-length flowy dresses)",
      dressCodeColorHex: "#D97706",
      dressCodeSuggestion: "Colors: Any",
      lodgingName: "Holiday Inn Express (Suwanee)",
      lodgingUrl: "https://www.ihg.com/holidayinnexpress/hotels/us/en/find-hotels/select-roomrate?fromRedirect=true&qSrt=sBR&qIta=99801505&icdv=99801505&qSlH=ATLJC&qCiD=28&qCiMy=042027&qCoD=29&qCoMy=042027&qGrpCd=KGW&setPMCookies=true&qSHBrC=EX&qDest=7146%20Mcginnis%20Ferry%20Rd.,%20Suwanee,%20GA,%20US&showApp=true&adjustMonth=false&srb_u=1&qRmFltr=",
      description: "An electrifying evening of traditional Gujarati Garba, music, and dinner.",
      iconName: "music",
      googleMapsUrl: "https://maps.google.com/?q=South+Forsyth+Middle+School,+4670+Windermere+Pkwy,+Cumming,+GA+30041",
      calendarEvent: {
        title: "Neevedita & Shreyas — Garba",
        description: "6:00 PM onwards • Join us for dinner.",
        location: "South Forsyth Middle School, 4670 Windermere Pkwy, Cumming, GA 30041",
        startDate: "20270528T180000Z",
        endDate: "20270528T233000Z"
      }
    },
    {
      id: "vidhi",
      name: "Ganesha Sthapana, Mandap Muhurta & Pithi",
      subtitle: "Sacred Morning Vedic Rituals & Pithi",
      date: "Saturday, May 29, 2027",
      time: "9:00 AM – 1:00 PM • Join us for lunch",
      muhuratNote: "Join us for lunch",
      venueName: "Goswami Residence",
      hallName: "Goswami Residence",
      cityState: "Duluth, GA",
      address: "8205 St Marlo Fairway Dr, Duluth, GA 30097",
      dressCode: "Indian (Alt: Western or dresses)",
      dressCodeColorHex: "#EAB308",
      dressCodeSuggestion: "Colors: Bright colors, pastels, or florals",
      lodgingName: "Holiday Inn Express (Suwanee)",
      lodgingUrl: "https://www.ihg.com/holidayinnexpress/hotels/us/en/find-hotels/select-roomrate?fromRedirect=true&qSrt=sBR&qIta=99801505&icdv=99801505&qSlH=ATLJC&qCiD=28&qCiMy=042027&qCoD=29&qCoMy=042027&qGrpCd=KGW&setPMCookies=true&qSHBrC=EX&qDest=7146%20Mcginnis%20Ferry%20Rd.,%20Suwanee,%20GA,%20US&showApp=true&adjustMonth=false&srb_u=1&qRmFltr=",
      description: "Auspicious morning Vedic ceremonies including Ganesha Sthapana, Mandap Muhurta, and the joyful Pithi ceremony, followed by lunch.",
      iconName: "sun",
      googleMapsUrl: "https://maps.google.com/?q=8205+St.+Marlo+Fairway+Drive,+Duluth,+GA+30097",
      calendarEvent: {
        title: "Neevedita & Shreyas — Ganesha Sthapana, Mandap Muhurta & Pithi",
        description: "9:00 AM – 1:00 PM • Join us for lunch.",
        location: "8205 St Marlo Fairway Dr, Duluth, GA 30097",
        startDate: "20270529T090000Z",
        endDate: "20270529T130000Z"
      }
    },
    {
      id: "lagna",
      name: "Vivah Samkara",
      subtitle: "The Sacred Vedic Wedding Ceremony",
      date: "Sunday, May 30, 2027",
      time: "8:00 AM – 1:00 PM • Join us for breakfast and lunch",
      muhuratNote: "Join us for breakfast and lunch",
      venueName: "Atlanta Evergreen Lakeside Resort",
      hallName: "Atlanta Evergreen Lakeside Resort",
      cityState: "Stone Mountain, GA",
      address: "4021 Lakeview Dr, Stone Mountain, GA 30083",
      dressCode: "Indian formal (Alt: Western formal)",
      dressCodeColorHex: "#B45309",
      dressCodeSuggestion: "Colors: Any (no all black or all white)",
      lodgingName: "Atlanta Evergreen Lakeside Resort",
      lodgingUrl: "https://maps.google.com/?q=Atlanta+Evergreen+Lakeside+Resort,+4021+Lakeview+Dr,+Stone+Mountain,+GA+30083",
      description: "The sacred Vedic wedding ceremony celebrating Neevedita and Shreyas, with breakfast and lunch.",
      iconName: "flame",
      googleMapsUrl: "https://maps.google.com/?q=Atlanta+Evergreen+Lakeside+Resort,+4021+Lakeview+Dr,+Stone+Mountain,+GA+30083",
      calendarEvent: {
        title: "Neevedita & Shreyas — Vivah Samkara",
        description: "8:00 AM – 1:00 PM • Join us for breakfast and lunch.",
        location: "Atlanta Evergreen Lakeside Resort, 4021 Lakeview Dr, Stone Mountain, GA 30083",
        startDate: "20270530T080000Z",
        endDate: "20270530T130000Z"
      }
    },
    {
      id: "reception",
      name: "Cocktail Hour & Reception",
      subtitle: "Grand Gala Dinner & Celebrations",
      date: "Sunday, May 30, 2027",
      time: "6:00 PM onwards • Join us for dinner",
      muhuratNote: "Join us for dinner",
      venueName: "Atlanta Evergreen Lakeside Resort",
      hallName: "Atlanta Evergreen Lakeside Resort",
      cityState: "Stone Mountain, GA",
      address: "4021 Lakeview Dr, Stone Mountain, GA 30083",
      dressCode: "Indo-Western formal",
      dressCodeColorHex: "#7C3AED",
      dressCodeSuggestion: "Colors: Any",
      lodgingName: "Atlanta Evergreen Lakeside Resort",
      lodgingUrl: "https://maps.google.com/?q=Atlanta+Evergreen+Lakeside+Resort,+4021+Lakeview+Dr,+Stone+Mountain,+GA+30083",
      description: "Cocktail hour and evening reception celebrating the newlyweds with dinner, toasts, and dancing.",
      iconName: "sparkles",
      googleMapsUrl: "https://maps.google.com/?q=Atlanta+Evergreen+Lakeside+Resort,+4021+Lakeview+Dr,+Stone+Mountain,+GA+30083",
      calendarEvent: {
        title: "Neevedita & Shreyas — Cocktail Hour & Reception",
        description: "6:00 PM onwards • Join us for dinner.",
        location: "Atlanta Evergreen Lakeside Resort, 4021 Lakeview Dr, Stone Mountain, GA 30083",
        startDate: "20270530T180000Z",
        endDate: "20270530T233000Z"
      }
    }
  ],

  rsvp: {
    deadline: "April 20, 2027",
    contactPhone: "1234567890",
    contactName: "Wedding Hospitality Desk"
  }
};

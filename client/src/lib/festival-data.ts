export interface Festival {
  name: string;
  date: string;
  type: 'Major' | 'Regional' | 'National Holiday' | 'Religious';
  significance: string;
  givingTraditions?: string[];
}

export interface MonthFestivals {
  month: string;
  year: number;
  festivals: Festival[];
  icon: string;
}

export const festivalCalendarData: MonthFestivals[] = [
  {
    month: "April",
    year: 2025,
    icon: "fas fa-om",
    festivals: [
      {
        name: "Akshaya Tritiya",
        date: "Apr 30",
        type: "Major",
        significance: "Most auspicious day for donations - eternal returns",
        givingTraditions: ["Food donation (Annadaan)", "Gold and clothes donation", "Water distribution"]
      },
      {
        name: "Rama Navami",
        date: "Apr 6",
        type: "Major",
        significance: "Birth of Lord Rama (7th incarnation of Vishnu)",
        givingTraditions: ["Community feasts", "Charitable activities", "Temple donations"]
      },
      {
        name: "Baisakhi",
        date: "Apr 13",
        type: "Major",
        significance: "Punjabi New Year, harvest festival",
        givingTraditions: ["Langar (community kitchen)", "Food distribution", "Helping farmers"]
      },
      {
        name: "Good Friday",
        date: "Apr 14",
        type: "National Holiday",
        significance: "Christian observance of Jesus's crucifixion",
        givingTraditions: ["Charity to poor", "Food distribution", "Hospital visits"]
      },
      {
        name: "Hanuman Jayanti",
        date: "Apr 15",
        type: "Major",
        significance: "Birth of Lord Hanuman",
        givingTraditions: ["Feeding monkeys", "Temple offerings", "Helping devotees"]
      }
    ]
  },
  {
    month: "May",
    year: 2025,
    icon: "fas fa-lotus",
    festivals: [
      {
        name: "Buddha Purnima",
        date: "May 12",
        type: "Major",
        significance: "Birth of Gautama Buddha",
        givingTraditions: ["Dana (generous giving)", "Feeding monks", "Tree plantation"]
      }
    ]
  },
  {
    month: "June",
    year: 2025,
    icon: "fas fa-dharmachakra",
    festivals: [
      {
        name: "Rath Yatra",
        date: "Jun 29",
        type: "Major",
        significance: "Lord Jagannath's chariot festival (Puri, Odisha)",
        givingTraditions: ["Feeding pilgrims", "Charitable distribution", "Temple donations"]
      }
    ]
  },
  {
    month: "July",
    year: 2025,
    icon: "fas fa-praying-hands",
    festivals: [
      {
        name: "Guru Purnima",
        date: "Jul 13",
        type: "Major",
        significance: "Honoring spiritual and academic teachers",
        givingTraditions: ["Dakshina to gurus", "Educational donations", "Book distribution"]
      },
      {
        name: "Eid ul-Adha",
        date: "Jul 16",
        type: "Major",
        significance: "Islamic festival of sacrifice",
        givingTraditions: ["Qurbani meat distribution", "Zakat giving", "Feeding the poor"]
      }
    ]
  },
  {
    month: "August",
    year: 2025,
    icon: "fas fa-flag",
    festivals: [
      {
        name: "Independence Day",
        date: "Aug 15",
        type: "National Holiday",
        significance: "India's Independence",
        givingTraditions: ["Patriotic service", "Community development", "Veterans support"]
      },
      {
        name: "Raksha Bandhan",
        date: "Aug 9",
        type: "Major",
        significance: "Celebration of sibling bonds",
        givingTraditions: ["Gift exchange", "Family donations", "Protecting the vulnerable"]
      },
      {
        name: "Janmashtami",
        date: "Aug 16",
        type: "Major",
        significance: "Birth of Lord Krishna",
        givingTraditions: ["Feeding children", "Cow protection", "Temple offerings"]
      },
      {
        name: "Onam",
        date: "Aug 29",
        type: "Regional",
        significance: "Kerala harvest festival (10-day celebration)",
        givingTraditions: ["Community feasts", "Helping laborers", "Traditional gift giving"]
      }
    ]
  },
  {
    month: "September",
    year: 2025,
    icon: "fas fa-elephant",
    festivals: [
      {
        name: "Ganesh Chaturthi",
        date: "Aug 27",
        type: "Major",
        significance: "Birth of Lord Ganesha (10-day festival)",
        givingTraditions: ["Modak distribution", "Community service", "Environmental protection"]
      },
      {
        name: "Navratri",
        date: "Sep 29",
        type: "Major",
        significance: "9-day worship of Goddess Durga",
        givingTraditions: ["Kanya puja donations", "Community feeding", "Women empowerment"]
      }
    ]
  },
  {
    month: "October",
    year: 2025,
    icon: "fas fa-fire",
    festivals: [
      {
        name: "Gandhi Jayanti",
        date: "Oct 2",
        type: "National Holiday",
        significance: "Mahatma Gandhi's birthday",
        givingTraditions: ["Swachh Bharat activities", "Non-violence promotion", "Rural development"]
      },
      {
        name: "Dussehra",
        date: "Oct 8",
        type: "Major",
        significance: "Victory of Lord Rama over Ravana",
        givingTraditions: ["Good over evil celebration", "Community feasts", "Weapon worship donations"]
      },
      {
        name: "Sharad Purnima",
        date: "Oct 17",
        type: "Major",
        significance: "Full moon worship of Chandra Dev",
        givingTraditions: ["Kheer distribution", "Moon worship offerings", "Night charity"]
      },
      {
        name: "Karva Chauth",
        date: "Oct 20",
        type: "Regional",
        significance: "Married women's fasting for husbands",
        givingTraditions: ["Gifts to mothers-in-law", "Women welfare", "Family bonding"]
      }
    ]
  },
  {
    month: "November",
    year: 2025,
    icon: "fas fa-star",
    festivals: [
      {
        name: "Diwali",
        date: "Nov 1",
        type: "Major",
        significance: "Festival of lights (5-day celebration)",
        givingTraditions: ["Lakshmi puja donations", "Lighting for poor", "Sweet distribution"]
      },
      {
        name: "Govardhan Puja",
        date: "Nov 2",
        type: "Major",
        significance: "Day after Diwali - Krishna worship",
        givingTraditions: ["Annakut offerings", "Cow protection", "Mountain of food sharing"]
      },
      {
        name: "Bhai Dooj",
        date: "Nov 3",
        type: "Major",
        significance: "Brother-sister celebration",
        givingTraditions: ["Sibling gift exchange", "Family welfare", "Sister protection vows"]
      },
      {
        name: "Guru Nanak Jayanti",
        date: "Nov 5",
        type: "Major",
        significance: "Birth of Guru Nanak (Sikh festival)",
        givingTraditions: ["Langar seva", "Community kitchen", "Sarbat da bhala (welfare for all)"]
      }
    ]
  },
  {
    month: "December",
    year: 2025,
    icon: "fas fa-star",
    festivals: [
      {
        name: "Christmas",
        date: "Dec 25",
        type: "National Holiday",
        significance: "Birth of Jesus Christ",
        givingTraditions: ["Charity to poor", "Gift sharing", "Community service"]
      }
    ]
  },
  {
    month: "January",
    year: 2026,
    icon: "fas fa-sun",
    festivals: [
      {
        name: "New Year's Day",
        date: "Jan 1",
        type: "National Holiday",
        significance: "Gregorian New Year",
        givingTraditions: ["New year resolutions for giving", "Fresh start donations", "Community welfare"]
      },
      {
        name: "Lohri",
        date: "Jan 13",
        type: "Regional",
        significance: "Punjabi harvest festival",
        givingTraditions: ["Bonfire sharing", "Harvest distribution", "Rural support"]
      },
      {
        name: "Makar Sankranti",
        date: "Jan 14",
        type: "Major",
        significance: "Sun's transit into Capricorn",
        givingTraditions: ["Til-gud distribution", "Kite festival charity", "Winter clothing donation"]
      },
      {
        name: "Pongal",
        date: "Jan 15",
        type: "Regional",
        significance: "Tamil harvest festival",
        givingTraditions: ["Rice donation", "Farmer support", "Cattle appreciation"]
      }
    ]
  },
  {
    month: "February",
    year: 2026,
    icon: "fas fa-flower-tulip",
    festivals: [
      {
        name: "Vasant Panchami",
        date: "Feb 2",
        type: "Major",
        significance: "Worship of Goddess Saraswati, spring arrival",
        givingTraditions: ["Educational donations", "Book distribution", "Student support"]
      },
      {
        name: "Maha Shivratri",
        date: "Feb 26",
        type: "Major",
        significance: "Great night of Lord Shiva",
        givingTraditions: ["Night vigil charity", "Temple offerings", "Spiritual giving"]
      }
    ]
  },
  {
    month: "March",
    year: 2026,
    icon: "fas fa-paint-brush",
    festivals: [
      {
        name: "Holi",
        date: "Mar 3",
        type: "Major",
        significance: "Festival of colors",
        givingTraditions: ["Color sharing", "Community celebration", "Forgiveness and unity"]
      },
      {
        name: "Hindu New Year",
        date: "Mar 30",
        type: "Major",
        significance: "Chaitra Shukla Pratipada, Vikram Samvat 2083",
        givingTraditions: ["New year charitable resolutions", "Fresh start donations", "Temple offerings"]
      },
      {
        name: "Ugadi/Gudi Padwa",
        date: "Mar 30",
        type: "Regional",
        significance: "New Year for Telugu, Marathi states",
        givingTraditions: ["Neem-jaggery distribution", "New year charity", "Community feasts"]
      }
    ]
  }
];

export const ekadashiDates2025 = [
  "Jan 13", "Jan 28", "Feb 12", "Feb 27", "Mar 14", "Mar 29",
  "Apr 13", "Apr 28", "May 12", "May 27", "Jun 11", "Jun 25",
  "Jul 11", "Jul 25", "Aug 9", "Aug 24", "Sep 8", "Sep 22",
  "Oct 8", "Oct 22", "Nov 6", "Nov 21", "Dec 6", "Dec 20"
];

export const givingTraditionsByReligion = [
  {
    religion: "Hindu Traditions",
    icon: "fas fa-om",
    color: "orange",
    description: "\"Annadanam Param Daanam\" - Food donation is the highest form of charity. On festivals like Diwali and Akshaya Tritiya, giving multiplies spiritual merit infinitely.",
    traditions: [
      "Akshaya Tritiya: Eternal returns on charity",
      "Diwali: Lakshmi's blessings through giving", 
      "Ekadashi: Salvation through service"
    ]
  },
  {
    religion: "Islamic Traditions",
    icon: "fas fa-crescent-moon",
    color: "green", 
    description: "Zakat and Sadaqah during Eid purify wealth and bring divine acceptance. The act of giving during these holy times earns multiplied rewards from Allah.",
    traditions: [
      "Eid ul-Fitr: Zakat al-Fitr for purification",
      "Eid ul-Adha: Qurbani and charity sharing",
      "Ramadan: Multiplied rewards for giving"
    ]
  },
  {
    religion: "Sikh Traditions", 
    icon: "fas fa-hands-helping",
    color: "blue",
    description: "\"Sarbat da Bhala\" - welfare for all. Guru Nanak Jayanti and other Gurpurabs emphasize selfless service and sharing with the needy as core spiritual practice.",
    traditions: [
      "Guru Nanak Jayanti: Community service",
      "Baisakhi: Harvest sharing traditions", 
      "Langar: Universal kitchen concept"
    ]
  },
  {
    religion: "Christian Traditions",
    icon: "fas fa-cross", 
    color: "red",
    description: "Christmas and Easter emphasize Christ's message of love and compassion. Giving to the poor during these festivals reflects divine love and earns heavenly rewards.",
    traditions: [
      "Christmas: Sharing Christ's love",
      "Easter: Resurrection of hope through giving",
      "Good Friday: Sacrificial giving"
    ]
  },
  {
    religion: "Buddhist Traditions",
    icon: "fas fa-lotus",
    color: "yellow", 
    description: "Dana (generosity) is one of the highest virtues. Buddha Purnima celebrates compassion through giving, creating positive karma that leads to liberation from suffering.",
    traditions: [
      "Buddha Purnima: Compassionate giving",
      "Dana practice: Merit accumulation",
      "Sangha support: Community welfare"
    ]
  },
  {
    religion: "Universal Benefits",
    icon: "fas fa-globe",
    color: "primary",
    description: "Regardless of faith, festival giving creates positive energy, builds community bonds, and transforms celebrations into meaningful acts of service that benefit all.",
    traditions: [
      "Enhanced spiritual connection",
      "Community harmony and unity", 
      "Positive karmic energy"
    ]
  }
];

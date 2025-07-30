export interface Festival {
  name: string;
  date: string;
  type: 'Major' | 'Regional' | 'National Holiday' | 'Religious';
  significance: string;
  description: string;
  rituals: string[];
  regionalVariations?: string[];
  mythologyBackground?: string;
  culturalImportance: string;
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
        date: "Apr 30, 2025",
        type: "Major",
        significance: "Most auspicious day for donations - eternal returns",
        description: "Akshaya Tritiya, meaning 'never diminishing third', is one of the most auspicious days in the Hindu calendar when any good deed performed yields eternal benefits.",
        rituals: ["Worship of Lord Vishnu and Goddess Lakshmi", "Gold and grain purchases", "Sacred bath in holy rivers", "Charity and donations"],
        regionalVariations: ["Bihar/Jharkhand: Ganga Aarti ceremonies", "Gujarat: Dhokla and Thepla preparation", "Tamil Nadu: Lord Ganesha puja"],
        mythologyBackground: "On this day, Lord Krishna provided Draupadi with the Akshaya Patra (inexhaustible vessel). It's also when Ved Vyasa began dictating the Mahabharata to Lord Ganesha.",
        culturalImportance: "Traditional day for new ventures, marriages, and major purchases. Farmers begin harvest preparations and traders start new business ventures.",
        givingTraditions: ["Food donation (Annadaan)", "Gold and clothes donation", "Water distribution"]
      },
      {
        name: "Rama Navami",
        date: "Apr 6, 2025",
        type: "Major",
        significance: "Birth of Lord Rama (7th incarnation of Vishnu)",
        description: "Rama Navami celebrates the birth of Lord Rama, the seventh avatar of Vishnu, marking the victory of good over evil and the importance of dharma in life.",
        rituals: ["Kalyanam ceremony (wedding reenactment)", "Rama katha recitation", "Bhajan and kirtan", "Fast breaking with prasadam"],
        regionalVariations: ["Ayodhya: Grand processions and fireworks", "South India: Kalyanotsavam wedding ceremonies", "West Bengal: Rama-Sita wedding celebrations"],
        mythologyBackground: "Lord Rama was born to King Dasharatha and Queen Kausalya in Ayodhya during Chaitra Shukla Navami, fulfilling the divine purpose of establishing dharma.",
        culturalImportance: "Symbolizes the ideal of righteous living, devotion, and moral conduct. Teaches values of truth, duty, and honor.",
        givingTraditions: ["Community feasts", "Charitable activities", "Temple donations"]
      },
      {
        name: "Baisakhi",
        date: "Apr 13, 2025",
        type: "Major",
        significance: "Punjabi New Year, harvest festival",
        description: "Baisakhi marks the Punjabi New Year and celebrates the harvest season, particularly significant for the Sikh community as it commemorates the formation of Khalsa.",
        rituals: ["Gurdwara prayers and Ardas", "Bhangra and Gidda folk dances", "Nagar Kirtan processions", "Community feasts (Langar)"],
        regionalVariations: ["Punjab: Wheat harvest celebrations", "Kashmir: Known as Baisakhi Mela", "Himachal Pradesh: Traditional fairs and competitions"],
        mythologyBackground: "In 1699, Guru Gobind Singh established the Khalsa on this day, baptizing the first five Sikhs (Panj Pyare) at Anandpur Sahib.",
        culturalImportance: "Represents new beginnings, community solidarity, and the spirit of sharing. Central to Punjabi agricultural and cultural identity.",
        givingTraditions: ["Langar (community kitchen)", "Food distribution", "Helping farmers"]
      },
      {
        name: "Good Friday",
        date: "Apr 14, 2025",
        type: "National Holiday",
        significance: "Christian observance of Jesus's crucifixion",
        description: "Good Friday commemorates the crucifixion of Jesus Christ and his death at Calvary, observed as a day of penance, fasting, and prayer by Christians worldwide.",
        rituals: ["Stations of the Cross", "Veneration of the Cross", "Passion readings", "Fasting and prayer"],
        regionalVariations: ["Goa: Elaborate processions and passion plays", "Kerala: Traditional Pesaha meal", "Northeast India: Community prayer services"],
        mythologyBackground: "Jesus Christ was crucified on this day, bearing the sins of humanity. His sacrifice is believed to have redeemed mankind.",
        culturalImportance: "Emphasizes themes of sacrifice, love, forgiveness, and redemption. A solemn day of reflection and spiritual preparation.",
        givingTraditions: ["Charity to poor", "Food distribution", "Hospital visits"]
      },
      {
        name: "Hanuman Jayanti",
        date: "Apr 15, 2025",
        type: "Major",
        significance: "Birth of Lord Hanuman",
        description: "Hanuman Jayanti celebrates the birth of Lord Hanuman, the devoted follower of Lord Rama, symbolizing strength, courage, and unwavering devotion.",
        rituals: ["Hanuman Chalisa recitation", "Orange/red cloth offerings", "Strength competitions", "Prasadam distribution"],
        regionalVariations: ["Maharashtra: Massive processions and athletics", "South India: Temple festivals and cultural programs", "Delhi: Hanuman temple visits"],
        mythologyBackground: "Son of Vayu (wind god) and Anjana, Hanuman was blessed with immense strength and played a crucial role in the Ramayana.",
        culturalImportance: "Represents devotion, celibacy, strength, and service. Inspires courage and protection from evil forces.",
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
        date: "May 12, 2025",
        type: "Major",
        significance: "Birth of Gautama Buddha",
        description: "Buddha Purnima commemorates the birth, enlightenment, and death of Gautama Buddha, the founder of Buddhism, celebrated on the full moon day of Vaisakha.",
        rituals: ["Meditation and prayer", "Dana (charitable giving)", "Dhamma study", "Bodhi tree worship"],
        regionalVariations: ["Bodh Gaya: Grand celebrations at Mahabodhi Temple", "Ladakh: Monastery festivals and processions", "Maharashtra: Deekshabhoomi gatherings"],
        mythologyBackground: "Prince Siddhartha was born in Lumbini, attained enlightenment under the Bodhi tree, and achieved Parinirvana - all said to have occurred on full moon days.",
        culturalImportance: "Represents wisdom, compassion, and the path to liberation from suffering. Central to Buddhist philosophy worldwide.",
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
        date: "Jun 29, 2025",
        type: "Major",
        significance: "Lord Jagannath's chariot festival (Puri, Odisha)",
        description: "Rath Yatra is the grand chariot festival of Lord Jagannath, where the deities are taken out in massive wooden chariots from the main temple to Gundicha Temple.",
        rituals: ["Chariot pulling ceremony", "Puri pilgrimage", "Prasadam distribution", "Devotional singing"],
        regionalVariations: ["Puri: Original and grandest celebration", "Ahmedabad: Large processions", "London: International celebrations"],
        mythologyBackground: "Lord Jagannath, along with siblings Balabhadra and Subhadra, annually visits their aunt's temple, symbolizing the divine journey accessible to all devotees.",
        culturalImportance: "Demonstrates unity as people from all backgrounds pull the chariots together. Represents the Lord's accessibility to all devotees.",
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
        date: "Jul 13, 2025",
        type: "Major",
        significance: "Honoring spiritual and academic teachers",
        description: "Guru Purnima honors the spiritual and academic gurus who illuminate the path of knowledge and wisdom.",
        rituals: ["Guru worship", "Dakshina offering", "Scripture study", "Meditation"],
        regionalVariations: ["All regions: Guru reverence ceremonies"],
        culturalImportance: "Emphasizes the importance of knowledge, respect for teachers, and spiritual guidance.",
        givingTraditions: ["Dakshina to gurus", "Educational donations", "Book distribution"]
      },
      {
        name: "Eid ul-Adha",
        date: "Jul 16, 2025",
        type: "Major",
        significance: "Islamic festival of sacrifice",
        description: "Eid ul-Adha commemorates Prophet Ibrahim's willingness to sacrifice his son as an act of obedience to Allah.",
        rituals: ["Qurbani (animal sacrifice)", "Special prayers", "Feast preparation", "Charity giving"],
        regionalVariations: ["Kashmir: Traditional Wazwan feast", "Kerala: Moplah community celebrations"],
        culturalImportance: "Represents devotion, sacrifice, and sharing with the less fortunate. Central to Islamic values of compassion.",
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
        date: "Aug 15, 2025",
        type: "National Holiday",
        significance: "India's Independence",
        description: "India's Independence Day commemorates the nation's freedom from British colonial rule on August 15, 1947.",
        rituals: ["Flag hoisting", "National anthem", "Patriotic songs", "Cultural programs"],
        culturalImportance: "Celebrates freedom, unity, and national pride.",
        givingTraditions: ["Patriotic service", "Community development", "Veterans support"]
      },
      {
        name: "Raksha Bandhan",
        date: "Aug 9, 2025",
        type: "Major",
        significance: "Celebration of sibling bonds",
        description: "Raksha Bandhan celebrates the bond between brothers and sisters, where sisters tie protective threads (rakhi) on their brothers' wrists.",
        rituals: ["Rakhi tying ceremony", "Gift exchange", "Sweet sharing", "Protection vows"],
        culturalImportance: "Strengthens family bonds and emphasizes the duty of protection.",
        givingTraditions: ["Gift exchange", "Family donations", "Protecting the vulnerable"]
      },
      {
        name: "Janmashtami",
        date: "Aug 16, 2025",
        type: "Major",
        significance: "Birth of Lord Krishna",
        description: "Janmashtami celebrates the birth of Lord Krishna, the eighth avatar of Vishnu, known for his teachings in the Bhagavad Gita.",
        rituals: ["Midnight celebrations", "Krishna jhula", "Dahi handi", "Bhajan singing"],
        culturalImportance: "Celebrates divine love, dharma, and the victory of good over evil.",
        givingTraditions: ["Feeding children", "Cow protection", "Temple offerings"]
      },
      {
        name: "Onam",
        date: "Aug 29, 2025",
        type: "Regional",
        significance: "Kerala harvest festival (10-day celebration)",
        description: "Onam is Kerala's harvest festival celebrating the return of the benevolent King Mahabali.",
        rituals: ["Pookalam (flower carpet)", "Sadhya feast", "Boat races", "Traditional dances"],
        culturalImportance: "Represents unity, prosperity, and cultural heritage of Kerala.",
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
        date: "Aug 27, 2025",
        type: "Major",
        significance: "Birth of Lord Ganesha (10-day festival)",
        description: "Ganesh Chaturthi celebrates the birth of Lord Ganesha, the remover of obstacles and patron of arts and sciences.",
        rituals: ["Ganesha idol installation", "Daily prayers", "Modak offerings", "Visarjan procession"],
        culturalImportance: "Celebrates new beginnings, wisdom, and the removal of obstacles.",
        givingTraditions: ["Modak distribution", "Community service", "Environmental protection"]
      },
      {
        name: "Navratri",
        date: "Sep 29, 2025",
        type: "Major",
        significance: "9-day worship of Goddess Durga",
        description: "Navratri honors the nine forms of Goddess Durga, celebrating feminine divine power and the victory of good over evil.",
        rituals: ["Garba dancing", "Dandiya Raas", "Fasting", "Goddess worship"],
        culturalImportance: "Celebrates divine feminine power, strength, and cultural unity.",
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
        date: "Oct 2, 2025",
        type: "National Holiday",
        significance: "Mahatma Gandhi's birthday",
        description: "Gandhi Jayanti commemorates the birth of Mahatma Gandhi, the father of the nation and champion of non-violence.",
        rituals: ["Prayer meetings", "Community service", "Cleanliness drives", "Peace marches"],
        culturalImportance: "Promotes values of truth, non-violence, and social service.",
        givingTraditions: ["Swachh Bharat activities", "Non-violence promotion", "Rural development"]
      },
      {
        name: "Dussehra",
        date: "Oct 8, 2025", 
        type: "Major",
        significance: "Victory of Lord Rama over Ravana",
        description: "Dussehra celebrates the victory of good over evil, marking Lord Rama's triumph over the demon king Ravana.",
        rituals: ["Ravana effigy burning", "Ram Lila performances", "Weapon worship", "Processions"],
        culturalImportance: "Symbolizes the eternal battle between righteousness and evil.",
        givingTraditions: ["Good over evil celebration", "Community feasts", "Weapon worship donations"]
      },
      {
        name: "Sharad Purnima",
        date: "Oct 17, 2025",
        type: "Major",
        significance: "Full moon worship of Chandra Dev",
        description: "Sharad Purnima is celebrated on the full moon night when the moon is believed to be at its most beautiful and healing.",
        rituals: ["Moon gazing", "Kheer preparation", "Night prayers", "Outdoor celebrations"],
        culturalImportance: "Celebrates natural beauty and the connection between celestial bodies and human life.",
        givingTraditions: ["Kheer distribution", "Moon worship offerings", "Night charity"]
      },
      {
        name: "Karva Chauth",
        date: "Oct 20, 2025",
        type: "Regional",
        significance: "Married women's fasting for husbands",
        description: "Karva Chauth is observed by married women who fast from sunrise to moonrise for their husband's longevity and well-being.",
        rituals: ["Day-long fasting", "Moon sighting", "Karva decoration", "Mehendi application"],
        culturalImportance: "Celebrates marital love and the sacred bond between husband and wife.",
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
        date: "Nov 1, 2025",
        type: "Major",
        significance: "Festival of lights (5-day celebration)",
        description: "Diwali, the festival of lights, celebrates the victory of light over darkness and good over evil. It's the most widely celebrated Hindu festival, marking Lord Rama's return to Ayodhya.",
        rituals: ["Diyas and candle lighting", "Lakshmi puja", "Rangoli creation", "Fireworks and crackers", "Sweet sharing"],
        regionalVariations: ["North India: Rama's return celebration", "South India: Krishna's victory over Narakasura", "West India: New Year festivities", "Bengal: Kali Puja"],
        mythologyBackground: "Celebrates Lord Rama's return to Ayodhya after 14 years of exile and his victory over Ravana. Also marks Krishna's defeat of demon Narakasura.",
        culturalImportance: "Symbolizes the triumph of knowledge over ignorance, hope over despair. Traditional time for new beginnings, cleaning homes, and strengthening family bonds.",
        givingTraditions: ["Lakshmi puja donations", "Lighting for poor", "Sweet distribution"]
      },
      {
        name: "Govardhan Puja",
        date: "Nov 2, 2025",
        type: "Major",
        significance: "Day after Diwali - Krishna worship",
        description: "Govardhan Puja commemorates Lord Krishna's lifting of Govardhan hill to protect villagers.",
        rituals: ["Annakut offerings", "Cow worship", "Food mountain", "Parikrama"],
        culturalImportance: "Celebrates divine protection and environmental consciousness.",
        givingTraditions: ["Annakut offerings", "Cow protection", "Mountain of food sharing"]
      },
      {
        name: "Bhai Dooj",
        date: "Nov 3, 2025",
        type: "Major",
        significance: "Brother-sister celebration",
        description: "Bhai Dooj celebrates the special bond between brothers and sisters.",
        rituals: ["Tilaka ceremony", "Prayer rituals", "Gift exchange", "Family meals"],
        culturalImportance: "Strengthens sibling relationships and family bonds.",
        givingTraditions: ["Sibling gift exchange", "Family welfare", "Sister protection vows"]
      },
      {
        name: "Guru Nanak Jayanti",
        date: "Nov 5, 2025",
        type: "Major",
        significance: "Birth of Guru Nanak (Sikh festival)",
        description: "Guru Nanak Jayanti celebrates the birth of the founder of Sikhism.",
        rituals: ["Gurdwara prayers", "Langar service", "Processions", "Kirtan"],
        culturalImportance: "Promotes equality, service, and devotion.",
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
        date: "Dec 25, 2025",
        type: "National Holiday",
        significance: "Birth of Jesus Christ",
        description: "Christmas celebrates the birth of Jesus Christ and is a time of joy, giving, and family gatherings.",
        rituals: ["Church services", "Gift giving", "Christmas carols", "Family feasts"],
        culturalImportance: "Promotes love, compassion, and goodwill towards all.",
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
        date: "Jan 1, 2026",
        type: "National Holiday",
        significance: "Gregorian New Year",
        description: "New Year's Day marks the beginning of the calendar year with celebrations worldwide.",
        rituals: ["Midnight celebrations", "Fireworks", "Resolution making", "Party gatherings"],
        culturalImportance: "Represents new beginnings and fresh starts.",
        givingTraditions: ["New year resolutions for giving", "Fresh start donations", "Community welfare"]
      },
      {
        name: "Lohri",
        date: "Jan 13, 2026",
        type: "Regional",
        significance: "Punjabi harvest festival",
        description: "Lohri celebrates the harvest season and end of winter in Punjab.",
        rituals: ["Bonfire lighting", "Folk dancing", "Harvest songs", "Til-gur sharing"],
        culturalImportance: "Celebrates agricultural prosperity and community bonding.",
        givingTraditions: ["Bonfire sharing", "Harvest distribution", "Rural support"]
      },
      {
        name: "Makar Sankranti",
        date: "Jan 14, 2026",
        type: "Major",
        significance: "Sun's transit into Capricorn",
        description: "Makar Sankranti marks the sun's transition, celebrated with kite flying and harvests.",
        rituals: ["Kite flying", "Holy river baths", "Til-gud sweets", "Harvest prayers"],
        culturalImportance: "Celebrates the victory of light over darkness and seasonal transitions.",
        givingTraditions: ["Til-gud distribution", "Kite festival charity", "Winter clothing donation"]
      },
      {
        name: "Pongal",
        date: "Jan 15, 2026",
        type: "Regional",
        significance: "Tamil harvest festival",
        description: "Pongal is Tamil Nadu's harvest festival thanking nature and cattle.",
        rituals: ["Rice boiling ceremony", "Cattle decoration", "Rangoli making", "Traditional cooking"],
        culturalImportance: "Celebrates agricultural abundance and gratitude to nature.",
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
        date: "Feb 2, 2026",
        type: "Major",
        significance: "Worship of Goddess Saraswati, spring arrival",
        description: "Vasant Panchami honors Goddess Saraswati and celebrates the arrival of spring.",
        rituals: ["Saraswati puja", "Book worship", "Yellow clothing", "Cultural programs"],
        culturalImportance: "Celebrates knowledge, arts, and the beauty of spring season.",
        givingTraditions: ["Educational donations", "Book distribution", "Student support"]
      },
      {
        name: "Maha Shivratri",
        date: "Feb 26, 2026",
        type: "Major",
        significance: "Great night of Lord Shiva",
        description: "Maha Shivratri is the great night of Lord Shiva, observed with night-long vigils.",
        rituals: ["Night vigil", "Shiva worship", "Fasting", "Abhishek ceremonies"],
        culturalImportance: "Represents spiritual awakening and devotion to Lord Shiva.",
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
        date: "Mar 3, 2026",
        type: "Major",
        significance: "Festival of colors",
        description: "Holi celebrates the victory of good over evil and the arrival of spring with colors and joy.",
        rituals: ["Color throwing", "Bonfire lighting", "Dancing and singing", "Sweet sharing"],
        culturalImportance: "Promotes unity, forgiveness, and the joy of spring season.",
        givingTraditions: ["Color sharing", "Community celebration", "Forgiveness and unity"]
      },
      {
        name: "Hindu New Year",
        date: "Mar 30, 2026",
        type: "Major",
        significance: "Chaitra Shukla Pratipada, Vikram Samvat 2083",
        description: "Hindu New Year marks the beginning of the Vikram Samvat calendar year.",
        rituals: ["Temple prayers", "House cleaning", "New year resolutions", "Family gatherings"],
        culturalImportance: "Celebrates new beginnings and spiritual renewal.",
        givingTraditions: ["New year charitable resolutions", "Fresh start donations", "Temple offerings"]
      },
      {
        name: "Ugadi/Gudi Padwa",
        date: "Mar 30, 2026",
        type: "Regional",
        significance: "New Year for Telugu, Marathi states",
        description: "Ugadi and Gudi Padwa celebrate the New Year in Andhra Pradesh, Telangana, and Maharashtra.",
        rituals: ["Gudi flag hoisting", "Neem-jaggery tasting", "Rangoli making", "Special prayers"],
        culturalImportance: "Celebrates regional cultural identity and new year hopes.",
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

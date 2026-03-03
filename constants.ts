
import { Article, ArticleCategory, Product, Spotlight } from './types';

export const HERO_ARTICLES: Article[] = [
  {
    id: 'hero-1',
    title: "The Future Starts Here: Visiting Roland’s Radical New Headquarters",
    category: ArticleCategory.FEATURES,
    image: "https://images.unsplash.com/photo-1511671782779-c97d3d27a1d4?auto=format&fit=crop&q=80&w=1000",
    excerpt: "Roland unveiled its new global headquarters and we were there to see it. A deep dive into the innovation lab reshaping music.",
    author: "Attack Team",
    date: "Jan 28, 2026"
  },
  {
    id: 'hero-2',
    title: "The Best Gear of the Year 2025",
    category: ArticleCategory.REVIEWS,
    image: "https://images.unsplash.com/photo-1511671782779-c97d3d27a1d4?auto=format&fit=crop&q=80&w=1000",
    excerpt: "2025 saw a lot of amazing tech hit the shelves. From grooveboxes to AI-driven DAWs, here are our picks for the absolute best.",
    author: "Tech Ed",
    date: "Dec 30, 2025"
  }
];

export const LATEST_NEWS: Article[] = [
  {
    id: 'news-1',
    title: "Catch Kobosil, Shlømo, Klofama & more At Sound Waves Winter Edition",
    category: ArticleCategory.NEWS,
    image: "https://images.unsplash.com/photo-1511671782779-c97d3d27a1d4?auto=format&fit=crop&q=80&w=1000",
    excerpt: "Klofama, blk., Kobosil, Shlømo, and more, lead a heavyweight techno bill at Pavilhão Carlos Lopes."
  },
  {
    id: 'news-2',
    title: "Manifest Audio Unleash Major Update: New Devices, V2 Overhauls",
    category: ArticleCategory.NEWS,
    image: "https://images.unsplash.com/photo-1511671782779-c97d3d27a1d4?auto=format&fit=crop&q=80&w=1000",
    excerpt: "Manifest Audio have released their most expansive update yet, introducing two brand-new Max for Live devices."
  },
  {
    id: 'news-3',
    title: "Start FL Studio Projects In Your Browser With New Web Beta",
    category: ArticleCategory.NEWS,
    image: "https://images.unsplash.com/photo-1511671782779-c97d3d27a1d4?auto=format&fit=crop&q=80&w=1000",
    excerpt: "FL Studio becomes the first major DAW to launch a browser-based version, enabling users to start creating instantly."
  },
  {
    id: 'news-4',
    title: "CRSSD Festival Unveils Full Spring 2026 Lineup",
    category: ArticleCategory.NEWS,
    image: "https://images.unsplash.com/photo-1511671782779-c97d3d27a1d4?auto=format&fit=crop&q=80&w=1000",
    excerpt: "Spring 2026 edition of CRSSD festival to bring eclectic mix of techno, house, indie-electronic acts to San Diego."
  }
];

export const ARCHIVE_ARTICLES: Article[] = [
  {
    id: 'arch-1',
    title: "Native Instruments Enters Preliminary Insolvency Proceedings",
    category: ArticleCategory.NEWS,
    image: "https://images.unsplash.com/photo-1511671782779-c97d3d27a1d4?auto=format&fit=crop&q=80&w=1000",
    excerpt: "The legacy firm’s future is very much in the balance as restructuring begins."
  },
  {
    id: 'arch-2',
    title: "Akai Launches New Flagship MPC – The MPC XL",
    category: ArticleCategory.NEWS,
    image: "https://images.unsplash.com/photo-1511671782779-c97d3d27a1d4?auto=format&fit=crop&q=80&w=1000",
    excerpt: "Akai Professional has released the MPC XL, a new flagship MPC featuring an upgraded processor, advanced pad technology, and extended I/O."
  },
  {
    id: 'arch-3',
    title: "Manifest Audio Unleash Free Synth: Tactum",
    category: ArticleCategory.NEWS,
    image: "https://images.unsplash.com/photo-1511671782779-c97d3d27a1d4?auto=format&fit=crop&q=80&w=1000",
    excerpt: "Manifest Audio have just released Tactum, a new Max for Live monosynth that builds its identity around controlled randomness."
  },
  {
    id: 'arch-4',
    title: "Floorplan Step Up For New fabric Records Mix",
    category: ArticleCategory.NEWS,
    image: "https://images.unsplash.com/photo-1511671782779-c97d3d27a1d4?auto=format&fit=crop&q=80&w=1000",
    excerpt: "The full 60-minute compilation, fabric presents Floorplan, is now available on digital, CD, and vinyl formats."
  },
  {
    id: 'arch-5',
    title: "Ableton Launches End-Of-Year Sale Across Software, Hardware & Packs",
    category: ArticleCategory.NEWS,
    image: "https://images.unsplash.com/photo-1511671782779-c97d3d27a1d4?auto=format&fit=crop&q=80&w=1000",
    excerpt: "Live 12, Push 3, Ableton Move, and Packs discounted through December 2 – Live 12.3 update to follow."
  },
  {
    id: 'arch-6',
    title: "Time’s Running Out To Get Eventide’s Temperance Lite Plugin For Free",
    category: ArticleCategory.NEWS,
    image: "https://images.unsplash.com/photo-1511671782779-c97d3d27a1d4?auto=format&fit=crop&q=80&w=1000",
    excerpt: "Free plugin introduces groundbreaking pitch-controlled resonances, available through December 31, 2025."
  },
  {
    id: 'arch-7',
    title: "WAVS Launches New Desktop App That Syncs With DAW Playhead, BPM & Key",
    category: ArticleCategory.NEWS,
    image: "https://images.unsplash.com/photo-1511671782779-c97d3d27a1d4?auto=format&fit=crop&q=80&w=1000",
    excerpt: "The new standalone app lets producers audition WAVS samples in sync with their DAW, modifying the tempo and key to match."
  },
  {
    id: 'arch-8',
    title: "Splice Integration and Stem Seperation Arrive in Ableton Live 12.3 Beta",
    category: ArticleCategory.NEWS,
    image: "https://images.unsplash.com/photo-1511671782779-c97d3d27a1d4?auto=format&fit=crop&q=80&w=1000",
    excerpt: "Live 12.3 introduces real-time stem separation and direct Splice integration, expanding audio manipulation capabilities inside the DAW."
  },
  {
    id: 'arch-9',
    title: "Manifest Audio Deliver 12 Potent New MIDI Tools In MIDI Toolset 003",
    category: ArticleCategory.NEWS,
    image: "https://images.unsplash.com/photo-1511671782779-c97d3d27a1d4?auto=format&fit=crop&q=80&w=1000",
    excerpt: "Manifest Audio’s MIDI Toolset 003 expands the creative options available in Live 12 with a powerful collection of four MIDI generators."
  },
  {
    id: 'arch-10',
    title: "Cyava’s Signature Groove Driving Tech-House Forward",
    category: ArticleCategory.NEWS,
    image: "https://images.unsplash.com/photo-1511671782779-c97d3d27a1d4?auto=format&fit=crop&q=80&w=1000",
    excerpt: "Italian producer‑DJ Cyava scales up from national underground circuits to internationally recognised venues and label partnerships."
  },
  {
    id: 'arch-11',
    title: "Freenzy Music Expands Global Presence with Latin-Tech House Fusion",
    category: ArticleCategory.NEWS,
    image: "https://images.unsplash.com/photo-1511671782779-c97d3d27a1d4?auto=format&fit=crop&q=80&w=1000",
    excerpt: "Brazilian producer’s rise continues with chart success, international tours, and new label venture."
  },
  {
    id: 'arch-12',
    title: "Sennheiser In Trouble: What Is Price Fixing?",
    category: ArticleCategory.NEWS,
    image: "https://images.unsplash.com/photo-1511671782779-c97d3d27a1d4?auto=format&fit=crop&q=80&w=1000",
    excerpt: "Headphones manufacturer Sennheiser is the latest company to get busted for price fixing. What is it and how does it keep prices artificially high?"
  }
];

export const FEATURES_LIST: Article[] = [
    {
      id: 'feat-1',
      title: "Inside The Studio: Four Tet",
      category: ArticleCategory.FEATURES,
      image: "https://images.unsplash.com/photo-1511671782779-c97d3d27a1d4?auto=format&fit=crop&q=80&w=1000",
      excerpt: "Kieran Hebden opens up about his creative process, his favorite gear, and how he constructs his intricate soundscapes."
    },
    {
      id: 'feat-2',
      title: "The History of Acid House",
      category: ArticleCategory.FEATURES,
      image: "https://images.unsplash.com/photo-1511671782779-c97d3d27a1d4?auto=format&fit=crop&q=80&w=1000",
      excerpt: "Tracing the origins of the squelchy 303 sound from Chicago to the UK rave scene and beyond."
    },
    {
      id: 'feat-3',
      title: "Mastering for Vinyl in the Digital Age",
      category: ArticleCategory.FEATURES,
      image: "https://images.unsplash.com/photo-1511671782779-c97d3d27a1d4?auto=format&fit=crop&q=80&w=1000",
      excerpt: "Experts weigh in on the challenges and nuances of preparing digital mixes for wax."
    },
    {
      id: 'feat-4',
      title: "Underground Berlin: Beyond Berghain",
      category: ArticleCategory.FEATURES,
      image: "https://images.unsplash.com/photo-1511671782779-c97d3d27a1d4?auto=format&fit=crop&q=80&w=1000",
      excerpt: "A guide to the smaller, intimate venues keeping the spirit of Berlin's techno scene alive."
    }
];

export const ALL_FEATURES = [
  ...FEATURES_LIST,
  {
    id: 'feat-5',
    title: "Deconstructed: Floating Points",
    category: ArticleCategory.FEATURES,
    image: "https://images.unsplash.com/photo-1511671782779-c97d3d27a1d4?auto=format&fit=crop&q=80&w=1000",
    excerpt: "We analyze the neuroscience-backed production techniques of Sam Shepherd."
  },
  {
    id: 'feat-6',
    title: "The Art of the Remix: Andrew Weatherall",
    category: ArticleCategory.FEATURES,
    image: "https://images.unsplash.com/photo-1511671782779-c97d3d27a1d4?auto=format&fit=crop&q=80&w=1000",
    excerpt: "Looking back at the Guv'nor's most transformative studio moments."
  },
  {
    id: 'feat-7',
    title: "Synth Secrets: The Prophet 5",
    category: ArticleCategory.FEATURES,
    image: "https://images.unsplash.com/photo-1511671782779-c97d3d27a1d4?auto=format&fit=crop&q=80&w=1000",
    excerpt: "Why Dave Smith's masterpiece remains the polysynth to beat."
  },
  {
    id: 'feat-8',
    title: "My Studio: Kelly Lee Owens",
    category: ArticleCategory.FEATURES,
    image: "https://images.unsplash.com/photo-1511671782779-c97d3d27a1d4?auto=format&fit=crop&q=80&w=1000",
    excerpt: "The Welsh producer invites us into her London creative space."
  }
];

export const INTERVIEW_ARTICLES: Article[] = [
  {
    id: 'int-1',
    title: "Alex Farell – \"People Just Hop On Trends\"",
    category: "Q&A",
    image: "https://images.unsplash.com/photo-1511671782779-c97d3d27a1d4?auto=format&fit=crop&q=80&w=1000",
    excerpt: "With plenty of love going out to Enrico Sangiuliano, we put rising hard-techno phenomenon Alex Farell through our revamped Q&A."
  },
  {
    id: 'int-2',
    title: "Chloe Battelle – \"Proggy House Really Gets The Crowds Going\"",
    category: "Q&A",
    image: "https://images.unsplash.com/photo-1511671782779-c97d3d27a1d4?auto=format&fit=crop&q=80&w=1000",
    excerpt: "We caught up with Chloe Battelle and asked her to talk us through her Top Tracks. If you’re crate digging, this is for you."
  },
  {
    id: 'int-3',
    title: "Vocana – \"A New Streaming Service Challenging Spotify\"",
    category: "Interview",
    image: "https://images.unsplash.com/photo-1511671782779-c97d3d27a1d4?auto=format&fit=crop&q=80&w=1000",
    excerpt: "Vocana is a new streaming service with the goal of putting artists first. We spoke with president Neil Sheehan."
  },
  {
    id: 'int-4',
    title: "Atsushi Hoshiai – \"The Man Behind The TR-909\"",
    category: "Interview",
    image: "https://images.unsplash.com/photo-1511671782779-c97d3d27a1d4?auto=format&fit=crop&q=80&w=1000",
    excerpt: "We sit down with the legendary engineer to discuss the creation of one of the most iconic drum machines in history."
  }
];

export const ALL_INTERVIEWS = [
  ...INTERVIEW_ARTICLES,
  {
    id: 'int-5',
    title: "Jeff Mills – \"Silence is an Instrument\"",
    category: "Interview",
    image: "https://images.unsplash.com/photo-1511671782779-c97d3d27a1d4?auto=format&fit=crop&q=80&w=1000",
    excerpt: "The Wizard discusses his cinematic approach to techno and the importance of space."
  },
  {
    id: 'int-6',
    title: "Honey Dijon – \"House Music is a Feeling\"",
    category: "Interview",
    image: "https://images.unsplash.com/photo-1511671782779-c97d3d27a1d4?auto=format&fit=crop&q=80&w=1000",
    excerpt: "From Chicago to Berlin, Honey Dijon talks about carrying the torch of queer black culture."
  }
];

export const SPOTLIGHT_ARTISTS: Spotlight[] = [
  {
    id: 'spot-1',
    name: "Featured Artist",
    image: "https://images.unsplash.com/photo-1598387993441-a364f854c3e1?q=80&w=800&auto=format&fit=crop",
    link: "https://www.instagram.com/p/DTgudTKjCpw/?utm_source=ig_web_copy_link&igsh=MzRlODBiNWFlZA==",
    description: "Discovering new sonic territories in the underground."
  },
  {
    id: 'spot-2',
    name: "Featured Artist",
    image: "https://images.unsplash.com/photo-1571266028243-371695039980?q=80&w=800&auto=format&fit=crop",
    link: "https://www.instagram.com/p/DS-mw4eAXFM/?utm_source=ig_web_copy_link",
    description: "Redefining rhythm and texture for the modern floor."
  },
  {
    id: 'spot-3',
    name: "Featured Artist",
    image: "https://images.unsplash.com/photo-1514525253440-b393452e8d26?q=80&w=800&auto=format&fit=crop",
    link: "https://www.instagram.com/p/DS5de7bASWA/?utm_source=ig_web_copy_link&igsh=MzRlODBiNWFlZA==",
    description: "A fresh perspective on ambient and experimental works."
  }
];

export const ALL_SPOTLIGHTS = [
  ...SPOTLIGHT_ARTISTS,
  {
    id: 'spot-4',
    name: "Featured Artist",
    image: "https://images.unsplash.com/photo-1493225255756-d9584f8606e9?q=80&w=800&auto=format&fit=crop",
    link: "#",
    description: "Raw analog textures meeting digital precision."
  },
  {
    id: 'spot-5',
    name: "Featured Artist",
    image: "https://images.unsplash.com/photo-1511671782779-c97d3d27a1d4?q=80&w=800&auto=format&fit=crop",
    link: "#",
    description: "The new wave of breakbeat science."
  },
  {
    id: 'spot-6',
    name: "Featured Artist",
    image: "https://images.unsplash.com/photo-1470225620780-dba8ba36b745?q=80&w=800&auto=format&fit=crop",
    link: "#",
    description: "Hypnotic grooves for deep listening."
  }
];

export const TECHNIQUE_ARTICLES: Article[] = [
  {
    id: 'tech-1',
    title: "Versatile 80s Synth Keys",
    category: "Synth Secrets",
    image: "https://images.unsplash.com/photo-1511671782779-c97d3d27a1d4?auto=format&fit=crop&q=80&w=1000",
    excerpt: "Today’s patch is remarkable not for complexity – it’s very simple – but for ridiculous versatility."
  },
  {
    id: 'tech-2',
    title: "Phased Techno Bass",
    category: "Synth Secrets",
    image: "https://images.unsplash.com/photo-1511671782779-c97d3d27a1d4?auto=format&fit=crop&q=80&w=1000",
    excerpt: "Learn how to make a driving hypnotic bass patch using u-he’s Diva. Essential for modern techno production."
  },
  {
    id: 'tech-3',
    title: "Beat Dissected: Disclosure: ‘Never Enough’",
    category: "Beat Dissected",
    image: "https://images.unsplash.com/photo-1511671782779-c97d3d27a1d4?auto=format&fit=crop&q=80&w=1000",
    excerpt: "We break down the drum programming behind one of Disclosure's grooviest tracks."
  }
];

export const STORE_PRODUCTS: Product[] = [
  {
    id: 'prod-1',
    title: "The Secrets Book Bundle",
    description: "Get 2 best-selling music production books. Buy more, spend less.",
    image: "https://images.unsplash.com/photo-1511671782779-c97d3d27a1d4?auto=format&fit=crop&q=80&w=1000",
    price: 49.99,
    url: "#"
  },
  {
    id: 'prod-2',
    title: "The Secrets of Techno",
    description: "The definitive guide to making techno. From rumble kicks to hypnotic leads.",
    image: "https://images.unsplash.com/photo-1511671782779-c97d3d27a1d4?auto=format&fit=crop&q=80&w=1000",
    price: 29.99,
    url: "#"
  },
  {
    id: 'prod-3',
    title: "Max for Live: Knob Studio",
    description: "Dynamic waveform manipulation and parameter mapping capabilities.",
    image: "https://images.unsplash.com/photo-1511671782779-c97d3d27a1d4?auto=format&fit=crop&q=80&w=1000",
    price: 19.99,
    url: "#"
  },
  {
    id: 'prod-4',
    title: "Refraction – Sample Pack",
    description: "Techno sounds for the Elektron Analog Rytm.",
    image: "https://images.unsplash.com/photo-1511671782779-c97d3d27a1d4?auto=format&fit=crop&q=80&w=1000",
    price: 14.99,
    url: "#"
  }
];

export const ALL_PRODUCTS = [
  ...STORE_PRODUCTS,
  {
    id: 'prod-5',
    title: "The Producer's Manual",
    description: "All the skills you need to get pro-sounding mixes.",
    image: "https://images.unsplash.com/photo-1511671782779-c97d3d27a1d4?auto=format&fit=crop&q=80&w=1000",
    price: 34.99,
    url: "#"
  },
  {
    id: 'prod-6',
    title: "Attack Hoodie - Black",
    description: "Heavyweight cotton hoodie with embroidered logo.",
    image: "https://images.unsplash.com/photo-1556821840-3a63f95609a7?q=80&w=800&auto=format&fit=crop", // Placeholder
    price: 59.99,
    url: "#"
  }
];

export const VIDEOS = {
  featured: {
    id: 'feat-1',
    title: "VeeQué Grooves and Ambience in The ECHO ROOMS",
    subtitle: "A balls-to-the-wall set from the American-Aussie duo",
    image: "https://img.youtube.com/vi/Kw49lIyutG4/maxresdefault.jpg",
    link: "https://youtu.be/Kw49lIyutG4?si=HDDlc6es9QfRqSIQ",
    label: "ECHO ROOMS London"
  },
  latest: [
    {
      id: 'vid-1',
      title: "Skantia in The ECHO ROOMS | Dance Macabre Takeover",
      subtitle: "A no-frills set from the bass veteran",
      image: "https://images.unsplash.com/photo-1511671782779-c97d3d27a1d4?auto=format&fit=crop&q=80&w=1000",
      label: "ECHO ROOMS"
    },
    {
      id: 'vid-2',
      title: "The Cover Mix: Interplanetary Criminal",
      subtitle: "Interplanetary Criminal marks his appearance on our cover with a sweat-soaked return.",
      image: "https://images.unsplash.com/photo-1511671782779-c97d3d27a1d4?auto=format&fit=crop&q=80&w=1000",
      label: "Music"
    },
    {
      id: 'vid-3',
      title: "Theo Parrish in The ECHO ROOMS Bali",
      subtitle: "The Detroit house maestro marked the first-ever ECHO ROOMS Bali with a three-hour set.",
      image: "https://images.unsplash.com/photo-1511671782779-c97d3d27a1d4?auto=format&fit=crop&q=80&w=1000",
      label: "ECHO ROOMS"
    }
  ]
};

export const VIDEO_PLAYLISTS = {
  echoRooms: [
    VIDEOS.latest[0],
    VIDEOS.latest[2],
    {
      id: 'vr-1',
      title: "Ciel in The ECHO ROOMS London",
      subtitle: "Eclectic breaks and textures from the Toronto native.",
      image: "https://images.unsplash.com/photo-1511671782779-c97d3d27a1d4?auto=format&fit=crop&q=80&w=1000",
      label: "ECHO ROOMS"
    },
    {
      id: 'vr-2',
      title: "Priori Live in The ECHO ROOMS Montreal",
      subtitle: "Deep, dubby excursions from the NAFF boss.",
      image: "https://images.unsplash.com/photo-1511671782779-c97d3d27a1d4?auto=format&fit=crop&q=80&w=1000",
      label: "ECHO ROOMS"
    }
  ],
  liveStreams: [
    VIDEOS.latest[1],
    {
      id: 'vl-1',
      title: "Live from Movement Detroit 2025",
      subtitle: "Direct from the underground stage.",
      image: "https://images.unsplash.com/photo-1511671782779-c97d3d27a1d4?auto=format&fit=crop&q=80&w=1000",
      label: "Live Stream"
    },
    {
      id: 'vl-2',
      title: "Hör Berlin Takeover: Special Guest",
      subtitle: "The bathroom sessions continue.",
      image: "https://images.unsplash.com/photo-1511671782779-c97d3d27a1d4?auto=format&fit=crop&q=80&w=1000",
      label: "Live Stream"
    }
  ],
  series: [
    {
      id: 'vs-1',
      title: "Against The Clock: Fred Again..",
      subtitle: "Can he build a track in 10 minutes?",
      image: "https://images.unsplash.com/photo-1511671782779-c97d3d27a1d4?auto=format&fit=crop&q=80&w=1000",
      label: "Series"
    },
    {
      id: 'vs-2',
      title: "My Studio: Four Tet",
      subtitle: "An in-depth tour of his new setup.",
      image: "https://images.unsplash.com/photo-1511671782779-c97d3d27a1d4?auto=format&fit=crop&q=80&w=1000",
      label: "Series"
    }
  ]
}

export const NAV_LINKS = [
  { name: 'News', href: '#news-section' },
  { name: 'Features', href: '#features-section' },
  { name: 'Spotlights', href: '#spotlight-section' },
  { name: 'Interviews', href: '#interviews-section' },
  { 
    name: 'Video', 
    href: '#video-section',
    dropdown: [
      { name: 'Echo Rooms', route: 'video-archive' },
      { name: 'Live Streams', route: 'video-archive' },
      { name: 'Series', route: 'video-archive' }
    ]
  },
  { name: 'Store', href: '#store-section', highlight: true },
];

export const INITIAL_EDITORS_PICKS: Article[] = [
  {
    id: 'ep-1',
    title: "The State of Techno 2026",
    category: "Editorial",
    image: "https://images.unsplash.com/photo-1574169208507-84376144848b?q=80&w=1200&auto=format&fit=crop",
    excerpt: "We explore the underground movements reshaping the global soundscape, from Berlin basements to Detroit warehouses.",
  },
  {
    id: 'ep-2',
    title: "Modular Synthesis: A Beginner's Guide",
    category: "Technique",
    image: "https://images.unsplash.com/photo-1594623125033-99c52803252d?q=80&w=1200&auto=format&fit=crop",
    excerpt: "Everything you need to know to start your journey into the world of eurorack and beyond.",
  },
  {
    id: 'ep-3',
    title: "The Return of Vinyl: Why Wax is Winning",
    category: "Features",
    image: "https://images.unsplash.com/photo-1603048588665-791ca8aea617?q=80&w=1200&auto=format&fit=crop",
    excerpt: "Sales are at an all-time high. We talk to pressing plants and collectors about the physical media boom.",
  },
  {
    id: 'ep-4',
    title: "Inside the Studio with Peggy Gou",
    category: "Interview",
    image: "https://images.unsplash.com/photo-1514525253440-b393452e8d26?q=80&w=1200&auto=format&fit=crop",
    excerpt: "The global superstar breaks down her production process and her favorite vintage synths.",
  },
  {
    id: 'ep-5',
    title: "Top 10 Plugins for 2026",
    category: "Reviews",
    image: "https://images.unsplash.com/photo-1558403194-611308249627?q=80&w=1200&auto=format&fit=crop",
    excerpt: "From AI-assisted mixing to granular synthesis, these are the tools you need in your DAW this year.",
  }
];
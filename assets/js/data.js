/**
 * BlueCurrent – Structured Marine Data Catalog
 * Powers dynamic Service Details, Blog Details, Destination Switcher,
 * Home 2 Sport Spotlights, and 404 Route Finder without page bloat.
 */

window.BC_DATA = {
  activities: {
    "scuba-diving": {
      id: "scuba-diving",
      title: "Deep Reef Scuba Expedition",
      eyebrow: "PADI 5-Star Guided Dive",
      tagline: "Descend along living coral walls and sunlit pelagic drop-offs with small-group marine biologist guides.",
      image: "assets/img/scuba-07.jpg",
      secondaryImage: "assets/img/reef-09.jpg",
      badge: "18m – 30m Depth",
      duration: "4.5 Hours (2 Tank Dives)",
      price: "$145 / guest",
      rating: "4.9 (840+ Dives)",
      waterTemp: "26°C / 79°F",
      visibility: "28m Clear",
      groupRatio: "Max 4 Divers : 1 Guide",
      summary: "Designed for both Open Water certified explorers and Discover Scuba newcomers on separate mooring lines, our flagship reef expedition explores protected hard-coral canyons, sea fan gardens, and resident reef shark cleaning stations.",
      highlights: [
        "Two guided boat dives at pristine outer-archipelago walls",
        "Freshly serviced AquaLung balanced regulators & integrated dive computers",
        "Marine naturalist species briefing before splash-in",
        "Surface interval tropical fruit, hydration & shaded sun-deck lounge"
      ],
      itinerary: [
        { time: "07:45", title: "Marina Pier 4 Check-In & Gear Sizing", desc: "Individual wetsuit, BCD, and fin fitting plus digital dive medical check." },
        { time: "08:20", title: "Catamaran Transit & Site Briefing", desc: "25-minute scenic cruise to Outer Coral Ridge with current, hand-signal, and ecology briefing." },
        { time: "09:00", title: "Dive 1: Cathedral Reef Wall", desc: "45-minute guided drift along vibrant anthias clouds, green turtles, and soft coral fans." },
        { time: "10:15", title: "Surface Interval & Reef Debrief", desc: "Fresh fruit, herbal tea, marine wildlife logbook signing, and tank swap." },
        { time: "11:00", title: "Dive 2: Turquoise Sand Gardens", desc: "Shallow sunlit exploration ideal for underwater photography and buoyancy mastery." }
      ],
      levels: [
        { level: "Beginner (Discover Scuba)", req: "No license required • Swim 200m", depth: "Max 12m • 2:1 Ratio", desc: "Includes confined lagoon skill check before guided shallow coral tour." },
        { level: "Intermediate (Open Water)", req: "PADI OW / SSI Equivalent", depth: "Max 18m • 4:1 Ratio", desc: "Two full reef wall dives with buoyancy feedback and marine wildlife spotting." },
        { level: "Advanced Explorer", req: "AOW / Enriched Air Nitrox", depth: "Max 30m • 4:1 Ratio", desc: "Outer pelagic drop-off currents, swim-through arches, and free Nitrox 32%." }
      ],
      schedules: [
        { window: "Morning Tide Launch", time: "07:45 – 12:15", note: "Peak sunlight penetration & calmest surface glass" },
        { window: "Afternoon Drift Window", time: "13:15 – 17:30", note: "Vibrant golden-hour reef activity & pelagic feeding" },
        { window: "Private Charter Dive", time: "Flexible Custom Slot", note: "Dedicated captain, dive master & custom reef selection" }
      ],
      equipment: [
        "3mm or 5mm sanitized thermal wetsuit & boots",
        "AquaLung regulator with octopus & pressure gauge",
        "Wrist dive computer with Nitrox compatibility",
        "Low-volume anti-fog tempered glass mask & split fins",
        "12L aluminum tank, weight belt & surface marker buoy (SMB)"
      ],
      safety: [
        "DAN Emergency Oxygen & automated marine defibrillator on every vessel",
        "Dual-frequency VHF radio & GPS satellite transponder beacon",
        "Minimum 4:1 diver-to-instructor supervision ratio enforced strictly",
        "Pre-dive regulator bench check and reef-safe buoyancy brief"
      ]
    },
    "sea-kayaking": {
      id: "sea-kayaking",
      title: "Coastal Sea Cave Kayaking",
      eyebrow: "Guided Coastal Touring",
      tagline: "Glide silently past towering limestone headlands, hidden tidal arches, and emerald sea caves.",
      image: "assets/img/kayak-09.jpg",
      secondaryImage: "assets/img/catamaran-10.jpg",
      badge: "8.5 km Route",
      duration: "3.5 Hours Guided Paddle",
      price: "$92 / guest",
      rating: "4.9 (610+ Paddles)",
      waterTemp: "25°C / 77°F",
      visibility: "18m Lagoon",
      groupRatio: "Max 6 Kayaks : 1 Guide",
      summary: "Navigate sheltered coastal channels in lightweight touring sea kayaks crafted for effortless tracking. Mid-route, anchor on a secluded white-pebble cove for guided reef snorkelling and shoreline hydration.",
      highlights: [
        "Access narrow sea arches and glowing grottoes unreachable by motor vessels",
        "Featherlight carbon-shaft touring paddles & ergonomic padded backrests",
        "Midway secluded beach landing with snorkel stop included",
        "Waterproof dry-bags provided for cameras and personal essentials"
      ],
      itinerary: [
        { time: "08:00", title: "Shoreline Paddle Clinic", desc: "Forward sweep, rudder turns, and comfortable posture fitting on calm harbor flats." },
        { time: "08:30", title: "Basalt Headland Traverse", desc: "Paddle north beneath sculpted cliffs observing coastal ospreys and eagle rays." },
        { time: "09:45", title: "Emerald Arch & Sea Cave Entry", desc: "Time the swell window to enter the echoing sunlit turquoise cavern." },
        { time: "10:30", title: "Hidden Cove Snorkel Break", desc: "Land kayaks on soft sand for chilled electrolytes and 30-minute reef swim." },
        { time: "11:30", title: "Tailwind Harbor Return", desc: "Ride gentle sea breeze swells back to Marina Cove Pier 4." }
      ],
      levels: [
        { level: "Beginner (Calm Lagoon)", req: "No prior kayaking needed", depth: "5 km Sheltered Route", desc: "Stable tandem touring kayaks with relaxed pace and frequent photo stops." },
        { level: "Intermediate Coastal", req: "Basic comfort in mild chop", depth: "8.5 km Headland Route", desc: "Single ruddered touring kayaks navigating open reef passages." },
        { level: "Advanced Endurance", req: "Wet-exit & self-rescue briefed", depth: "16 km Full Archipelago", desc: "Full-day expedition crossing open channels with island lunch." }
      ],
      schedules: [
        { window: "Dawn Glass Expedition", time: "07:00 – 10:30", note: "Mirror-flat water before trade winds build" },
        { window: "Midday Cavern Light", time: "10:45 – 14:15", note: "Overhead sunbeams light up underwater cave floors" },
        { window: "Sunset Bioluminescence", time: "17:30 – 20:30", note: "Twilight return over glowing plankton waters" }
      ],
      equipment: [
        "Tandem or single composite touring sea kayak with rudder",
        "Featherlight carbon-fiber touring paddle & splash skirt",
        "ISO-certified low-profile marine PFD buoyancy vest",
        "20L roll-top waterproof dry-bag & snorkel mask set",
        "Long-sleeve UPF 50+ sun protection rashguard"
      ],
      safety: [
        "Lead guide carries marine VHF, flare kit & tow-line rescue belt",
        "Real-time tide & wind-gust monitoring prior to cave entry",
        "Mandatory PFD fit check and capsize recovery overview",
        "Support RIB safety boat on standby for outer channel crossings"
      ]
    },
    "surfing": {
      id: "surfing",
      title: "Dawn Patrol Surf Coaching",
      eyebrow: "ISA Accredited Surf School",
      tagline: "Dial in wave reading, effortless pop-ups, and clean rail carves on uncrowded coastal reef and sand breaks.",
      image: "assets/img/surf-06.jpg",
      secondaryImage: "assets/img/surfbeach-04.jpg",
      badge: "1.2m – 2.2m Swell",
      duration: "3 Hours Water + Video",
      price: "$110 / guest",
      rating: "4.8 (920+ Sessions)",
      waterTemp: "24°C / 75°F",
      visibility: "Offshore Winds",
      groupRatio: "Max 3 Surfers : 1 Coach",
      summary: "Whether standing up on your very first clean green face or refining bottom-turns and cutbacks, our ISA-certified surf coaches match your ability to the day's cleanest tidal sandbar or outer point break.",
      highlights: [
        "Curated board quiver: soft-top longboards, epoxy fishes, performance shortboards",
        "In-water real-time positioning & wave selection coaching",
        "Post-session waterproof video clip review for rapid stance breakthroughs",
        "Boat shuttle option to uncrowded outer reef point breaks"
      ],
      itinerary: [
        { time: "06:30", title: "Swell Read & Beach Warm-Up", desc: "Analyze channel rips, peak geometry, and pop-up biomechanics on sand." },
        { time: "07:00", title: "Session 1: Channel Entry & Catching", desc: "75 minutes of guided paddling and priority coaching in glassy morning lines." },
        { time: "08:15", title: "Hydration & Stance Adjustment", desc: "Quick beach check-in reviewing shoulder rotation and foot placement." },
        { time: "08:35", title: "Session 2: Line Carving & Trim", desc: "60 minutes focusing on angling down the wave face and speed generation." },
        { time: "09:35", title: "Video Replay & Quiver Match", desc: "Tablet clip breakdown with coffee and custom board size notes." }
      ],
      levels: [
        { level: "Beginner (Whitewater to Green)", req: "Confident swimmer", depth: "Waist-Chest High", desc: "Learn paddle balance, turtle rolls, and clean pop-ups in soft rolling surf." },
        { level: "Intermediate (Lineup Builder)", req: "Independent pop-up", depth: "Shoulder-High Reef", desc: "Master timing angled takeoffs, trim speed, and forehand/backhand turns." },
        { level: "Advanced Performance", req: "Confident in overhead swell", depth: "Outer Point Break", desc: "Video-analyzed barrel positioning, rail-to-rail transitions, and snap timing." }
      ],
      schedules: [
        { window: "First Light Dawn Patrol", time: "06:30 – 09:30", note: "Cleanest glassy conditions & lowest lineup crowd" },
        { window: "Mid-Tide Push", time: "10:00 – 13:00", note: "Ideal shaping tide on sandbar beach break" },
        { window: "Golden Glass Session", time: "15:30 – 18:30", note: "Warm afternoon light with diminishing sea breeze" }
      ],
      equipment: [
        "Custom surfboard matched to height, weight & wave condition",
        "Urethane competition ankle leash & fresh tropical surf wax",
        "2mm spring wetsuit or UV-shielded surf rashguard",
        "Zinc mineral reef-safe face stick & bootie option for reef breaks"
      ],
      safety: [
        "All coaches hold Surf Life Saving Bronze Medallion & First Aid",
        "Clear rip-current entry/exit landmark briefing before paddling out",
        "Strict lineup etiquette & board-spacing guidance",
        "Beachside trauma kit, rescue torpedo buoy & shaded hydration station"
      ]
    },
    "catamaran-sailing": {
      id: "catamaran-sailing",
      title: "Archipelago Catamaran Sail",
      eyebrow: "Offshore Wind & Lagoon Charter",
      tagline: "Harness steady trade winds aboard a twin-hull sailing catamaran with offshore reef stops and helm time.",
      image: "assets/img/catamaran-11.jpg",
      secondaryImage: "assets/img/reef-10.jpg",
      badge: "14 – 18 Knot Winds",
      duration: "5.5 Hours Day Voyage",
      price: "$165 / guest",
      rating: "5.0 (540+ Voyages)",
      waterTemp: "26°C / 79°F",
      visibility: "30m Open Blue",
      groupRatio: "Max 10 Guests : 2 Crew",
      summary: "Set sail aboard our sleek 44-foot ocean catamaran. Guests can lounge across the bow trampolines watching spinner dolphins or step up to the twin helm stations to learn sail trim, tacking, and coastal chart navigation.",
      highlights: [
        "Hands-on sail trimming & helm steering experience with licensed skipper",
        "Two anchored coral-lagoon swim & snorkel stops included",
        "Fresh coastal lunch spread prepared aboard with chilled refreshments",
        "Stand-up paddleboards and reef fins carried on deck"
      ],
      itinerary: [
        { time: "10:00", title: "Marina Boarding & Safety Walk", desc: "Meet Captain Liam, stow gear, and review deck lines and rigging basics." },
        { time: "10:30", title: "Hoist Main & Trade Wind Reach", desc: "Cut engines as wind fills sails toward the outer Emerald Atoll." },
        { time: "12:15", title: "Atoll Lagoon Anchor & Snorkel", desc: "Dive off the sugar-sand bar or paddleboard above coral bommies." },
        { time: "13:30", title: "Galley Coastal Lunch", desc: "Grilled catch, citrus salads, fresh sourdough, and iced botanical infusions." },
        { time: "14:45", title: "Broad Reach Sunset Return", desc: "Catch afternoon trade gusts flying back into Marina Cove." }
      ],
      levels: [
        { level: "Leisure Explorer", req: "All ages welcome", depth: "Relaxed Lounge Sail", desc: "Enjoy front-net lounging, reef swimming, and scenic coastal cruising." },
        { level: "Active Deck Crew", req: "Curiosity to learn sailing", depth: "Hands-On Rigging", desc: "Work winches, practice tacking & gybing, and helm under supervision." },
        { level: "Coastal Skipper Clinic", req: "Basic RYA/ASA familiarity", depth: "Navigation & Trim", desc: "Multi-hour offshore passagemaking, chart plotting, and spinnaker trim." }
      ],
      schedules: [
        { window: "Full-Day Atoll Sail", time: "10:00 – 15:30", note: "Includes lunch & two reef lagoon anchorages" },
        { window: "Golden Horizon Sunset", time: "16:15 – 19:15", note: "Vibrant twilight sails with coastal tapas & acoustic chill" },
        { window: "Private Island Day Charter", time: "Custom 7-Hour Route", note: "Exclusive vessel booking for up to 12 guests" }
      ],
      equipment: [
        "Inflatable auto-harness offshore PFDs for adults & children",
        "Snorkelling masks, fins & 2 touring SUP boards aboard",
        "Bow shade awning, freshwater deck shower & Bluetooth acoustics",
        "Binoculars, marine charts & polarized sun protection gear"
      ],
      safety: [
        "RYA Yachtmaster Offshore certified captain & trained deckhand",
        "EPIRB satellite distress beacon, AIS radar & life raft inspected quarterly",
        "Jackstays & non-skid deck mats along every gunwale",
        "Full weather-window flexibility with instant free rescheduling"
      ]
    },
    "coral-snorkelling": {
      id: "coral-snorkelling",
      title: "Turtle Sanctuary Snorkel Safari",
      eyebrow: "Family & Reef Ecology Tour",
      tagline: "Float effortlessly over sunlit coral gardens alongside resident green sea turtles and kaleidoscopic reef fish.",
      image: "assets/img/reef-11.jpg",
      secondaryImage: "assets/img/scuba-08.jpg",
      badge: "2m – 8m Shallow Reef",
      duration: "3 Hours Guided Safari",
      price: "$78 / guest",
      rating: "4.9 (1,120+ Guests)",
      waterTemp: "27°C / 80°F",
      visibility: "25m Crystal",
      groupRatio: "Max 6 Guests : 1 Naturalist",
      summary: "Perfect for families, first-timers, and underwater nature lovers, this low-impact guided snorkel visits sheltered seagrass meadows and shallow staghorn coral nurseries brimming with sea turtles and butterflyfish.",
      highlights: [
        "Led by certified marine biologists who identify species in real time",
        "Optional flotation noodles & dry-top anti-splash snorkels",
        "Strict eco-distancing protocol protecting sea turtles and coral heads",
        "Complimentary digital underwater photo album shared post-trip"
      ],
      itinerary: [
        { time: "09:00", title: "Mask Fitting & Dry-Top Demo", desc: "Anti-fog lens prep and relaxed breathing coaching before boarding." },
        { time: "09:25", title: "Turtle Seagrass Meadow Stop", desc: "Quietly drift above grazing green sea turtles in waist-to-chest clarity." },
        { time: "10:30", title: "Hot Ginger Tea & Reef Talk", desc: "Warm towel, electrolyte refresh, and coral ecology insights aboard." },
        { time: "10:50", title: "Staghorn Coral Amphitheater", desc: "Glide past parrotfish, anemone clownfish, and giant clams." },
        { time: "11:50", title: "Harbor Return & Photo Sync", desc: "Freshwater rinse at Marina Base plus gallery link sent to your inbox." }
      ],
      levels: [
        { level: "First-Time Floating", req: "Basic water comfort", depth: "Calm 2m – 4m Cove", desc: "High-buoyancy vests & guided surface float ring available anytime." },
        { level: "Confident Swimmer", req: "Comfortable swimming", depth: "3m – 8m Coral Shelf", desc: "Free surface exploration and optional shallow duck-dive guidance." },
        { level: "Eco Photography Track", req: "Good fin control", depth: "Reef Edge 8m", desc: "Small dedicated group pacing for natural-light underwater framing." }
      ],
      schedules: [
        { window: "Morning Sunbeam Safari", time: "09:00 – 12:00", note: "Highest underwater color vibrancy & gentle tide" },
        { window: "Afternoon Family Drift", time: "13:30 – 16:30", note: "Warmest afternoon sea temperature & active reef grazing" },
        { window: "Private Family Boat", time: "Custom 3-Hour Window", note: "Tailored pace for kids, grandparents & milestone trips" }
      ],
      equipment: [
        "Dry-top purge valve snorkel & tempered panoramic mask",
        "Soft-pocket travel fins & UV thermal Lycra skin",
        "Optional high-visibility snorkel vest & prescription mask lenses",
        "Complimentary reef-safe biodegradable mineral sunscreen"
      ],
      safety: [
        "Constant visual surface lookout by vessel captain & in-water guide",
        "Zero-touch marine wildlife policy enforced on every stop",
        "Lifesaving ring, first aid, and fresh drinking water aboard",
        "Calm sheltered bays selected daily based on swell direction"
      ]
    },
    "freediving": {
      id: "freediving",
      title: "Blue Water Freediving & Bioluminescence",
      eyebrow: "Specialized Breath & Night Tours",
      tagline: "Experience pure silent depth on a single breath by day, or paddle glowing neon-blue currents after dusk.",
      image: "assets/img/freedive-04.jpg",
      secondaryImage: "assets/img/kayak-10.jpg",
      badge: "Breathwork & Night Glow",
      duration: "3.5 Hours Clinic / Tour",
      price: "$135 / guest",
      rating: "4.9 (390+ Sessions)",
      waterTemp: "26°C / 79°F",
      visibility: "30m Vertical",
      groupRatio: "Max 3 Divers : 1 Instructor",
      summary: "Bridging meditative coastal breathwork with hydrodynamic underwater freedom. Learn CO2 relaxation tables and clean duck-dives by day—or book our evening bioluminescent reef glide when micro-plankton illuminate every movement.",
      highlights: [
        "AIDA / PADI Freediver breathing physiology & Frenzel equalization drills",
        "Long-blade carbon fins & streamlined low-volume freedive masks",
        "Strict one-up, one-down buddy safety protocol on line dives",
        "Optional twilight add-on: glowing bioluminescent lagoon immersion"
      ],
      itinerary: [
        { time: "08:30", title: "Diaphragmatic Breathwork Lab", desc: "Shoreline relaxation drills lowering heart rate and expanding breath comfort." },
        { time: "09:15", title: "Static Float & Equalization", desc: "Calm surface relaxation checks and smooth ear-clearing mechanics." },
        { time: "09:55", title: "Blue Line Descent Session", desc: "Alternating buddy dives along counter-weighted vertical line to 10–20m." },
        { time: "11:10", title: "Fun Reef Glide & Streamlining", desc: "Effortless natural-light swim along sandy canyons without bubbles." },
        { time: "11:55", title: "Debrief & Recovery Nutrition", desc: "Warm hydration and breath-hold progression blueprint." }
      ],
      levels: [
        { level: "Intro Breath & Shallow Glide", req: "Comfortable swimmer", depth: "Max 10m Buoy Line", desc: "Focus on calm mindset, floating recovery, and graceful 5–8m dives." },
        { level: "Certified Freediver", req: "AIDA 2 / PADI Freediver", depth: "12m – 24m Line", desc: "Refined Frenzel equalization, freefall posture, and buddy rescue drills." },
        { level: "Night Bioluminescence Paddle", req: "No freediving required", depth: "Surface Lagoon Tour", desc: "Evening kayak & snorkel over shimmering nocturnal dinoflagellate blooms." }
      ],
      schedules: [
        { window: "Morning Calm Depth Clinic", time: "08:30 – 12:00", note: "Zero current slack-tide window over blue drop-off" },
        { window: "New Moon Bioluminescence", time: "19:00 – 21:45", note: "Dark-sky nights maximizing natural aqua plankton glow" }
      ],
      equipment: [
        "Open-cell flexible freedive wetsuit & rubber weight belt",
        "Long carbon/fiberglass freedive fins & micro-volume mask",
        "Safety buoy, dive line, lanyard & rescue float",
        "LED night marker beacons for bioluminescence tours"
      ],
      safety: [
        "100% buddy-paired surface supervision with active safety lanyard",
        "Mandatory recovery-breath coaching before every single ascent",
        "Instructor certified in Freedive Blackout Rescue & Oxygen Delivery",
        "Conservative depth progression prioritizing comfort over numbers"
      ]
    }
  },

  destinations: {
    "azure-atoll": {
      name: "Azure Coral Atoll",
      region: "Outer Barrier • 25 min Boat",
      image: "assets/img/reef-12.jpg",
      visibility: "30m Crystal Blue",
      season: "March – November",
      wildlife: "Reef Manta, Anthias, Green Turtles",
      sports: "Scuba Diving, Catamaran Sailing, Freediving",
      desc: "Ringed by white sandbars and plunging 40-meter coral walls, Azure Atoll delivers calm inner-lagoon teaching flats and exhilarating outer-wall drift dives."
    },
    "basalt-cliffs": {
      name: "Basalt Sea Cliffs & Caves",
      region: "North Coast • 10 min Launch",
      image: "assets/img/kayak-11.jpg",
      visibility: "20m Emerald Aqua",
      season: "Year-Round Sheltered",
      wildlife: "Eagle Rays, Coastal Osprey, Reef Octopus",
      sports: "Sea Kayaking, Cave Snorkelling, Bioluminescence",
      desc: "Volcanic headlands carved into echoing coastal arches create glassy morning channels ideal for touring kayaks and twilight bioluminescent paddles."
    },
    "emerald-point": {
      name: "Emerald Point Reef Break",
      region: "South Bay • Boat or Beach",
      image: "assets/img/surf-07.jpg",
      visibility: "1.5m – 2.5m Clean Swell",
      season: "April – October Groundswells",
      wildlife: "Spinner Dolphins, Pelagic Seabirds",
      sports: "Surf Coaching, Foil Surfing, Open Sailing",
      desc: "Consistent offshore morning breezes groom peeling turquoise walls that break cleanly across deep channels, offering forgiving takeoffs and long rides."
    },
    "turtle-lagoon": {
      name: "Sanctuary Seagrass Lagoon",
      region: "Inner Cove • 8 min Shuttle",
      image: "assets/img/catamaran-12.jpg",
      visibility: "24m Warm Shallows",
      season: "All Seasons • Family Friendly",
      wildlife: "Green & Hawksbill Turtles, Parrotfish",
      sports: "Family Snorkelling, Beginner Kayak, Discover Scuba",
      desc: "Protected by an outer natural breakwater, this warm shallow sanctuary welcomes families, young swimmers, and first-time divers year-round."
    }
  },

  articles: {
    "emerald-trench": {
      id: "emerald-trench",
      title: "Crossing the Emerald Trench: 48 Hours by Sea Kayak",
      subtitle: "How tidal timing, featherlight carbon paddles, and coastal camp craft turned a 28km sea-cliff passage into our cleanest expedition yet.",
      category: "Adventure Stories",
      date: "November 18, 2026",
      readTime: "6 min read",
      image: "assets/img/kayak-12.jpg",
      inlineImage: "assets/img/catamaran-13.jpg",
      author: {
        name: "Liam Gallagher",
        role: "Chief Expedition Skipper & Kayak Guide",
        avatar: "assets/img/crew-liam.jpg",
        bio: "With 6,400+ nautical miles charted along tropical archipelagos and rocky Atlantic headlands, Liam leads BlueCurrent's multi-day kayak and catamaran operations."
      },
      location: "Basalt Headland to Emerald Cove",
      conditions: "11 kt SE Wind • 25°C Water • 0.8m Swell",
      wildlife: "Spotted Eagle Rays & Pod of 14 Spinner Dolphins",
      gearUsed: "Composite Touring Kayaks, Carbon Paddles, VHF Marine Handheld",
      takeaways: [
        "Time headland crossings 90 minutes before slack high tide to avoid opposing chop.",
        "Pack heavy dry-bags low behind the cockpit seat to sharpen secondary stability.",
        "Keep a 2-boat sightline rule whenever paddling along echoing sea cave entrances."
      ],
      paragraphs: [
        "Before dawn painted the limestone headlands pale coral, our four composite kayaks slipped noiselessly off the Marina Cove slipway. At 05:45, the sea channel feels less like open water and more like liquid glass—mirroring stars fading into cobalt light.",
        "Crossing the Emerald Trench demands respect for two forces: tidal acceleration through narrow rock narrows and mid-morning thermal winds. Rather than fighting midday gusts, our expedition cadence prioritizes early efficiency—covering 65% of daily mileage before 10:30.",
        "As the sun cleared the eastern ridge, the dark water directly beneath our bows fractured into glowing turquoise clarity. Twenty feet down, sandy ripples framed scattered coral heads where a trio of eagle rays glided effortlessly against the current.",
        "By noon, we timed the gentle surge into Cathedral Cave—a 40-meter sea-carved arch whose submerged floor acts like a natural prism. Watching light bounce off cavern walls while floating silently in a kayak remains one of coastal travel's purest privileges."
      ],
      quote: "In a kayak, speed matters far less than rhythm. Match your stroke to the cadence of the swell, and the coastline opens doors no motorboat can ever approach."
    },
    "pelagic-currents": {
      id: "pelagic-currents",
      title: "Reading Living Reef Currents: Inside Our Outer Wall Dives",
      subtitle: "Why gentle drift currents nourish the world's richest coral walls—and how neutral buoyancy turns moving water into effortless flight.",
      category: "Ocean Exploration",
      date: "November 06, 2026",
      readTime: "7 min read",
      image: "assets/img/scuba-09.jpg",
      inlineImage: "assets/img/reef-13.jpg",
      author: {
        name: "Dr. Maya Lin",
        role: "Lead Marine Biologist & PADI Master Instructor",
        avatar: "assets/img/crew-maya.jpg",
        bio: "Former reef ecology researcher with over 3,200 logged dives, Maya heads BlueCurrent's reef conservation curriculum and PADI 5-Star training programs."
      },
      location: "Outer Azure Atoll Wall",
      conditions: "0.7 kt Drift • 26°C Water • 29m Visibility",
      wildlife: "Cloud of Lyretail Anthias, Reef Manta & Hawksbill Turtle",
      gearUsed: "Balanced Regulator, 3mm Thermal Suit, Nitrox 32% & SMB",
      takeaways: [
        "Relaxed breathing rhythm trims air consumption by nearly 25% on drift walls.",
        "Hover one meter above coral fans—never kick downward near delicate gorgonians.",
        "Use reef topography eddies whenever pausing to frame macro underwater photos."
      ],
      paragraphs: [
        "New divers often feel apprehensive when hearing the phrase 'drift dive.' Yet once you drop beside an outer barrier wall moving at half a knot, the experience feels remarkably like flying silently beside a living vertical forest.",
        "Nutrient-rich upwelling currents bathe outer reef ridges in microscopic plankton, sparking an explosion of color: dense clouds of orange anthias darting above staghorn clusters while silver trevally patrol the deep cobalt edge.",
        "At BlueCurrent, we teach buoyancy through breath awareness before fin power. Small lung-volume adjustments gently lift or lower a diver over coral contours without touching a single reef organism or stirring seabed sediment.",
        "Our latest quarterly transect along Azure Atoll recorded an 18% rebound in juvenile coral recruitment—proof that responsible, small-group marine tourism directly funds stronger local reef protection."
      ],
      quote: "The healthiest coral gardens always live where ocean currents bring fresh energy—learn to move with the tide rather than against it."
    },
    "dawn-surf-reading": {
      id: "dawn-surf-reading",
      title: "5 Signs of a Clean Wave Before You Even Paddle Out",
      subtitle: "Stop guessing in the parking lot: learn how swell period, wind angle, and channel color unlock longer, cleaner rides.",
      category: "Water Sports Tips",
      date: "October 24, 2026",
      readTime: "5 min read",
      image: "assets/img/surfbeach-05.jpg",
      inlineImage: "assets/img/surf-08.jpg",
      author: {
        name: "Mateo Rivera",
        role: "ISA Head Surf Coach",
        avatar: "assets/img/mateo.jpg",
        bio: "Former regional longboard finalist and ISA Level 2 surf coach specializing in rapid pop-up biomechanics and coastal wave-reading clinics."
      },
      location: "Emerald Point & North Sandbar",
      conditions: "14s Swell Period • Light Offshore • 1.6m Face",
      wildlife: "Early-Morning Bottlenose Dolphins",
      gearUsed: "7'2\" Performance Egg & 6'0\" Quad Fish",
      takeaways: [
        "Longer swell periods (12s+) produce thicker, cleaner walls even at moderate wave height.",
        "Look for darker smooth water strips without whitewater—that's your express paddle channel.",
        "Watch three full wave sets (about 8 minutes) on the sand before choosing your entry line."
      ],
      paragraphs: [
        "Ninety percent of frustrating surf sessions begin before a surfer's feet even touch saltwater. Rushing straight into choppy whitewater burns shoulder stamina and puts you in the wrong spot when clean set waves arrive.",
        "Take eight quiet minutes on the dune or boat deck first. Watch the horizon line: a wave with a long 13-to-16 second period travels as an organized, deep-water energy band that peaks steeply with smooth shoulders rather than closing out all at once.",
        "Next, locate the channel—a slightly darker, calmer ribbon of water returning seaward alongside the breaking peak. Paddling out through that natural conveyor saves half your energy and keeps you clear of incoming riders.",
        "Finally, align yourself with two shoreline landmarks (a headland pine and a pier marker) so lateral drift never silently carries you out of the prime takeoff zone."
      ],
      quote: "Great surfers don't paddle harder than everyone else—they read the ocean ten minutes earlier and sit five meters closer to the peak."
    },
    "reef-safe-expeditions": {
      id: "reef-safe-expeditions",
      title: "Why Mineral Sun Care & Buoyancy Discipline Save Coral Nurseries",
      subtitle: "Practical micro-habits every snorkeller, surfer, and diver can adopt today to keep coastal ecosystems thriving for decades.",
      category: "Travel Guides",
      date: "October 11, 2026",
      readTime: "5 min read",
      image: "assets/img/reef-14.jpg",
      inlineImage: "assets/img/scuba-10.jpg",
      author: {
        name: "Aisha Patel",
        role: "Freediving & Reef Naturalist Guide",
        avatar: "assets/img/aisha.jpg",
        bio: "Certified AIDA freediving instructor and Green Fins reef ambassador guiding BlueCurrent's snorkel and eco-awareness excursions."
      },
      location: "Sanctuary Seagrass Lagoon",
      conditions: "27°C Water • 25m Visibility • Zero Wind",
      wildlife: "Green Sea Turtles & Staghorn Corals",
      gearUsed: "UPF 50+ Rashguards, Mineral Zinc Stick, Dry-Top Snorkel",
      takeaways: [
        "Switch from chemical oxybenzone lotions to long-sleeve UPF 50+ surf & dive shirts.",
        "Keep fins tilted upward when pausing over shallow reefs—never stand on submerged rock.",
        "Give grazing sea turtles at least 3 meters of space and clear vertical access to breathe."
      ],
      paragraphs: [
        "Every drop of chemical sunscreen rinsed off in a crowded lagoon adds stress to microscopic zooxanthellae algae living inside reef-building corals. Fortunately, protecting both your skin and the ocean is effortless once you adjust your packing list.",
        "Instead of slathering cream across shoulders and backs, start with lightweight UPF 50+ Lycra rashguards or thin neoprene tops. They block 98% of UV rays all morning without washing off—and feel noticeably cooler out in sea breezes.",
        "In shallow water, awareness extends to fin tips. Most accidental coral contact happens not from malicious touching, but from vertical bicycle-kicking while adjusting a leaky mask. Simply roll gently onto your back in deeper channel sand before clearing lenses.",
        "At BlueCurrent, every boat carries complimentary biodegradable zinc balm and reef-safe mask defogger so sustainable choices happen automatically."
      ],
      quote: "Leave nothing behind in the lagoon except gentle bubbles and clean wake—and bring home memories that never cost the reef its color."
    },
    "catamaran-trade-winds": {
      id: "catamaran-trade-winds",
      title: "Harnessing Trade Winds: Sailing the Outer Archipelago Route",
      subtitle: "Inside a twin-hull sailing passage combining silent wind propulsion, solar cabin power, and secluded coral sandbars.",
      category: "Travel Guides",
      date: "September 28, 2026",
      readTime: "6 min read",
      image: "assets/img/catamaran-14.jpg",
      inlineImage: "assets/img/catamaran-15.jpg",
      author: {
        name: "Liam Gallagher",
        role: "Chief Expedition Skipper & Kayak Guide",
        avatar: "assets/img/crew-liam.jpg",
        bio: "With 6,400+ nautical miles charted along tropical archipelagos and rocky Atlantic headlands, Liam leads BlueCurrent's multi-day kayak and catamaran operations."
      },
      location: "Marina Cove to Outer Barrier",
      conditions: "15 kt Trade Breeze • Clear Skies • 26°C",
      wildlife: "Flying Fish & Spinner Dolphins",
      gearUsed: "44ft Solar Catamaran, Polarized Deck Optics, Paddleboards",
      takeaways: [
        "Beam-reaching across 14–18 knot breezes offers the fastest, smoothest catamaran ride.",
        "Drop anchor strictly in bright white sand patches to leave seagrass meadows intact.",
        "Bring polarized amber-tint sunglasses to spot shallow coral reefs from the bow deck."
      ],
      paragraphs: [
        "The magic moment on any sailing passage arrives thirty minutes outside harbor markers, when diesel purr cuts to dead silence and twin hulls accelerate cleanly on wind power alone.",
        "Our solar-assisted 44-foot catamaran glides flat across open swells—eliminating the steep heeling angle that sometimes intimidates newcomers aboard monohulls. From bow trampolines, guests watch translucent flying fish skim effortlessly ahead of the turquoise foam.",
        "Approaching the outer atoll, polarized sunglasses reveal an underwater mosaic from ten feet above deck: deep cobalt channels flanked by luminous lime-aqua sand flats and dark coral bommies.",
        "We drop anchor strictly onto bright sandy pockets, leaving delicate turtle seagrass beds untouched while guests step straight down the swim ladder into waist-warm paradise."
      ],
      quote: "When engines go silent and only wind and bow spray fill the air, you feel the ocean as sailors have known it for millennia."
    },
    "freediving-breath": {
      id: "freediving-breath",
      title: "The Quiet Surface: Breathwork Foundations for Longer Underwater Glides",
      subtitle: "How three minutes of calm diaphragmatic breathing transforms snorkel comfort, heart rate, and underwater awareness.",
      category: "Water Sports Tips",
      date: "September 14, 2026",
      readTime: "5 min read",
      image: "assets/img/freedive-05.jpg",
      inlineImage: "assets/img/kayak-13.jpg",
      author: {
        name: "Aisha Patel",
        role: "Freediving & Reef Naturalist Guide",
        avatar: "assets/img/aisha.jpg",
        bio: "Certified AIDA freediving instructor and Green Fins reef ambassador guiding BlueCurrent's snorkel and eco-awareness excursions."
      },
      location: "Blue Drop-Off Sanctuary",
      conditions: "Slack High Tide • 30m Visibility",
      wildlife: "Pelagic Barracuda & Coral Schools",
      gearUsed: "Long Carbon Fins, Micro-Volume Mask, Safety Lanyard",
      takeaways: [
        "Extend exhales to twice the length of inhales (4s in / 8s out) before diving.",
        "Never hyperventilate—calm natural tidal breathing keeps oxygen signals accurate.",
        "Slow, wide fin kicks from the hip use less oxygen than fast knee-bending splashes."
      ],
      paragraphs: [
        "Freediving is often misunderstood as a sport of athletic lung capacity. In truth, world-class breath-hold comfort begins with nervous-system calm—slowing your pulse at the surface so oxygen flows gently where it matters most.",
        "Start floating face-down through your snorkel with arms completely loose. Breathe steadily from the belly: four calm seconds inhaling, eight soft seconds sighing out through relaxed lips. Within ninety seconds, shoulder tension dissolves into the water.",
        "Before dipping below the surface, take one smooth, comfortable final breath rather than forcing air aggressively. Tuck smoothly at the hips into a vertical pike—letting gravity and the weight of your legs pull you downward effortlessly.",
        "And above all, dive exclusively beside an attentive surface buddy watching your ascent. Water rewards patience, humility, and shared awareness."
      ],
      quote: "The ocean mirrors the pace you bring into it—slow your breath on the surface, and underwater time quietly expands."
    }
  },

  searchRoutes: [
    { title: "Home 1 — General Marine Adventures", url: "index.html", tag: "Expeditions & Destinations", keywords: "home main ocean hero destinations testimonials adventures" },
    { title: "Home 2 — Niche Water Sports", url: "home-2.html", tag: "Sports Matrix", keywords: "scuba kayak surf sail snorkel freediving water sports" },
    { title: "Deep Reef Scuba Expedition", url: "service-details.html?activity=scuba-diving", tag: "Service Details", keywords: "scuba diving padi reef tank underwater" },
    { title: "Coastal Sea Cave Kayaking", url: "service-details.html?activity=sea-kayaking", tag: "Service Details", keywords: "kayak sea cave paddle cliffs touring" },
    { title: "Dawn Patrol Surf Coaching", url: "service-details.html?activity=surfing", tag: "Service Details", keywords: "surf surfing wave board coach beginner" },
    { title: "Archipelago Catamaran Sail", url: "service-details.html?activity=catamaran-sailing", tag: "Service Details", keywords: "sail sailing catamaran yacht sunset charter" },
    { title: "Turtle Sanctuary Snorkel Safari", url: "service-details.html?activity=coral-snorkelling", tag: "Service Details", keywords: "snorkel snorkelling turtle coral family lagoon" },
    { title: "Blue Water Freediving & Night Bioluminescence", url: "service-details.html?activity=freediving", tag: "Service Details", keywords: "freedive freediving breath bioluminescence night glow" },
    { title: "All Services & Equipment Support", url: "services.html", tag: "Catalog", keywords: "services training rental equipment group charters" },
    { title: "About BlueCurrent, Crew & Safety", url: "about.html", tag: "Company", keywords: "about story team instructors safety achievements" },
    { title: "Ocean Journal & Travel Guides", url: "blog.html", tag: "Blog", keywords: "blog journal articles stories travel tips" },
    { title: "Featured Field Dispatch Article", url: "blog-details.html", tag: "Article", keywords: "article story kayak crossing coral reefs" },
    { title: "Contact Desk & Pier Directions", url: "contact.html", tag: "Support", keywords: "contact enquiry form phone hours location map" },
    { title: "Coral Cove Launch & Maintenance", url: "coming-soon.html", tag: "Updates", keywords: "coming soon launch maintenance countdown" }
  ]
};

/**
 * ─────────────────────────────────────────────────────────────────────────────
 *  ASTRO SPACE CAMP 2027: EVERYTHING EDITABLE LIVES IN THIS ONE FILE
 * ─────────────────────────────────────────────────────────────────────────────
 *  How to edit (no coding knowledge needed):
 *    • Change text between quotes '…'. Keep the quotes and the comma at the end.
 *    • Dates are 'YYYY-MM-DD'. Times are 'HH:MM' (24-hour, India time).
 *    • `null` means "not decided yet": the site shows a friendly placeholder.
 *    • Save, then run `npm run build`. The night-sky, itinerary moonrise times,
 *      search-engine data and every date on the page update automatically.
 *  See README.md → "Editing content" for screenshots of where each item appears.
 */

export type Batch = {
  id: string
  label: string
  /** First day (arrival) and last day (departure), 'YYYY-MM-DD'. */
  start: string
  end: string
  /** While true, every mention of these dates carries a "Tentative" badge. */
  tentative: boolean
  /** The hero's launch for this batch: the compass heading the arc leaves the venue on (degrees from
   *  north, 90 = east) and the height of the orbit it reaches, km. Stylised, not a real trajectory. */
  launchHeading: number
  orbitKm: number
  /** Optional per-batch registration link. Falls back to links.register, then WhatsApp. */
  registerUrl: string | null
  /** Last day of the early-bird fee for this batch, 'YYYY-MM-DD' (each batch has its own deadline).
   *  After this date, a visitor's browser marks the early-bird price as ended. null hides the date. */
  earlyBirdUntil: string | null
  /** true shows a "Limited seats" badge on this batch. */
  limitedSeats: boolean
  /** A public schedule document for this batch (PDF, page, sheet). null: the card links to the
   *  day-by-day itinerary on this page. Only link a document anyone can open without signing in. */
  scheduleUrl: string | null
}

export type Price = { amount: number | null; label: string }

/** The two parallel tracks students pick between. Same nine days, different depth of build. */
export type Track = {
  id: string
  label: string
  line: string
  /** This track's fee. Keep both amounts null until the organisers sign the numbers off. */
  earlyBird: Price
  regular: Price
}

export type ItineraryDay = {
  /** Headline for the day, shown to everyone. */
  theme: string
  /** What each track builds when the two differ. Both null = the whole camp does `theme` together. */
  advanced: string | null
  basic: string | null
}

export type FaqItem = {
  q: string
  a: string
  /** false → shows a small "To be confirmed" tag. Set true once organisers sign off. */
  confirmed: boolean
}

export type Video = {
  youtubeId: string
  /** The video's title as published (shortened where YouTube's carries a channel suffix). */
  title: string
  caption: string
  /** Channel that published it, e.g. 'Genex Space'. */
  by: string
  /** Still shown before play, by name in photos-original/ (taken from the video's own thumbnail). */
  poster: string
  /** 'vertical' for YouTube Shorts (9:16), 'landscape' for ordinary videos (16:9). */
  aspect: 'landscape' | 'vertical'
  /** 'crew': side by side above the photo wall, in list order. 'ascent': under the track record. */
  section: 'crew' | 'ascent'
  /** First published, YYYY-MM-DD. */
  uploadDate: string
  /** ISO 8601 duration, e.g. 'PT4M3S'. */
  duration: string
}

export type Photo = {
  /** The photo's name in photos-original/, without the extension, e.g. 'rocket-assembly'
   *  (run `npm run photos` after adding a file there). null shows a labelled placeholder slot. */
  src: string | null
  alt: string
  /** Horizontal and vertical object-position percentages for a cropped thumbnail. */
  position?: [number, number]
  caption?: string
  width?: number
  height?: number
}

export const camp = {
  name: 'Astro Space Camp 2027',
  shortName: 'Astro Space Camp',
  year: 2027,
  since: 2017,
  edition: 11, // 11th year

  organizers: [
    // Logos are in public/brand/ (see README.txt there). logoSize is the file's own size; the footer shows them 56px tall.
    { name: 'Genex Space', role: 'ISRO educational content partner', url: 'https://genex.space', logo: '/brand/genex-space.webp' as string | null, logoSize: { width: 277, height: 168 } },
    { name: 'SSERD', fullName: 'Society for Space Education Research and Development', role: 'ISRO-registered Space Tutor', url: 'https://sserd.org', logo: '/brand/sserd.svg' as string | null, logoSize: { width: 992, height: 663 } },
  ],

  /** Keep the existing ASC logo: drop the file in /public/brand and set the path here. */
  brand: {
    ascLogo: '/brand/asc-logo.svg' as string | null,
    /** The logo file's own width/height (any units). Lets the browser reserve its space before it loads. */
    ascLogoSize: { width: 3309, height: 608 },
  },

  format: { residential: true, days: 9, nights: 8 },
  grades: { from: 7, to: 12 },

  batches: [
    {
      id: 'batch-1', label: 'Batch 1', start: '2027-04-23', end: '2027-05-01', tentative: false, launchHeading: 30, orbitKm: 500,
      registerUrl: null, earlyBirdUntil: '2027-02-28', limitedSeats: true, scheduleUrl: null,
    },
    {
      id: 'batch-2', label: 'Batch 2', start: '2027-06-25', end: '2027-07-03', tentative: false, launchHeading: 12, orbitKm: 700,
      registerUrl: null, earlyBirdUntil: '2027-04-30', limitedSeats: true, scheduleUrl: null,
    },
  ] satisfies Batch[],

  /**
   * Both tracks run side by side for all nine days: same venue, same sky, same astronaut
   * training and meteorite hunt. They differ on four build days (2, 5, 7 and 8).
   */
  tracks: [
    {
      id: 'advanced',
      label: 'Advanced',
      line: 'A radio-controlled aircraft, a working ground station, recovery rockets, and astrophotography with real instruments.',
      earlyBird: { amount: 48000, label: 'Early bird' } as Price,
      regular: { amount: 50000, label: 'Regular' } as Price,
    },
    {
      id: 'basic',
      label: 'Basic',
      line: 'A CubeSat build, C-class rockets, a chuck glider, and hands-on time with telescopes.',
      earlyBird: { amount: 48000, label: 'Early bird' } as Price,
      regular: { amount: 50000, label: 'Regular' } as Price,
    },
  ] satisfies Track[],

  /**
   * The amounts live on each track above, in `tracks[].earlyBird` and `tracks[].regular`, so a
   * new track cannot be added without a price. When every track costs the same, the batch cards
   * show one price table for both. The early-bird deadline is per batch: `batches[].earlyBirdUntil`.
   * While every amount is null the site shows `pendingMessage` and publishes no price.
   */
  fees: {
    currency: 'INR',
    pendingMessage: 'Fees announcing soon',
  },

  /** Where the camp is held. Moved from the Agastya campus, Kuppam, to Genex Space on 7 Dec 2026. */
  venue: {
    name: 'Genex Space',
    area: 'HSR Layout',
    town: 'Bengaluru',
    /** The town's other common name. Shown once in the venue section, because many parents search for it. */
    townAlt: 'Bangalore' as string | null,
    state: 'Karnataka',
    country: 'IN',
    /** Street address (from genex.space). Shown in the venue section and given to search engines. */
    street: '7C, 1st C Main, 14th A Cross Road, Sector 6',
    postalCode: '560102',
    /** Approximate position of HSR Layout Sector 6. The hero sky is computed for this point. */
    latitude: 12.91,
    longitude: 77.64,
    /** Street-map pin published by Genex Space: https://luma.com/cq4jzs1y */
    map: { latitude: 12.9167381, longitude: 77.6258725, googlePlaceId: 'ChIJ64QV1zESrjsRWMmCn4JV_ms' },
    /** Where students stay. null shows "To be confirmed" on the batch cards and the venue section. */
    accommodation: null as string | null,
    airport: { name: 'Kempegowda International Airport, Bengaluru', code: 'BLR' },
  },

  /** Local time, and the hero's live view of Earth from orbit. */
  sky: {
    utcOffset: '+05:30',
    timezoneLabel: 'IST',
    /** How high above Earth the hero's view starts, km. Scrolling climbs from here. */
    viewAltitudeKm: 2800,
    /** true: phones get the live 3D view (the brief's default). false: phones get the still image of
     *  the same view, which loads instantly and scored 97–100 on Lighthouse mobile (see NOTES.md). */
    liveOnMobile: true,
  },

  /** The hero headline. Also the line on the share image (og.jpg, re-render with `npm run release`) and og:title. */
  heroTitle: 'Train like an astronaut. Build like an engineer.',
  /** One line under the hero headline: what the camp actually teaches. Lead with the builds, not the sky. */
  heroSubline: 'Nine days in Bengaluru, India’s space-tech hub, building rockets, CubeSats, aircraft and a working ground station.',

  /**
   * The four subjects, ordered by altitude (the page "ascends" through them).
   * `activities` are shown as chips: list only things the camp really does.
   */
  disciplines: [
    {
      key: 'aircraft',
      title: 'Aircraft',
      photo: { src: 'asc-2026-dsc-2453', alt: 'Campers assemble a yellow and blue model aeroplane on the floor.' },
      altitude: '≈ 11 km',
      altitudeNote: 'where airliners cruise',
      line: 'How aircraft fly.',
      body: 'Lift, drag, thrust and control: the principles of flight behind every aeroplane, and how engineers design for them.',
      activities: ['RC plane build & flight test', 'Chuck glider build & flight test'],
    },
    {
      key: 'rockets',
      title: 'Rockets',
      photo: { src: 'asc-2026-img-5341', alt: 'A camper in a blue flight suit holds a white model rocket at eye level beside two teammates.' },
      altitude: '100 km',
      altitudeNote: 'the Kármán line, where space begins',
      line: 'Build it. Launch it.',
      body: 'Thrust, stability and recovery: students build their own model rocket from a DIY kit, count it down and launch it.',
      activities: ['Recovery rockets', 'C-class model rockets'],
    },
    {
      key: 'satellites',
      title: 'Satellites',
      photo: { src: 'asc-2026-img-4893', alt: 'Campers thread wires through the open frames of their CubeSat models.' },
      altitude: '≈ 400 km',
      altitudeNote: 'low Earth orbit',
      line: 'Design the payload. Track the pass.',
      body: 'What a satellite carries and why, and how a ground station finds one crossing the sky at 7–8 km every second.',
      activities: ['CubeSat build', 'Ground station build & live satellite tracking'],
    },
    {
      key: 'astronomy',
      title: 'Space science',
      photo: { src: 'night-observation', alt: 'Campers take turns looking through telescopes set up on a field at night.' },
      altitude: 'Light-years',
      altitudeNote: 'where the instruments point',
      line: 'See further.',
      body: 'How telescopes and cameras collect light, how astrophotography turns it into data, and how to tell a meteorite from an ordinary rock.',
      activities: ['Telescopes & astrophotography', 'Meteorite hunting'],
    },
  ],
  /** Shown under the four subjects. */
  acrossSubjects: ['Astronaut-style training', 'Live experiments & simulations', 'Guest speakers from the space sector'],

  stats: [
    { value: 11, suffix: '', label: 'years running', note: 'since 2017' },
    { value: 2000, suffix: '+', label: 'students', note: 'across previous camps' },
    { value: 50, suffix: '+', label: 'camps', note: 'completed' },
    { value: 20, suffix: '+', label: 'scholarships', note: 'awarded' },
  ],

  lbl: [
    {
      key: 'learn',
      title: 'Learn',
      line: 'Understand how it works before you touch it.',
      body: 'Working principles, the materials engineers actually use, and the safety rules that keep a launch pad calm.',
    },
    {
      key: 'build',
      title: 'Build',
      line: 'Make the model. Make the experiment.',
      body: 'Every student builds with their own hands and their own DIY kit: rockets, payloads, instruments.',
    },
    {
      key: 'launch',
      title: 'Launch',
      line: 'Fly it, operate it, analyse what happened.',
      body: 'Countdown, launch, recovery, then the data: what worked, what didn’t, and what to change next time.',
    },
  ],

  highlights: [
    'CubeSat build',
    'Ground station & live satellite tracking',
    'Recovery & C-class rockets',
    'RC plane & chuck glider builds',
    'Astronaut training',
    'Guest speakers from the space sector',
    'Experience centre & field trip',
    'Astronomical instruments & astrophotography',
    'Meteorite hunting',
  ],

  inclusions: [
    'Training',
    'Certificate of participation',
    'All materials & DIY kits',
    'Boarding',
    'Vegetarian food',
    'Genex Space Store vouchers',
    'Goodies',
    '24/7 security',
  ],

  /**
   * The nine days, in order. `advanced`/`basic` are filled in only on the days the two tracks
   * split; leave both null and everyone does `theme` together.
   */
  itinerary: [
    { theme: 'Experience centre & field trip', advanced: null, basic: null },
    { theme: 'Space instruments & imaging', advanced: 'Astronomical instruments & astrophotography', basic: 'Telescopes & astronomical instruments' },
    { theme: 'Rest day', advanced: null, basic: null },
    { theme: 'Astronaut training', advanced: null, basic: null },
    { theme: 'Principles of flight', advanced: 'RC plane build & flight test', basic: 'Chuck glider build & flight test' },
    { theme: 'Meteorite hunting', advanced: null, basic: null },
    { theme: 'Satellites', advanced: 'Ground station build & live tracking', basic: 'CubeSat build' },
    { theme: 'Rocketry', advanced: 'Recovery rockets', basic: 'C-class rockets' },
    { theme: 'Closing day', advanced: null, basic: null },
  ] satisfies ItineraryDay[],

  faq: [
    {
      q: 'Is the camp safe? Who looks after the students?',
      a: 'Every activity starts with the Learn stage, where students are taught the safety rules before anything is built or launched. Accommodation and overnight supervision details will be shared once the stay is confirmed.',
      confirmed: false,
    },
    {
      q: 'Where will students stay?',
      a: 'The camp is residential, and the accommodation is being confirmed. We will announce it on this page and share the details with every registered family.',
      confirmed: false,
    },
    {
      q: 'What is the student-to-staff ratio?',
      a: 'The organisers will publish the supervision ratio with the final schedule. Ask us on WhatsApp for the latest.',
      confirmed: false,
    },
    {
      q: 'What will my child eat?',
      a: 'All meals are vegetarian and included in the camp. Tell us about allergies or dietary needs when you register.',
      confirmed: true,
    },
    {
      q: 'Can students keep their phones?',
      a: 'The phone policy and parent call times will be shared before the camp. Ask us on WhatsApp if you need a decision now.',
      confirmed: false,
    },
    {
      q: 'What happens if my child falls ill?',
      a: 'The medical support arrangements and nearest-hospital details will be shared with registered families before the camp. Please declare any medical conditions at registration.',
      confirmed: false,
    },
    {
      q: 'What is the refund and cancellation policy?',
      a: 'Ask us on WhatsApp for the current refund and cancellation policy before you pay.',
      confirmed: false,
    },
    {
      q: 'What should we pack?',
      a: 'A packing list will be sent after registration. Expect to need comfortable clothes for 9 days, a water bottle, a cap, a notebook, and a warm layer for evening sessions.',
      confirmed: false,
    },
    {
      q: 'Where is the camp, and how do we get there?',
      a: 'The camp is held at Genex Space in HSR Layout, Bengaluru. The nearest airport is Kempegowda International Airport (BLR).',
      confirmed: true,
    },
    {
      q: 'Are the dates final?',
      a: 'Yes. Both batches are confirmed: nine days and eight nights each. You will find the dates on every batch card on this page, and joining details follow once you register.',
      confirmed: true,
    },
    {
      q: 'Is there a camp for younger students?',
      a: 'Yes. A Day Camp for Grades 3 to 6 is coming. Details will be announced soon on the Day Camp page.',
      confirmed: true,
    },
  ] satisfies FaqItem[],

  contact: {
    /** International format without spaces or '+' for WhatsApp links. The same number takes calls. */
    whatsapp: '919187099707',
    whatsappDisplay: '+91 91870 99707',
    /** For tap-to-call links: '+' and digits only. */
    phone: '+919187099707',
    email: null as string | null,
  },

  links: {
    /** Registration form. While null, "Register" opens WhatsApp with a pre-filled message. */
    register: 'https://forms.zohopublic.in/virtualoffice1infoss11/form/Testing/formperma/b58UoayajZrls2DiCHdD6GwbDaOYbttgTuzsclc6c6k' as string | null,
    /** Payment link, shown on batch cards once set. */
    pay: null as string | null,
    /** Newsletter form endpoint (POST, field "email"). While null the form explains sign-up opens soon. */
    newsletterEndpoint: null as string | null,
    socials: [
      { label: 'Facebook', url: 'https://www.facebook.com/astrospacecamp.sserd/' },
    ] as Array<{ label: string; url: string }>,
  },

  /**
   * Real camp photos only (previous editions). `src` is the file's name in photos-original/
   * without the extension; run `npm run photos` after adding files there. The first three wall
   * entries are the curated highlights. The remaining photos appear in grid and viewer order.
   * Photos in photos-original/ that are not listed here are kept for later but not shown.
   */
  photos: {
    learn: { src: 'instructor-session', alt: 'Students in sun hats gather round an instructor outside a stone building', caption: 'Learn: a session with an instructor before the build' } as Photo,
    build: { src: 'rocket-assembly', alt: 'Two students fit the fins on a model rocket', caption: 'Build: assembling a model rocket' } as Photo,
    launch: { src: 'rocket-launch-fire', alt: 'A model rocket lifts off on a plume of flame while students watch from a safe distance', caption: 'Launch: lift-off on the field' } as Photo,
    wall: [
      { src: 'asc-2026-img-5460', alt: 'Two smiling campers crouch beside a yellow and white model rocket on a tripod stand' },
      { src: 'asc-2026-img-4886', alt: 'Campers lean over circuit boards, wires and open cube frames on a shared table' },
      { src: 'rc-plane-team', alt: 'Students in yellow camp T-shirts hold up the RC plane they built' },
      { src: 'asc-2026-dsc-1566', alt: 'Campers pose in a semicircle of stone seats around the open floor of the amphitheatre' },
      { src: 'glider-testing', alt: 'An instructor and students test a handmade glider in an open field' },
      { src: 'asc-2026-img-5505', alt: 'A camper reaches into a transparent enclosure through a large yellow glove' },
      { src: 'asc-2026-img-5166', alt: 'Teammates support each other to reach the upper joints of a tall pole frame outdoors', position: [50, 10] },
      { src: 'spacesuit-costumes', alt: 'Students in spacesuits made from newspaper pose with their mentors' },
      { src: 'asc-2026-img-3755', alt: 'A camper colours the word “SPACE” on a drawing filled with stars, an astronaut and a rocket' },
      { src: 'asc-2026-img-4460', alt: 'A camper swings a skipping rope with one foot lifted off the ground', position: [50, 30] },
      { src: 'stargazing-group', alt: 'Students on a dark field point up at the night sky, with telescopes set up beside them' },
      { src: 'asc-2026-img-3997', alt: 'Seated campers look up from beside a small white and orange telescope' },
      { src: 'asc-2026-dsc-2013', alt: 'Two campers hold a small assembly up between them to inspect its parts' },
      { src: 'asc-2026-dsc-2787', alt: 'Campers raise their arms and make faces for a second group portrait in blue flight suits' },
      { src: 'rocket-launch', alt: 'A large group of students in a field hold up the rockets they built' },
      { src: 'electronics-workshop', alt: 'Three students lean in to wire up a circuit together' },
      { src: 'laptop-session', alt: 'Students huddle round a laptop to work through a problem together' },
      { src: 'rocket-team-field', alt: 'Students and mentors on a dry field grin and hold up their model rockets' },
      { src: 'data-analysis', alt: 'A student adjusts a small component with a screwdriver over an open notebook while a friend looks on' },
      { src: 'hal-visit', alt: 'A camp batch sits and stands for a group photo outside the HAL building' },
      { src: 'drone-batch', alt: 'A camp batch poses under a tree with the drone and model plane they built laid out in front' },
      { src: 'diy-workshop', alt: 'Two students in purple camp T-shirts work on a build together on amphitheatre steps', position: [50, 65] },
      { src: 'glider-models', alt: 'Three smiling students hold up the gliders they built' },
      { src: 'white-team', alt: 'A batch in white camp T-shirts poses beside Astro Space Camp banners' },
      { src: 'outdoor-learning', alt: 'Students crowd round a mentor on a rooftop terrace for an outdoor demonstration' },
      { src: 'rockets-group-amphitheater', alt: 'A big group on amphitheatre steps cheers and raises the paper rockets they made' },
      { src: 'team-building', alt: 'Students in red T-shirts assemble a frame from plastic pipes on the floor' },
      { src: 'fun-group', alt: 'Students in purple T-shirts pull faces and make peace signs for the camera', position: [12, 50] },
      { src: 'campers-seated', alt: 'Students in red camp T-shirts sit together on the steps of a brick amphitheatre' },
      { src: 'rockets-batch', alt: 'A batch of students holds up paper rockets outside a curved-roof building under pink bougainvillea' },
      { src: 'yellow-batch-full', alt: 'A full camp batch in yellow T-shirts poses on a chequered plaza' },
      { src: 'asc-2026-dsc-0650', alt: 'An instructor points to diagrams on a projection screen while campers watch from their desks' },
      { src: 'asc-2026-dsc-1309', alt: 'A camper raises a hand as a speaker stands beside a projected slide' },
      { src: 'asc-2026-dsc-1407', alt: 'A mentor holds a flat board level with the top of a camper’s head beside a measuring tape', position: [50, 0] },
      { src: 'asc-2026-dsc-1425', alt: 'A camper smiles with one eye covered as a teammate watches from behind' },
      { src: 'asc-2026-dsc-1460', alt: 'A smiling camper in a grey Astro Space Camp shirt looks down, a green lanyard around his neck' },
      { src: 'asc-2026-dsc-1597', alt: 'Two campers share an open workbook, following a line on the page together' },
      { src: 'asc-2026-dsc-1598', alt: 'A camper studies a laptop showing a timer, coloured panels and a chart' },
      { src: 'asc-2026-dsc-2017', alt: 'Two campers examine small parts in their hands at a table spread with components' },
      { src: 'asc-2026-dsc-2044', alt: 'Two seated campers hold up small black assemblies for the camera' },
      { src: 'asc-2026-dsc-2056', alt: 'A camper holds a blue sheet against a yellow strip while a teammate cuts with scissors', position: [50, 75] },
      { src: 'asc-2026-dsc-2058', alt: 'Campers lean over an outdoor table and hold a long white strip in place' },
      { src: 'asc-2026-dsc-2308', alt: 'Campers in grey shirts and caps pose with their arms around each other outdoors' },
      { src: 'asc-2026-dsc-2460', alt: 'Campers bend over a long white panel with a marker and wires laid out on it' },
      { src: 'asc-2026-dsc-2491', alt: 'An instructor addresses a group in blue flight suits on a dirt track below a rocky hillside' },
      { src: 'asc-2026-dsc-2619', alt: 'Two campers in blue flight suits grin, one leaning over the other’s shoulder' },
      { src: 'asc-2026-img-3896', alt: 'A guest speaker in a striped shirt holds a microphone in front of a Genex Space banner' },
      { src: 'asc-2026-img-3954', alt: 'A smiling speaker with glasses holds a microphone in front of an Astro Space Camp banner' },
      { src: 'asc-2026-img-4030', alt: 'An instructor raises one arm beside a telescope as seated campers look on' },
      { src: 'asc-2026-img-4385', alt: 'A presenter stands beside a projected slide about psychological screening with an image of an astronaut' },
      { src: 'asc-2026-img-4450', alt: 'A seated camper watches a mentor position a dark cuff around his upper arm' },
      { src: 'asc-2026-img-4496', alt: 'Teammates crouch around a camper holding a plank on a blue mat, smiling and giving thumbs up' },
      { src: 'asc-2026-img-4905', alt: 'A camper in glasses holds a small circuit board at eye level with coloured wires hanging from it' },
      { src: 'asc-2026-img-5195', alt: 'A camper stretches transparent wrap around the lower section of a black pole frame' },
      { src: 'asc-2026-img-5262', alt: 'Three campers gather around a laptop and one reaches for the trackpad' },
      { src: 'asc-2026-img-5340', alt: 'A camper in a blue flight suit reaches across green material spread beside a laptop' },
      { src: 'asc-2026-img-5469', alt: 'Three campers in blue flight suits stand shoulder to shoulder and salute against a scrubland backdrop' },
      { src: 'asc-2026-img-5472', alt: 'Campers in blue flight suits gather around a clear panel, looking down at a demonstration' },
      { src: 'asc-2026-img-5514', alt: 'A camper wears a white virtual reality headset and holds a controller while teammates stand nearby' },
    ] as Photo[],
  },

  /**
   * Films, shown as click-to-play stills: nothing loads from YouTube until someone presses play.
   * Titles, dates and lengths are as published on YouTube (they also feed the VideoObject data).
   */
  videos: [
    {
      youtubeId: 'pC_GM8peE50',
      title: 'Astro Space Camp 2025: Flashback',
      caption: 'Highlights of the 2025 residential camp.',
      by: 'Genex Space',
      poster: 'video-poster-pC_GM8peE50',
      aspect: 'landscape',
      section: 'crew',
      uploadDate: '2025-11-09',
      duration: 'PT4M3S',
    },
    {
      youtubeId: '35zqg8NEepA',
      title: 'Some lessons are taught. Others are experienced.',
      caption: 'A look at nine days of hands-on learning at Astro Space Camp.',
      by: 'Genex Space',
      poster: 'video-poster-35zqg8NEepA',
      aspect: 'vertical',
      section: 'crew',
      uploadDate: '2026-12-08',
      duration: 'PT50S',
    },
    {
      youtubeId: 'lfzzcOfyOrc',
      title: 'Every rocket tells a story',
      caption: 'Students watch their rockets fly at a previous Astro Space Camp.',
      by: 'Genex Space',
      poster: 'video-poster-lfzzcOfyOrc',
      aspect: 'vertical',
      section: 'crew',
      uploadDate: '2026-12-06',
      duration: 'PT32S',
    },
    {
      youtubeId: 'tPX4IfdERUw',
      title: 'SSERD Decadal Journey',
      caption: 'A decade of SSERD, the camp’s co-organiser.',
      by: 'SSERD',
      poster: 'video-poster-tPX4IfdERUw',
      aspect: 'landscape',
      section: 'ascent',
      uploadDate: '2026-11-18',
      duration: 'PT3M27S',
    },
  ] as Video[],

  /** The Day Camp for younger students has its own page at /day-camp/. */
  dayCamp: {
    path: '/day-camp/',
    label: 'Day Camp',
    grades: { from: 3, to: 6 },
    /** Shown on the Day Camp page until details are ready. */
    status: 'Details to be announced soon',
    /**
     * false keeps the page out of search results (noindex) while it only says "details soon".
     * Set true once dates, venue and fees are on the page, and add the URL back to public/sitemap.xml.
     */
    indexable: false,
    /** Shown below the Day Camp hero. The children in it look younger than Grade 7, so it is not on the main wall. */
    photo: { src: 'telescope-session', alt: 'Young students take turns at a telescope while an instructor adjusts it under the trees', caption: 'A telescope session at a previous camp' } as Photo | null,
  },

  /**
   * Real quotes from previous campers/parents. Empty → an invitation to share is shown.
   * These eight are from the testimonials on the 2026 site (www.astrospacecamp.com), copied as published.
   */
  testimonials: [
    { quote: 'It was quite a thrilling and unique experience. I got to explore so many fields that I did not have any access to in school, which elevated the engagement and excitement in all of the activities. From Chemical rocketry to rovers I had a wonderful time.', name: 'Hrishita Miglani', detail: 'Student' },
    { quote: 'Astro Space Camp is a one-of-a-kind experience where learning, experimenting, observing, failing, succeeding, teamwork, and coordination all come alive. It’s a camp that has captivated me for over five years, never once letting me down, always thrilling and surprising me with something new each time I attend. What truly makes this possible is the incredible faculty, always supportive, approachable, and dedicated. I truly believe everyone should experience this camp at least once.', name: 'Lakshith Pavuluru', detail: 'Student' },
    { quote: 'It was really nice to come to Astro Space Camp. I made new friends, learned new things, saw the moon and Jupiter through a telescope. And the teachers were really nice.', name: 'Komalika Ramesh Nagalamadugu', detail: 'Student' },
    { quote: 'My experience at Astro Space Camp was amazing. I could definitely see the evolution of the camp from the last time. It was really fun.', name: 'Srilingesh Bharanidharan', detail: 'Student' },
    { quote: 'Astro Space Camp by Genex Space was very educative and interactive and the experience was top quality.', name: 'Vandita Vijay Kulkarni', detail: 'Student' },
    { quote: 'Astro Space Camp was amazing, I was very engaged with the topics and really liked the way the faculty taught us.', name: 'K Abhi Karthikeya', detail: 'Student' },
    { quote: 'It was very informative and fun. It was a very memorable experience. I enjoyed it a lot.', name: 'Ata Naresh Choudhary', detail: 'Student' },
    { quote: 'The experience was really amazing, we built many things and experienced it.', name: 'Aditi Bhargav', detail: 'Student' },
  ] as Array<{ quote: string; name: string; detail: string }>,

  site: {
    url: 'https://www.astrospacecamp.com',
    title: 'Astro Space Camp 2027 | Residential Space Exploration Experience for Grades 7–12',
    description:
      'A 9-day residential space camp for Grades 7–12 in Bengaluru, India’s space-tech hub. Build and launch rockets, a CubeSat and a ground station.',
    ogImage: '/og.jpg',
    locale: 'en_IN',
  },
} as const

export type Camp = typeof camp

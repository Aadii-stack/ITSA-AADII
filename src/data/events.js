/**
 * ============================================================================
 * ITSA Events — Single Source of Truth
 * ============================================================================
 * HOW TO ADD MORE PICTURES TO AN EXISTING EVENT (ZERO CODE NEEDED):
 *   Just drop any .jpg / .jpeg / .png / .webp photo into that event's folder:
 *   e.g. src/assets/events/gameforge/gameforge-gallery-4.jpg
 *   It will automatically appear inside the event's gallery modal!
 *
 *   - Any file containing "cover" in its name becomes the card cover photo.
 *   - All other images in the folder automatically populate the gallery in
 *     natural alphabetical order (gallery-1, gallery-2, gallery-10, etc.).
 *
 * HOW TO ADD A NEW PAST EVENT:
 *   1. Create a folder under src/assets/events/<folder-name>/ and add photos
 *      (name the main photo `<name>-cover.jpg`).
 *   2. Add one object to `pastEvents` below with `assetFolder: '<folder-name>'`.
 *   3. Set `featuredOnHome: true` if you want it featured on the Home page.
 *      Category filter tabs on the Events page update automatically!
 *
 * HOW TO ADD AN UPCOMING EVENT:
 *   Add an object to `upcomingEvents` below (see template comment).
 * ============================================================================
 */

import hackathonImg from '../assets/initiatives/hackathons.jpeg';
import workshopImg from '../assets/initiatives/workshop.jpeg';
import mentorshipImg from '../assets/initiatives/mentorship.jpeg';
import technicalImg from '../assets/initiatives/technical.jpeg';

// Automatically discover every image inside src/assets/events/**
const eventAssetModules = import.meta.glob(
  '../assets/events/**/*.{jpg,jpeg,png,webp,avif}',
  { eager: true, import: 'default' }
);

/**
 * Resolves cover + gallery images automatically from a folder under src/assets/events/.
 * Extra images manually listed in `extraImages` are safely appended without duplicates.
 */
function resolveEventMedia(folderName, { coverOverride = null, extraImages = [] } = {}) {
  const prefix = `../assets/events/${folderName}/`;
  const matched = Object.entries(eventAssetModules)
    .filter(([path]) => path.startsWith(prefix))
    .sort(([a], [b]) => a.localeCompare(b, undefined, { numeric: true, sensitivity: 'base' }));

  const coverEntry = matched.find(([path]) => /cover/i.test(path.split('/').pop() || ''));
  const galleryEntries = matched.filter(([path]) => path !== coverEntry?.[0]);

  const coverImage =
    coverOverride ||
    coverEntry?.[1] ||
    galleryEntries[0]?.[1] ||
    extraImages[0] ||
    workshopImg;

  const autoGallery = galleryEntries.map(([, src]) => src);
  const combinedGallery = [...autoGallery, ...extraImages.filter(Boolean)];
  const uniqueImages = Array.from(new Set(combinedGallery));

  return {
    coverImage,
    images: uniqueImages.length > 0 ? uniqueImages : [coverImage],
  };
}

export const featuredEvent = null;

/**
 * UPCOMING EVENTS
 * Add an object here whenever a new event is announced.
 * Leave empty (`[]`) to display the clean "Schedule in Preparation" panel.
 */
export const upcomingEvents = [
  /*
  {
    id: 'cloud-lab-2026',
    title: 'Cloud & Docker Hands-On Lab',
    category: 'Workshops',
    status: 'Upcoming',
    date: '18 November 2026 · 2:30 PM onwards',
    venue: 'Lab 503, 5th Floor, SLRTCE',
    participants: 'SE to BE IT Students',
    description: 'Practical containerization and cloud deployment workshop.',
    highlights: ['Docker containers', 'CI/CD pipelines', 'Live cloud deploy'],
    registrationUrl: 'https://forms.gle/your-form-link',
  },
  */
];

/**
 * PAST & ARCHIVED EVENTS
 * Powers both the Events Archive page AND the Home page's Recent Events grid.
 */
const rawPastEvents = [
  {
    id: 'gameforge-2026',
    assetFolder: 'gameforge',
    featuredOnHome: true,
    homeTitle: 'GameForge Hackathon',
    homeDate: 'Aug 2026',
    homeVenue: 'Room 512, SLRTCE',
    homeDescription:
      'A multi-stage game development sprint guiding SE to BE students from pitch decks to playable engine prototypes.',
    title: 'GameForge — Game Development Hackathon',
    category: 'Hackathons',
    date: '13 – 20 August 2026 · 3:00 PM onwards',
    datePreview: '13 – 20 Aug 2026',
    dateBadge: { month: 'AUG', day: '13–20' },
    time: '3:00 PM onwards',
    venue: 'Room 512, 5th Floor, SLRTCE',
    participants: 'SE to BE IT Students',
    description:
      'An intensive game development hackathon introducing students to fundamentals of game design, game engines, and modern development tools.',
    fullDescription:
      'Organized by the Department of Information Technology through the Information Technology Student Association (ITSA) for Second Year to Final Year Engineering Students. The hackathon introduced fundamentals of game design, modern game engines, and prototype development within a limited timeframe. The structured competition featured an initial Topic Discussion on 13 August 2026, followed by PPT Submission and an Elimination Round on 14 August 2026, culminating in the Final Judging Round on 20 August 2026 where teams pitched functional prototypes.',
    highlights: [
      'Topic Discussion (13 Aug) & Problem Statement Briefing',
      'PPT Submission & Elimination Round (14 Aug)',
      'Final Prototype Demonstration & Judging Round (20 Aug)',
      'Game Engine Fundamentals & Tool Exploration',
      'Team-Based Creative Prototyping & Problem Solving',
    ],
    organizedBy: 'Department of Information Technology — ITSA',
  },
  {
    id: 'ai-fusion-2026',
    assetFolder: 'ai-fusion',
    featuredOnHome: true,
    homeTitle: 'AI-Fusion Workshop',
    homeDate: 'Sep 2026',
    homeVenue: 'Lab 503, SLRTCE',
    homeDescription:
      'Hands-on lab exploring generative AI suites, automated deck synthesis, and creative developer workflows.',
    title: 'AI-Fusion: Experience the Future of AI Creation',
    category: 'Workshops',
    date: '29 September 2026 · 3:15 PM – 4:15 PM',
    datePreview: '29 Sep 2026',
    dateBadge: { month: 'SEP', day: '29' },
    time: '3:15 PM – 4:15 PM',
    venue: 'Lab 503, 5th Floor, SLRTCE',
    participants: 'Department of IT Students',
    description:
      'A hands-on workshop introducing students to modern Artificial Intelligence tools for creative generation, content creation, and academic productivity.',
    fullDescription:
      'Organized by the Department of Information Technology (ITSA) on 29 September 2026 in Lab 503 to introduce students to the fundamentals and practical applications of modern Artificial Intelligence suites for creative and academic purposes. The hands-on session encompassed AI-powered content writing, generative image and video workflows, prompt-to-PPT creation tools, and collaborative problem-solving exercises.',
    highlights: [
      'Modern AI Tools for Creative & Academic Work',
      'Hands-On AI Content Writing & Exploration',
      'Generative AI Image & Video Synthesis Workflows',
      'Prompt-to-PPT Creation & Automated Deck Design',
      'Interactive Online AI Problem-Solving Activities',
    ],
    organizedBy: 'Department of Information Technology — ITSA',
  },
  {
    id: 'cbp-sy-2026',
    assetFolder: 'cbp-sy',
    featuredOnHome: true,
    homeTitle: 'Capacity Building Program',
    homeDate: 'Oct 2026',
    homeVenue: '5th Floor, SLRTCE',
    homeDescription:
      'Weekly self-leadership and focus sessions tailored for IT undergraduates to build disciplined engineering habits.',
    title: 'Capacity Building Program (CBP) — SY',
    category: 'Speaker Sessions',
    date: '1 October 2026 onwards (Thursdays) · 10:15 AM – 11:15 AM',
    datePreview: '01 Oct 2026 onwards',
    dateBadge: { month: 'OCT', day: '01' },
    time: '10:15 AM – 11:15 AM',
    venue: '5th Floor, SLRTCE',
    participants: 'Second Year IT Students',
    description:
      'A foundational self-leadership and cognitive development initiative designed to help Second Year IT students cultivate focus, prioritization, and emotional intelligence.',
    fullDescription:
      'Organized by the Department of Information Technology through ITSA specifically for Second Year Engineering Students. Commencing 1 October 2026 and continuing every Thursday from 10:15 AM to 11:15 AM on the 5th Floor, this program bridges modern behavioral psychology with time-tested wisdom to help students understand the mechanics of focus, overcome distractions, practice meditation, and develop values-based decision-making.',
    highlights: [
      'Mind & Intelligence: Understanding Causes of an Uncontrolled Mind',
      'Modern & Vedic Wisdom with Sustainable Solutions',
      'Practical Meditation & Mental Focus Techniques',
      'Goal-Setting, Prioritization & Self-Leadership Skills',
      'Values-Based Decision-Making for Academic & Personal Growth',
    ],
    organizedBy: 'Department of Information Technology — ITSA',
  },
  {
    id: 'cbp-ty-2026',
    assetFolder: 'cbp-ty',
    featuredOnHome: false,
    title: 'Capacity Building Program (CBP) — TY',
    category: 'Speaker Sessions',
    date: '1 October 2026 onwards (Thursdays) · 9:15 AM – 11:15 AM',
    datePreview: '01 Oct 2026 onwards',
    dateBadge: { month: 'OCT', day: '01' },
    time: '9:15 AM – 11:15 AM',
    venue: '5th Floor, SLRTCE',
    participants: 'Third Year IT Students',
    description:
      'An advanced personal effectiveness and decision-making program equipping Third Year IT students with self-leadership and purposeful habit formation.',
    fullDescription:
      'Organized by the Department of Information Technology through ITSA tailored for Third Year (TY) Engineering Students. Commencing 1 October 2026 and continuing every Thursday from 9:15 AM to 11:15 AM on the 5th Floor, the program fosters executive maturity, stress resilience, high-accountability habit loops, and clarity of purpose as students approach pre-placement and final-year engineering capstones.',
    highlights: [
      'Mind-Intelligence Relationship & Cognitive Self-Regulation',
      'Long-Lasting Solutions & Meditation Techniques',
      'Self-Leadership, Prioritization & Execution Discipline',
      'Strengthening Values-Based Decision-Making & Ethics',
      'Positive Habit Formation & Responsible Leadership',
    ],
    organizedBy: 'Department of Information Technology — ITSA',
  },
];

export const pastEvents = rawPastEvents.map((event) => {
  const media = event.assetFolder
    ? resolveEventMedia(event.assetFolder, {
        coverOverride: event.coverImage || null,
        extraImages: event.images || [],
      })
    : {
        coverImage: event.coverImage || event.images?.[0] || workshopImg,
        images: event.images?.length ? event.images : [event.coverImage || workshopImg],
      };

  return {
    ...event,
    coverImage: media.coverImage,
    images: media.images,
  };
});

/** Automatically derived filter tabs (adds new categories automatically when added above) */
export const eventCategories = [
  'All',
  ...Array.from(new Set(pastEvents.map((evt) => evt.category).filter(Boolean))),
];

/** Top events displayed on the Home page */
export const homeRecentEvents = pastEvents
  .filter((evt) => evt.featuredOnHome)
  .slice(0, 3);

/**
 * EVENTS PAGE HERO SLIDES
 * Add or replace slides here to change the top banner photography on /events.
 */
export const eventHeroSlides = [
  {
    id: 'hackathons',
    image: hackathonImg,
    label: 'Hackathons & Sprints',
    subtitle:
      'Competitive coding marathons, algorithmic challenges, and departmental sprints designed to forge rapid real-world engineering problem solving.',
  },
  {
    id: 'workshops',
    image: workshopImg,
    label: 'Hands-on Technical Workshops',
    subtitle:
      'Interactive laboratory workshops covering component architecture, open-source git workflows, and hands-on software development principles.',
    bgPosition: 'center 58%',
  },
  {
    id: 'mentorship',
    image: technicalImg,
    label: 'Technical Mentorship',
    subtitle:
      'Peer-guided technical mentoring, lab walkthroughs, and project feedback connecting faculty, seniors, and student builders.',
    bgPosition: 'center 56%',
  },
  {
    id: 'campus',
    image: mentorshipImg,
    label: 'SLRTCE IT Student Community',
    subtitle:
      'Departmental student initiatives, peer tech mentoring networks, and project symposiums uniting the IT student community at SLRTCE.',
  },
];

/**
 * ============================================================================
 * Home Page 3D Initiatives Carousel — Single Source of Truth
 * ============================================================================
 * HOW TO ADD A NEW PICTURE / INITIATIVE CARD:
 *   1. Drop the image into `src/assets/initiatives/` (e.g. `robotics.jpg`).
 *   2. Append a new object to `initiativesList` below with `imageFile: 'robotics.jpg'`.
 *   The 3D carousel and indicator controls automatically adapt to any count!
 * ============================================================================
 */

const initiativePhotoModules = import.meta.glob(
  '../assets/initiatives/**/*.{jpg,jpeg,png,webp,avif}',
  { eager: true, import: 'default' }
);

function resolveInitiativePhoto(imageFile) {
  if (!imageFile) return '';
  if (/^(https?:|\/)/.test(imageFile)) return imageFile;
  return initiativePhotoModules[`../assets/initiatives/${imageFile}`] || '';
}

const rawInitiatives = [
  {
    title: 'Hackathons & Sprints',
    category: 'Competitions',
    desc: 'Hands-on coding marathons and rapid prototype builds like GameForge and AI-Fusion.',
    imageFile: 'hackathons.jpeg',
  },
  {
    title: 'Community & Networking',
    category: 'Community',
    desc: 'Connecting student engineers, alumni, and industry practitioners across the SLRTCE ecosystem.',
    imageFile: 'mentorship.jpeg',
  },
  {
    title: 'Technical Mentorship',
    category: 'Mentorship',
    desc: 'Peer-guided technical mentoring, lab walkthroughs, and project feedback from faculty and senior leads.',
    imageFile: 'technical.jpeg',
    imagePosition: 'center 74%',
  },
  {
    title: 'Workshops & Bootcamps',
    category: 'Skill Building',
    desc: 'Practical lab sessions covering Web Engineering, Cloud Infrastructure, and Applied AI.',
    imageFile: 'workshop.jpeg',
    imagePosition: 'center 76%',
  },
  {
    title: 'Innovation Hub',
    category: 'Research & Builds',
    desc: 'Supporting student-led research, capstone prototypes, and open-source software releases.',
    imageFile: 'innovation.jpeg',
  },
];

export const initiativesData = rawInitiatives.map((item, idx) => ({
  id: String(idx + 1).padStart(2, '0'),
  title: item.title,
  category: item.category,
  desc: item.desc,
  src: resolveInitiativePhoto(item.imageFile),
  imagePosition: item.imagePosition || null,
}));

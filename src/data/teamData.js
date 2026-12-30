/**
 * ============================================================================
 * ITSA Leadership & Committee — Single Source of Truth
 * ============================================================================
 * HOW TO ADD OR UPDATE A PHOTO (NO IMPORT BOILERPLATE NEEDED):
 *   1. Drop the photo file into `src/assets/team/` (e.g. `jane-doe.png`).
 *   2. Set `photoFile: 'jane-doe.png'` on the member or faculty entry below.
 *   3. Leave `photoFile: null` on a faculty entry to automatically display
 *      the framed SLRTCE institutional crest.
 *
 * Updating this file automatically updates:
 *   - Team page (Faculty Advisors & Core Student Committee)
 *   - Home page leadership preview avatar stack and member counts
 * ============================================================================
 */

import { siteConfig } from './siteConfig';

const slrtceCrest = siteConfig.slrtceLogo;

// Automatically discover every photo inside src/assets/team/
const teamPhotoModules = import.meta.glob(
  '../assets/team/**/*.{jpg,jpeg,png,webp,avif}',
  { eager: true, import: 'default' }
);

function resolveTeamPhoto(photoFile) {
  if (!photoFile) return null;
  if (/^(https?:|\/)/.test(photoFile)) return photoFile;
  const key = `../assets/team/${photoFile}`;
  return teamPhotoModules[key] || null;
}

export const teamConfig = {
  academicYear: '2026–2027',
  shortYear: '2026–27',
};

export const facultyAdvisors = [
  {
    id: 'f1',
    name: 'Head of Department',
    position: 'HOD · Information Technology',
    department: 'Department of Information Technology',
    photoFile: null, // Drop a portrait in src/assets/team/ and put filename here (e.g. 'hod.png')
    bio: 'Providing academic direction, institutional leadership, and curriculum mentorship for student engineering excellence.',
  },
  {
    id: 'f2',
    name: 'Faculty Convenor',
    position: 'Faculty In-Charge · ITSA',
    department: 'Department of Information Technology',
    photoFile: null,
    bio: 'Guiding student committee leadership, coordinating flagship departmental initiatives, and aligning with institutional standards.',
  },
  {
    id: 'f3',
    name: 'Faculty Co-Convenor',
    position: 'Faculty Co-Convenor · ITSA',
    department: 'Department of Information Technology',
    photoFile: null,
    bio: 'Mentoring student teams in workshop organization, student engagement, and technical project delivery.',
  },
  {
    id: 'f4',
    name: 'Technical Project Advisor',
    position: 'Technical Advisor · ITSA',
    department: 'Department of Information Technology',
    photoFile: null,
    bio: 'Advising hackathon development tracks, cloud computing labs, and student open-source software contributions.',
  },
  {
    id: 'f5',
    name: 'Student Activities Coordinator',
    position: 'Departmental Coordinator',
    department: 'Department of Information Technology',
    photoFile: null,
    bio: 'Facilitating laboratory infrastructure, event venue resources, and administrative support for departmental functions.',
  },
].map((advisor) => {
  const resolvedPhoto = resolveTeamPhoto(advisor.photoFile);
  return {
    ...advisor,
    photo: resolvedPhoto || slrtceCrest,
    isEmblem: !resolvedPhoto,
  };
});

export const coreCommittee = [
  {
    id: '1',
    name: 'Meet Shah',
    position: 'Chairperson',
    department: 'Final Year IT',
    photoFile: 'meet-shah.png',
    bio: 'Leading ITSA initiatives to build an active tech community and bridge campus developers with industry.',
    socials: { linkedin: 'https://www.linkedin.com/in/meetshahhhh/' },
  },
  {
    id: '2',
    name: 'Shweta Mishra',
    position: 'Vice Chairperson',
    department: 'Third Year IT',
    photoFile: 'shweta-mishra.png',
    bio: 'Co-leading association operations, team execution, and departmental event coordination.',
    socials: {
      linkedin: 'https://www.linkedin.com/in/shweta-s-mishra',
      github: 'https://github.com/smish16',
    },
  },
  {
    id: '3',
    name: 'Subh Mishra',
    position: 'Secretary',
    department: 'Third Year IT',
    photoFile: 'subh-mishra.png',
    bio: 'Managing student community engagement, documentation, and inter-department relations.',
    socials: {},
  },
  {
    id: '4',
    name: 'Shivam Mishra',
    position: 'Joint Secretary',
    department: 'Third Year IT',
    photoFile: 'shivam-mishra.png',
    bio: 'Supporting administrative workflows, event logistics, and member communications.',
    socials: {
      linkedin: 'https://www.linkedin.com/in/shivam-mishra-81b4bb314',
      github: 'https://github.com/Shivammishr134',
    },
  },
  {
    id: '5',
    name: 'Falak Mujawar',
    position: 'Event Head',
    department: 'Third Year IT',
    photoFile: 'falak-mujawar.png',
    bio: 'Directing event schedules, technical competition logistics, and audience experience.',
    socials: {},
  },
  {
    id: '6',
    name: 'Krishna Pandey',
    position: 'Event Co-Head',
    department: 'Third Year IT',
    photoFile: 'krishna-pandey.png',
    bio: 'Coordinating venue management, volunteer teams, and on-ground event workflows.',
    socials: {},
  },
  {
    id: '7',
    name: 'Gajanand Pandya',
    position: 'Event Co-Head',
    department: 'Third Year IT',
    photoFile: 'gajanand-pandya.png',
    bio: 'Supporting hackathon staging, technical tracks, and participant assistance.',
    socials: {},
  },
  {
    id: '8',
    name: 'Vinit Mishra',
    position: 'Treasurer',
    department: 'Third Year IT',
    photoFile: 'vinit-mishra.png',
    bio: 'Overseeing financial planning, resource allocation, and budget transparency for association activities.',
    socials: { linkedin: 'https://www.linkedin.com/in/vinit-mishra' },
  },
  {
    id: '9',
    name: 'Anushka Kushwaha',
    position: 'Social Media & Magazine Head',
    department: 'Third Year IT',
    photoFile: 'anushka-kushwaha.png',
    bio: 'Leading creative design, official announcements, and annual departmental publications.',
    socials: {},
  },
  {
    id: '10',
    name: 'Raj Patwa',
    position: 'Social Media & Magazine Co-Head',
    department: 'Third Year IT',
    photoFile: 'raj-patwa.png',
    bio: 'Curating digital content, technical articles, and social outreach across campus channels.',
    socials: {},
  },
].map((member) => {
  const resolvedPhoto = resolveTeamPhoto(member.photoFile);
  return {
    ...member,
    photo: resolvedPhoto || slrtceCrest,
  };
});

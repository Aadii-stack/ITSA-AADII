# ITSA Website — Content & Media Maintenance Guide

## Running the Project
```bash
npm install
npm run dev     # or: npm start
```
Production build:
```bash
npm run build
```

---

## 1. Add More Pictures to an Existing Event (Zero Code Needed)
Drop any `.jpg`, `.jpeg`, `.png`, or `.webp` photo into that event's folder under `src/assets/events/`:
- `src/assets/events/gameforge/`
- `src/assets/events/ai-fusion/`
- `src/assets/events/cbp-sy/`
- `src/assets/events/cbp-ty/`

**Rules:**
- Any filename containing `cover` (e.g. `my-event-cover.jpg`) automatically becomes the event card cover image.
- Every other image in that folder is automatically loaded into the event's gallery modal in natural alphabetical order (e.g. `gallery-1.jpg`, `gallery-2.jpg`, ..., `gallery-12.jpg`). The modal thumbnail rail scrolls horizontally and supports any number of photos.

---

## 2. Add a New Past Event or Upcoming Event
Open **`src/data/events.js`**:
- **Past Event**: Create a folder `src/assets/events/<folder-name>/`, drop your photos inside, and append one entry to `rawPastEvents` with `assetFolder: '<folder-name>'`.
  - Set `featuredOnHome: true` to show it on the Home page's Recent Events grid automatically.
  - Category filter tabs on the Events page are generated automatically from the categories used.
- **Upcoming Event**: Append an entry to `upcomingEvents` (a ready-to-copy template is included in the file). When `upcomingEvents` is empty, the clean "Schedule in Preparation" panel displays automatically.

---

## 3. Update Faculty Advisors or Core Student Committee Photos
Open **`src/data/teamData.js`**:
1. Drop portrait images into `src/assets/team/` (e.g. `hod-portrait.png`).
2. Set `photoFile: 'hod-portrait.png'` on the advisor or committee member entry.
   - For Faculty Advisors, leaving `photoFile: null` displays the framed SLRTCE crest; setting a real photo automatically switches the card to full portrait mode with click-to-zoom lightbox support.
3. Updating `teamConfig.academicYear`, `facultyAdvisors`, or `coreCommittee` automatically updates both the **Team page** and the **Home page** leadership avatar preview & member counts.

---

## 4. Add More Pictures to the Home Initiatives Carousel
Open **`src/data/initiativesData.js`**:
1. Drop the image into `src/assets/initiatives/`.
2. Append an item to `rawInitiatives` with `imageFile: 'your-photo.jpg'`.
The 3D carousel and indicator controls scale automatically.

---

## 5. Add a New Committee Batch to the About Page Archive
Open **`src/data/aboutData.js`** and prepend a new year object to `batchArchiveData`.

/**
 * Pure helper utilities for the ITSA Visual Archive gallery.
 * Decoupled from React so photo aggregation and category filtering
 * stay predictable and easy to test.
 */

export function buildGalleryItems(events = [], initiatives = []) {
  const seen = new Set();
  const items = [];

  for (const event of events) {
    if (!event) continue;
    const category = event.category || 'Events';
    const baseTitle = event.homeTitle || event.title || 'ITSA Event';
    const date = event.datePreview || event.homeDate || '';
    const venue = event.venue || event.homeVenue || '';

    const rawSources = [event.coverImage, ...(Array.isArray(event.images) ? event.images : [])];
    let photoNumber = 0;

    for (const src of rawSources) {
      if (!src || seen.has(src)) continue;
      seen.add(src);
      photoNumber += 1;

      items.push({
        id: `${event.id || 'event'}-${photoNumber}`,
        src,
        title: baseTitle,
        alt: photoNumber === 1 ? baseTitle : `${baseTitle} — Moment ${photoNumber}`,
        category,
        date,
        venue,
      });
    }
  }

  for (const item of initiatives) {
    if (!item || !item.src || seen.has(item.src)) continue;
    seen.add(item.src);
    items.push({
      id: `initiative-${item.id || items.length + 1}`,
      src: item.src,
      title: item.title || 'Department Initiative',
      alt: item.title || 'Department Initiative',
      category: 'Initiatives',
      date: item.category || 'SLRTCE IT',
      venue: 'Department of IT',
      imagePosition: item.imagePosition || null,
    });
  }

  return items;
}

export function deriveGalleryCategories(items = []) {
  const unique = [];
  const seen = new Set();

  for (const item of items) {
    if (item?.category && !seen.has(item.category)) {
      seen.add(item.category);
      unique.push(item.category);
    }
  }

  return ['All', ...unique];
}

export function filterGalleryItems(items = [], category = 'All') {
  if (!category || category === 'All') return items;
  return items.filter((item) => item.category === category);
}

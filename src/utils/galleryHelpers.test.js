import test from 'node:test';
import assert from 'node:assert/strict';
import {
  buildGalleryItems,
  deriveGalleryCategories,
  filterGalleryItems,
} from './galleryHelpers.js';

test('buildGalleryItems deduplicates images and preserves event metadata', () => {
  const events = [
    {
      id: 'ev1',
      title: 'GameForge',
      category: 'Hackathons',
      datePreview: 'Aug 2026',
      venue: 'Room 512',
      coverImage: '/a.jpg',
      images: ['/a.jpg', '/b.jpg'],
    },
  ];
  const initiatives = [
    { id: '01', title: 'Labs', category: 'Skill Building', src: '/b.jpg' },
    { id: '02', title: 'Mentorship', category: 'Community', src: '/c.jpg', imagePosition: 'center 74%' },
  ];

  const items = buildGalleryItems(events, initiatives);
  assert.equal(items.length, 3);
  assert.equal(items[0].src, '/a.jpg');
  assert.equal(items[0].category, 'Hackathons');
  assert.equal(items[1].src, '/b.jpg');
  assert.equal(items[2].category, 'Initiatives');
  assert.equal(items[2].imagePosition, 'center 74%');
});

test('deriveGalleryCategories and filterGalleryItems work safely', () => {
  const items = [
    { id: '1', category: 'Hackathons' },
    { id: '2', category: 'Workshops' },
    { id: '3', category: 'Hackathons' },
  ];
  assert.deepEqual(deriveGalleryCategories(items), ['All', 'Hackathons', 'Workshops']);
  assert.equal(filterGalleryItems(items, 'All').length, 3);
  assert.equal(filterGalleryItems(items, 'Hackathons').length, 2);
  assert.equal(filterGalleryItems(items, 'Missing').length, 0);
});

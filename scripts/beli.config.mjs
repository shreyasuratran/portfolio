// Publishing rules for the café dataset. scripts/import-beli.mjs reads this.
// The raw Beli export stays outside the repo (default ~/beli-export/private).

export default {
  // Places never published, by Beli business id.
  hide: [
    2903562, // workplace cafeteria, not open to the public
  ],

  // Free-text fields are personal. Each stays out of the public data until
  // Shreya reviews private/caption-review.md and turns it on here.
  publish: {
    notes: false, // review notes: mention other people and diet details
    favoriteDishes: false, // dish captions on photos marked favorite
  },

  // When favoriteDishes is on, captions listed here are still withheld.
  withheldCaptions: ['Birthday boy'],
};

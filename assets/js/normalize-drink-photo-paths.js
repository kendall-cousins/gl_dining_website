/* Normalize the human-friendly drink photo paths to the repository's hyphenated filenames. */
(function () {
  'use strict';
  var drinks = window.DRINKS;
  if (!drinks) return;
  ['draft', 'bottles', 'wine'].forEach(function (category) {
    (drinks[category] || []).forEach(function (drink) {
      if (!drink || typeof drink.photo !== 'string') return;
      drink.photo = drink.photo.replace(/\s+/g, '-');
    });
  });
})();

// Christmas on the site: 1 December to 6 January, every year, in the visitor's
// own time. Outside those dates nothing festive renders at all.
export const isChristmas = (d = new Date()) => d.getMonth() === 11 || (d.getMonth() === 0 && d.getDate() <= 6);

// Christmas up to and including Boxing Day, then the new year.
export const seasonGreeting = (d = new Date()) =>
  d.getMonth() === 11 && d.getDate() <= 26 ? 'Merry Christmas' : 'Happy New Year';

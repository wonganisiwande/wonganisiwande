// Christmas on the site: 1 December to 6 January, every year, in the visitor's
// own time. Outside those dates nothing festive renders at all.
export const isChristmas = (d = new Date()) => d.getMonth() === 11 || (d.getMonth() === 0 && d.getDate() <= 6);

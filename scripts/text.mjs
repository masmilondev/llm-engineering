// Small text helpers shared by the page builders.

const HTML_ESCAPES = { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" };
const bnNumber = new Intl.NumberFormat("bn-BD", { useGrouping: false });

/** A number in Bangla digits. */
export const bn = (value) => bnNumber.format(value);

/** Text made safe to place inside HTML, including inside an attribute. */
export const escapeHtml = (text) => String(text).replace(/[&<>"']/g, (char) => HTML_ESCAPES[char]);

/** "৩" for [3, 3] and "৩–৫" for [3, 5]. */
export const weeksLabel = ([first, last]) => (first === last ? bn(first) : `${bn(first)}–${bn(last)}`);

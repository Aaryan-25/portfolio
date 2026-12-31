// Fill these in and the links appear in the contact section. Blank ones stay hidden.
const CONTACT = {
  email: '',     // e.g. 'name@example.com'
  linkedin: '',  // full address of your LinkedIn page
  cv: ''         // e.g. 'media/cv.pdf', after adding the file
};

const links = document.getElementById('links');
function addLink(text, href) {
  const a = document.createElement('a');
  a.textContent = text;
  a.href = href;
  links.append(a);
}
if (CONTACT.email) addLink(CONTACT.email, 'mailto:' + CONTACT.email);
if (CONTACT.linkedin) addLink('LinkedIn', CONTACT.linkedin);
if (CONTACT.cv) addLink('Download my CV', CONTACT.cv);

// The flyer: tapping it folds it into a house or opens it flat again.
const sheet = document.getElementById('sheet');
const hint = document.getElementById('hint');
function setFolded(folded) {
  sheet.classList.toggle('folded', folded);
  hint.textContent = folded ? 'It’s a real flyer. Tap to unfold it.' : 'Tap to fold it into a house.';
}
sheet.addEventListener('click', () => {
  clearTimeout(firstFold);
  setFolded(!sheet.classList.contains('folded'));
});
// It folds itself once, shortly after the page opens, so visitors see what it does.
const firstFold = setTimeout(() => setFolded(true), 1100);

// The survey: one window per person, lit if they knew about home care.
// Stepping by 7 spreads the lit windows around instead of filling row by row.
for (const block of document.querySelectorAll('.block')) {
  const all = Number(block.dataset.all);
  const lit = Number(block.dataset.lit);
  const windows = Array.from({ length: all }, () => document.createElement('i'));
  for (let n = 0; n < lit; n++) windows[(n * 7 + 2) % all].className = 'on';
  block.append(...windows);
}

// The street at the bottom: [columns, rows, wall colour], every window lit.
const street = [[3,4,'#5a4585'],[5,3,'#2a2459'],[2,6,'#7a4a80'],[4,4,'#3b2c68'],[3,7,'#4a4a8e'],[6,3,'#5a4585'],
  [3,5,'#7a4a80'],[4,6,'#2a2459'],[2,4,'#4a4a8e'],[5,5,'#3b2c68'],[3,3,'#7a4a80'],[4,5,'#5a4585'],[3,6,'#2a2459'],[5,3,'#4a4a8e'],[3,5,'#3b2c68'],[4,4,'#7a4a80']];
document.querySelector('.row').innerHTML = street.map(([c, r, b]) =>
  `<div style="--c:${c};--b:${b}">${'<i></i>'.repeat(c * r)}</div>`).join('');

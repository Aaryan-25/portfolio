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

// The flyer: the button folds it into a house and opens it flat again.
const sheet = document.getElementById('sheet');
const button = document.getElementById('fold');
function setFolded(folded) {
  sheet.classList.toggle('folded', folded);
  button.textContent = folded ? 'Unfold the flyer' : 'Fold the flyer';
}
button.addEventListener('click', () => {
  clearTimeout(firstFold);
  setFolded(!sheet.classList.contains('folded'));
});
// It folds itself once, shortly after the page opens, so visitors see what it does.
const firstFold = setTimeout(() => setFolded(true), 1400);

const whatsapp = text => 'https://api.whatsapp.com/send?phone=919394506111&text=' + encodeURIComponent(text);
const greeting = 'Hi Sai Wedding Photography, ';
document.querySelector('#contact').href = whatsapp(greeting + 'I would like to enquire about photography.');

const gallery = document.querySelector('#gallery');
const filters = document.querySelector('nav');
const modal = document.querySelector('dialog');
const icons = {
  lotus: '<use href="#lotus" transform="translate(50 74) scale(.53)" fill="var(--stone)" stroke-width="2.36"/>',
  rings: '<circle cx="38" cy="56" r="23"/><circle cx="62" cy="56" r="23"/><path d="M38 33 27 21l5-6h12l5 6Zm-11-12h22m-11 12-4-12 4-6 4 6-4 12M54 17l4-8M61 24l8-4M21 25l-8-4M24 16l-5-7"/>',
  camera: '<path d="M15 35h20l6-9h18l6 9h20v43H15ZM15 44h19m32 0h19M20 35v-5h9v5"/><circle cx="50" cy="55" r="19"/><circle cx="50" cy="55" r="14"/><path d="M40 55q1-8 9-10M71 27V13m-7 7h14M84 15V7m-4 4h8"/>'
};
const frames = [
  ['Wedding','lotus'], ['Pre-Wedding','rings'], ['Candid','camera'],
  ['Reception','rings'], ['Wedding','camera'], ['Pre-Wedding','lotus']
];
frames.forEach(([category, icon], index) => {
  const card = document.createElement('button');
  card.className = 'frame';
  card.dataset.category = category;
  card.innerHTML = `
    <span class="number">0${index + 1}</span>
    <svg class="emblem" viewBox="0 0 100 100" aria-hidden="true">${icons[icon]}</svg>
    <span>${category}</span>
    <small>Demo frame · Your portfolio photo on launch</small>`;
  card.onclick = () => {
    modal.querySelector('.frame').innerHTML = card.innerHTML;
    modal.querySelector('a').href = whatsapp(greeting + 'I would like to request similar coverage for ' + category + ' (frame 0' + (index + 1) + ').');
    modal.showModal();
  };
  gallery.append(card);
});
modal.querySelector('button').onclick = () => modal.close();
modal.onclick = event => {
  if (event.target === modal) modal.close();
};

for (const category of new Set(['All', ...frames.map(frame => frame[0])])) {
  const tab = document.createElement('button');
  tab.textContent = category;
  tab.setAttribute('aria-pressed', category === 'All');
  tab.onclick = () => {
    for (const button of filters.children) button.setAttribute('aria-pressed', button === tab);
    for (const card of gallery.children) card.hidden = category !== 'All' && category !== card.dataset.category;
  };
  filters.append(tab);
}

const form = document.querySelector('form');
const chips = form.querySelector('.chips');
for (const event of ['Wedding', 'Pre-Wedding', 'Engagement', 'Haldi/Sangeet', 'Reception']) {
  const label = document.createElement('label');
  label.innerHTML = `<input type="checkbox" name="event" value="${event}"><span>${event}</span>`;
  chips.append(label);
}
function validateEvents() {
  chips.querySelector('input').setCustomValidity(chips.querySelector(':checked') ? '' : 'Select at least one event.');
}
chips.onchange = validateEvents;
validateEvents();
const today = new Date();
form.elements.date.min = new Date(today - today.getTimezoneOffset() * 60000).toISOString().slice(0,10);
form.onsubmit = event => {
  event.preventDefault();
  const data = new FormData(form);
  const events = data.getAll('event').join(', ');
  const message = greeting + `I would like to check availability and quote for ${events} on ${data.get('date')} in ${data.get('city').trim()}.`;
  window.open(whatsapp(message), '_blank', 'noopener');
};

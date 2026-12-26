const touchOrSmall = window.matchMedia('(max-width: 800px), (hover: none)');
const preview = document.querySelector('.mobile-preview');
let activeItem = null;

const openLink = item => {
  if (item?.dataset.link) window.open(item.dataset.link, '_blank', 'noopener');
};

const closePreview = () => {
  preview.classList.remove('is-active');
  activeItem = null;
};

document.querySelectorAll('.work-item').forEach(item => {
  item.addEventListener('click', () => {
    // Mouse on a large screen: watch straight away (hover already previews)
    if (!touchOrSmall.matches) return openLink(item);

    // Tapping the same row again closes the preview
    if (activeItem === item) return closePreview();

    activeItem = item;
    const cols = item.querySelectorAll(':scope > div');
    const fill = (name, text) => {
      preview.querySelector(`.mobile-preview-${name}`).textContent = text || '';
    };

    preview.querySelector('img').src = item.dataset.img || '';
    fill('year', cols[0]?.textContent.trim());
    fill('context', cols[1]?.textContent.trim());
    fill('title', cols[2]?.textContent.trim());
    fill('format', cols[3]?.textContent.trim());
    fill('with', item.dataset.with);
    fill('location', item.dataset.location);
    fill('description', item.dataset.description);

    preview.classList.add('is-active');
  });
});

preview.querySelector('img').addEventListener('click', () => openLink(activeItem));
preview.querySelector('.mobile-preview-close').addEventListener('click', closePreview);

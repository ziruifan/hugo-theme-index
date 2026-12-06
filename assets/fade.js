// Lets photos fade in once loaded. Without this script they simply appear.
document.documentElement.classList.add('js');
const loaded = (e) => { if (e.target.tagName === 'IMG') e.target.classList.add('loaded'); };
// Image load events reach the document but not the window.
document.addEventListener('load', loaded, true);
document.addEventListener('error', loaded, true);

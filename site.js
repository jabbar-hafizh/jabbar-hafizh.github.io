const root = document.documentElement;
const themeToggle = document.querySelector('.theme-toggle');
const themeColor = document.querySelector('meta[name="theme-color"]');

function updateThemeControls() {
  const light = root.dataset.theme === 'light';
  themeToggle.setAttribute('aria-label', light ? 'Switch to dark theme' : 'Switch to light theme');
  themeColor.content = light ? '#f2f4eb' : '#101713';
}

themeToggle.hidden = false;
updateThemeControls();
themeToggle.addEventListener('click', () => {
  root.dataset.theme = root.dataset.theme === 'light' ? 'dark' : 'light';
  try { localStorage.setItem('theme', root.dataset.theme); } catch {}
  updateThemeControls();
});

const picker = document.querySelector('.project-picker');
const tabs = Array.from(picker.querySelectorAll('button'));
const panels = tabs.map(tab => document.getElementById(tab.getAttribute('aria-controls')));
let activeTab = -1;

function selectProject(index, animate = true) {
  if (activeTab === index) return;
  activeTab = index;

  tabs.forEach((tab, tabIndex) => {
    const selected = index === tabIndex;
    tab.setAttribute('aria-selected', String(selected));
    tab.tabIndex = selected ? 0 : -1;
    panels[tabIndex].hidden = !selected;
    panels[tabIndex].classList.toggle('entering', selected && animate);
  });
}

picker.setAttribute('role', 'tablist');
tabs.forEach((tab, index) => {
  tab.setAttribute('role', 'tab');
  panels[index].setAttribute('role', 'tabpanel');
  panels[index].setAttribute('aria-labelledby', tab.id);
  panels[index].tabIndex = 0;
  tab.addEventListener('click', () => selectProject(index));
});

picker.addEventListener('keydown', event => {
  const nextIndex = {
    ArrowLeft: (activeTab + tabs.length - 1) % tabs.length,
    ArrowRight: (activeTab + 1) % tabs.length,
    Home: 0,
    End: tabs.length - 1,
  }[event.key];
  if (typeof nextIndex !== 'number') return;
  event.preventDefault();
  selectProject(nextIndex);
  tabs[nextIndex].focus();
});

selectProject(0, false);
picker.hidden = false;

const copyButton = document.querySelector('.copy');
if (navigator.clipboard) {
  copyButton.hidden = false;
  let resetCopy;
  copyButton.addEventListener('click', async () => {
    clearTimeout(resetCopy);
    try {
      await navigator.clipboard.writeText(copyButton.dataset.copy);
      copyButton.textContent = 'Copied';
    } catch {
      copyButton.textContent = 'Copy failed';
    }
    resetCopy = setTimeout(() => { copyButton.textContent = 'Copy'; }, 1800);
  });
}

document.getElementById('year').textContent = new Date().getFullYear();

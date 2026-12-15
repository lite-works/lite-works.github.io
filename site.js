const language = document.getElementById('language');
const translated = document.querySelectorAll('[data-zh]');
const examples = document.querySelectorAll('article');
const controls = document.querySelectorAll('.switch button');

for (const node of translated) node.dataset.en = node.textContent;
function setLanguage(zh) {
  document.documentElement.lang = zh ? 'zh-CN' : 'en';
  document.title = zh ? 'Lite Works · 轻量桌面智能体' : 'Lite Works · Desktop AI for everyday work';
  for (const node of translated) node.textContent = zh ? node.dataset.zh : node.dataset.en;
  language.textContent = zh ? 'English' : '中文';
  language.lang = zh ? 'en' : 'zh-CN';
}
language.hidden = false;
language.addEventListener('click', () => setLanguage(document.documentElement.lang === 'en'));
document.querySelector('.switch').hidden = false;
controls.forEach((button, selected) => button.addEventListener('click', () => {
  examples.forEach((example, i) => {
    example.hidden = selected !== i;
    controls[i].setAttribute('aria-pressed', String(selected === i));
  });
}));

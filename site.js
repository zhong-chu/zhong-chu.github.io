const button = document.querySelector('#language');
const choice = document.querySelector('#choice');
function displayLanguage(language) {
  const chinese = language === 'zh-CN';
  document.documentElement.lang = chinese ? 'zh-CN' : 'en';
  document.title = chinese ? 'Zhong Chu · 南京大学匡亚明学院' : 'Zhong Chu · Nanjing University';
  choice.lang = chinese ? 'en-US' : 'zh-Hans';
  choice.textContent = chinese ? 'EN' : '中文';
  button.title = chinese ? 'Switch to English' : '切换到中文';

}

let preferred = 'en';
try { preferred = localStorage.getItem('zc-home-language') || preferred; } catch {}
button.hidden = false;
displayLanguage(preferred);
button.addEventListener('click', () => {
  const next = document.documentElement.lang === 'en' ? 'zh-CN' : 'en';
  displayLanguage(next);
  try { localStorage.setItem('zc-home-language', next); } catch {}
});

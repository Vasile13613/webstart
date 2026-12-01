const translations = {
  en: {
    '.navigation a': ['Services', 'Portfolio', 'About', 'Contact'],
    '.hero h1': ['We create websites,<br>that <span>convert.</span>'],
    '.hero-content > p': ['I build modern websites for businesses. Thoughtful design, usability and technology that help your business grow.'],
    '.hero-buttons .primary-button': ['Get a website ↗'],
    '.hero-buttons .secondary-button': ['See my work ↓'],
    '.hero-stats span': ['Custom design', 'Your site online 24/7', 'Mobile-friendly'],
    '.section-heading .eyebrow': ['WHAT I DO', 'SAMPLE PROJECTS'],
    '#services h2': ['My services.'],
    '#services .section-heading > p': ['Everything your business needs to build a strong presence online — working directly with me.'],
    '.service-card h3': ['Landing pages', 'Business websites', 'Website redesign'],
    '.service-card p': ['Modern one-page websites designed to bring in new customers.', 'Multi-page websites to present your services and grow your business.', 'I refresh outdated websites and make them modern and easy to use.'],
    '#portfolio h2': ['Portfolio.'],
    '#portfolio .section-heading > p': ['Website concepts for small businesses, tailored to each client’s needs.'],
    '.portfolio-card p': ['Cafe and restaurant · Concept', 'Automotive business · Concept', 'Beauty salon · Concept'],
    '#about .eyebrow': ['ABOUT WEBSTART STUDIO'],
    '#about h2': ['Your business deserves<br>a strong <span>website.</span>'],
    '#about > p': ['I create custom websites for small businesses. My goal is to help businesses look professional, reach new customers and grow online.'],
    '#contact .eyebrow': ['LET’S BUILD SOMETHING TOGETHER'],
    '#contact h2': ['Have an idea?<br><span>Let’s talk.</span>'],
    '#contact > p': ['Tell me about your project.'],
    '.footer p': ['© 2026 WebStart Studio. Demo WhatsApp link — replace it with your number.'],
    '.footer > a:last-child': ['Back to top ↑']
  },
  ru: {
    '.navigation a': ['Услуги', 'Портфолио', 'Обо мне', 'Контакты'],
    '.hero h1': ['Создаю сайты,<br>которые <span>продают.</span>'],
    '.hero-content > p': ['Разрабатываю современные сайты для бизнеса. Красивый дизайн, удобство и технологии, которые помогают вашему бизнесу расти.'],
    '.hero-buttons .primary-button': ['Заказать сайт ↗'],
    '.hero-buttons .secondary-button': ['Примеры работ ↓'],
    '.hero-stats span': ['Индивидуальный дизайн', 'Ваш сайт онлайн 24/7', 'Адаптация под телефон'],
    '.section-heading .eyebrow': ['ЧТО Я ДЕЛАЮ', 'ПРИМЕРЫ ПРОЕКТОВ'],
    '#services h2': ['Мои услуги.'],
    '#services .section-heading > p': ['Всё необходимое для присутствия вашего бизнеса в интернете — напрямую со мной.'],
    '.service-card h3': ['Landing Page', 'Сайты компаний', 'Редизайн сайтов'],
    '.service-card p': ['Современные одностраничные сайты, которые помогают привлекать клиентов.', 'Многостраничные сайты для презентации услуг и развития бизнеса.', 'Обновляю старые сайты и делаю их современными и удобными.'],
    '#portfolio h2': ['Портфолио.'],
    '#portfolio .section-heading > p': ['Концепты сайтов для малого бизнеса — дизайн и структура адаптируются под задачу клиента.'],
    '.portfolio-card p': ['Кафе и ресторан · Концепт', 'Автомобильный бизнес · Концепт', 'Салон красоты · Концепт'],
    '#about .eyebrow': ['О WEBSTART STUDIO'],
    '#about h2': ['Ваш бизнес заслуживает<br>сильного <span>сайта.</span>'],
    '#about > p': ['Я создаю индивидуальные сайты для малого бизнеса. Моя цель — помочь бизнесу выглядеть профессионально, находить новых клиентов и развиваться онлайн.'],
    '#contact .eyebrow': ['ДАВАЙТЕ СОЗДАДИМ ЧТО-ТО ВМЕСТЕ'],
    '#contact h2': ['Есть идея?<br><span>Давайте обсудим.</span>'],
    '#contact > p': ['Расскажите мне о своём проекте.'],
    '.footer p': ['© 2026 WebStart Studio. WhatsApp-ссылка демонстрационная — замените номер на свой.'],
    '.footer > a:last-child': ['Наверх ↑']
  }
};
let currentLanguage = 'ru';
function setLanguage(language) {
  currentLanguage = language;
  document.documentElement.lang = language;
  document.querySelector('#language').textContent = language === 'ru' ? 'EN' : 'RU';
  for (const [selector, values] of Object.entries(translations[language])) {
    document.querySelectorAll(selector).forEach((element, index) => {
      if (values[index] !== undefined) element.innerHTML = values[index];
    });
  }
  document.title = language === 'ru' ? 'WebStart Studio — Создание сайтов' : 'WebStart Studio — Website design';
}
document.querySelector('#language').addEventListener('click', () => setLanguage(currentLanguage === 'ru' ? 'en' : 'ru'));

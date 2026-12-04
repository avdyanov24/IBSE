/* lang.js — English / Bulgarian translations for the main page.
   Elements marked with data-i18n get their text swapped when the
   language changes; data-i18n-ph does the same for placeholders. */

const TRANSLATIONS = {

  en: {
    'nav.home':       'Home',
    'nav.schools':    'Schools',
    'nav.story':      'Story',
    'nav.about':      'About',
    'nav.contact':    'Contact',
    'nav.addSchool':  'Add School',
    'nav.brandSub':   'Directory &amp; Archive',

    'hero.eyebrow':   'Bulgaria\'s first public IB school &nbsp;&middot;&nbsp; Burgas &nbsp;&middot;&nbsp; PGKPI',
    'hero.title':     'A programmer\'s gymnasium<br><em>by the sea.</em>',
    'hero.body':      'On the Black Sea coast, PGKPI trains Bulgaria\'s next generation of engineers &mdash; pairing public secondary education with the IB Career-related Programme. This directory is their archive.',
    'hero.cta':       'Explore the archive <span aria-hidden="true">&darr;</span>',
    'hero.scroll':    'Scroll &mdash; Explore the archive',

    'story.label':    'The Narrative',
    'story.heading':  'Designing the future of European classrooms.',
    'story.lead':     'The International Baccalaureate in Europe is more than a curriculum &mdash; it is an architectural approach to the mind. From the cloisters of Oxford to the brutalist wings of Berlin, these institutions are the physical manifestations of critical thinking and cross-cultural dialogue.',
    'story.body':     'This directory curates the institutions reshaping that continent: from century-old private colleges in Switzerland to brand-new public schools quietly authorising their first Diploma cohorts. Browse, search, and add what you discover.',
    'story.readMore': 'Read the full story <span aria-hidden="true">&rarr;</span>',

    'map.label':      'Mapped',
    'map.title':      'Schools across Europe.',
    'map.countOne':   '{n} school mapped',
    'map.countMany':  '{n} schools mapped',

    'dir.index':        'The Index',
    'dir.institutions': 'institutions',
    'dir.title':        'Schools.',
    'dir.addBtn':       'Add a school <span aria-hidden="true">+</span>',

    'search.label':       'Search',
    'search.placeholder': 'Search schools, cities or countries&hellip;',
    'ctrl.country':       'Country',
    'ctrl.sort':          'Sort',
    'sort.nameAsc':       'Name A&ndash;Z',
    'sort.nameDesc':      'Name Z&ndash;A',
    'sort.yearAsc':       'Year &uarr;',
    'sort.yearDesc':      'Year &darr;',
    'sort.favorites':     'Favorites first',
    'sort.country':       'Country',

    'pills.programme': 'Programme',
    'pills.type':      'Type',
    'pills.all':       'All',
    'pills.public':    'Public',
    'pills.private':   'Private',
    'pills.favorites': '&#9733; Favorites',
    'pills.reset':     'Reset',

    'carousel.east.tag':    'Eastern &amp; Central Europe',
    'carousel.east.title':  'Bulgaria &middot; Austria &middot; Germany &middot; Czechia &middot; Greece',
    'carousel.north.tag':   'Northern Europe',
    'carousel.north.title': 'Denmark &middot; Sweden &middot; Finland',
    'carousel.west.tag':    'Western &amp; Southern Europe',
    'carousel.west.title':  'Switzerland &middot; Netherlands &middot; Portugal &middot; Italy &middot; United Kingdom',

    'empty.text':  'No institutions match your current search.',
    'empty.reset': 'Reset filters',

    'footer.ctaSub':        'A living archive of IB education across Europe',
    'footer.ctaLink':       'Discover our story',
    'footer.loc':           'Burgas, Bulgaria',
    'footer.school':        'PGKPI &mdash; first public IB school in Bulgaria',
    'footer.read':          'Read the story &rarr;',
    'footer.newsletter':    'Subscribe to our newsletter',
    'footer.emailPh':       'Enter your email',
    'footer.backTop':       'Back to top &uarr;',
    'footer.notAffiliated': 'Not affiliated with the IB Organization',

    'modal.newEntry':    'New entry',
    'modal.addTitle':    'Add an institution',
    'modal.editEntry':   'Edit entry',
    'modal.editTitle':   'Revise this institution',
    'modal.addBtn':      'Add school',
    'modal.saveBtn':     'Save changes',
    'modal.close':       'Close',
    'modal.name':        'School name',
    'modal.city':        'City',
    'modal.country':     'Country',
    'modal.programmes':  'Programmes',
    'modal.type':        'Type',
    'modal.private':     'Private',
    'modal.public':      'Public',
    'modal.year':        'Year authorised',
    'modal.language':    'Language',
    'modal.imageUrl':    'Image URL <span style="opacity:.5;font-style:italic">(optional)</span>',
    'modal.description': 'Description <span style="opacity:.5;font-style:italic">(optional)</span>',
    'modal.cancel':      'Cancel',

    'confirm.eyebrow': 'Confirm',
    'confirm.remove':  'Remove {name}?',
    'confirm.body':    'This deletes the entry from your local archive. Only schools you added can be removed.',
    'confirm.delete':  'Delete',

    'toast.added':          'School added to the directory.',
    'toast.updated':        'School updated.',
    'toast.deleted':        '"{name}" deleted.',
    'toast.deletedGeneric': 'School deleted.',
    'toast.favAdded':       'Added to favourites.',
    'toast.favRemoved':     'Removed from favourites.',

    'misc.allCountries': 'All countries',

    'card.public':          'Public',
    'card.private':         'Private',
    'card.auth':            'Auth.',
    'card.unverified':      'Unverified',
    'card.unverifiedEntry': 'Unverified entry'
  },

  bg: {
    'nav.home':       'Начало',
    'nav.schools':    'Училища',
    'nav.story':      'История',
    'nav.about':      'За нас',
    'nav.contact':    'Контакти',
    'nav.addSchool':  'Добави училище',
    'nav.brandSub':   'Указател и архив',

    'hero.eyebrow':   'Първото държавно IB училище в България &nbsp;&middot;&nbsp; Бургас &nbsp;&middot;&nbsp; ПГКПИ',
    'hero.title':     'Гимназия за програмисти<br><em>край морето.</em>',
    'hero.body':      'На брега на Черно море ПГКПИ подготвя следващото поколение български инженери &mdash; съчетавайки държавното средно образование с IB Career-related Programme. Този указател е техният архив.',
    'hero.cta':       'Разгледай архива <span aria-hidden="true">&darr;</span>',
    'hero.scroll':    'Скролни &mdash; Разгледай архива',

    'story.label':    'Историята',
    'story.heading':  'Проектираме бъдещето на европейските класни стаи.',
    'story.lead':     'Международният бакалауреат в Европа е повече от учебна програма &mdash; той е архитектурен подход към ума. От манастирските дворове на Оксфорд до бруталистките крила на Берлин, тези институции са физическото въплъщение на критичното мислене и междукултурния диалог.',
    'story.body':     'Този указател събира институциите, които преобразяват континента: от вековни частни колежи в Швейцария до чисто нови държавни училища, които тихо акредитират първите си випуски. Разглеждай, търси и добавяй каквото откриеш.',
    'story.readMore': 'Прочети цялата история <span aria-hidden="true">&rarr;</span>',

    'map.label':      'На картата',
    'map.title':      'Училища из цяла Европа.',
    'map.countOne':   '{n} училище на картата',
    'map.countMany':  '{n} училища на картата',

    'dir.index':        'Индексът',
    'dir.institutions': 'институции',
    'dir.title':        'Училища.',
    'dir.addBtn':       'Добави училище <span aria-hidden="true">+</span>',

    'search.label':       'Търсене',
    'search.placeholder': 'Търси училища, градове или държави&hellip;',
    'ctrl.country':       'Държава',
    'ctrl.sort':          'Подреди',
    'sort.nameAsc':       'Име А&ndash;Я',
    'sort.nameDesc':      'Име Я&ndash;А',
    'sort.yearAsc':       'Година &uarr;',
    'sort.yearDesc':      'Година &darr;',
    'sort.favorites':     'Първо любимите',
    'sort.country':       'Държава',

    'pills.programme': 'Програма',
    'pills.type':      'Тип',
    'pills.all':       'Всички',
    'pills.public':    'Държавни',
    'pills.private':   'Частни',
    'pills.favorites': '&#9733; Любими',
    'pills.reset':     'Изчисти',

    'carousel.east.tag':    'Източна и Централна Европа',
    'carousel.east.title':  'България &middot; Австрия &middot; Германия &middot; Чехия &middot; Гърция',
    'carousel.north.tag':   'Северна Европа',
    'carousel.north.title': 'Дания &middot; Швеция &middot; Финландия',
    'carousel.west.tag':    'Западна и Южна Европа',
    'carousel.west.title':  'Швейцария &middot; Нидерландия &middot; Португалия &middot; Италия &middot; Обединеното кралство',

    'empty.text':  'Няма институции, отговарящи на търсенето.',
    'empty.reset': 'Изчисти филтрите',

    'footer.ctaSub':        'Жив архив на IB образованието в Европа',
    'footer.ctaLink':       'Открий нашата история',
    'footer.loc':           'Бургас, България',
    'footer.school':        'ПГКПИ &mdash; първото държавно IB училище в България',
    'footer.read':          'Прочети историята &rarr;',
    'footer.newsletter':    'Абонирай се за бюлетина ни',
    'footer.emailPh':       'Въведи своя имейл',
    'footer.backTop':       'Обратно нагоре &uarr;',
    'footer.notAffiliated': 'Не сме свързани с IB Organization',

    'modal.newEntry':    'Нов запис',
    'modal.addTitle':    'Добави институция',
    'modal.editEntry':   'Редактирай запис',
    'modal.editTitle':   'Редактирай тази институция',
    'modal.addBtn':      'Добави училище',
    'modal.saveBtn':     'Запази промените',
    'modal.close':       'Затвори',
    'modal.name':        'Име на училището',
    'modal.city':        'Град',
    'modal.country':     'Държава',
    'modal.programmes':  'Програми',
    'modal.type':        'Тип',
    'modal.private':     'Частно',
    'modal.public':      'Държавно',
    'modal.year':        'Година на акредитация',
    'modal.language':    'Език',
    'modal.imageUrl':    'URL на снимка <span style="opacity:.5;font-style:italic">(по избор)</span>',
    'modal.description': 'Описание <span style="opacity:.5;font-style:italic">(по избор)</span>',
    'modal.cancel':      'Отказ',

    'confirm.eyebrow': 'Потвърди',
    'confirm.remove':  'Премахни {name}?',
    'confirm.body':    'Това изтрива записа от локалния ти архив. Могат да се премахват само училища, добавени от теб.',
    'confirm.delete':  'Изтрий',

    'toast.added':          'Училището е добавено в указателя.',
    'toast.updated':        'Училището е обновено.',
    'toast.deleted':        '„{name}“ е изтрито.',
    'toast.deletedGeneric': 'Училището е изтрито.',
    'toast.favAdded':       'Добавено в любими.',
    'toast.favRemoved':     'Премахнато от любими.',

    'misc.allCountries': 'Всички държави',

    'card.public':          'Държавно',
    'card.private':         'Частно',
    'card.auth':            'акр.',
    'card.unverified':      'Непроверено',
    'card.unverifiedEntry': 'Непроверен запис'
  }
};

// Which language is saved right now
function currentLang() {
  return localStorage.getItem('ib_lang') || 'en';
}

// Look up one translated string; falls back to English, then to the key
function t(key) {
  const dict = TRANSLATIONS[currentLang()] || TRANSLATIONS.en;
  return dict[key] || TRANSLATIONS.en[key] || key;
}

// Swap the text of every tagged element to the chosen language
function applyLanguage(lang) {
  const dict = TRANSLATIONS[lang] || TRANSLATIONS.en;
  document.documentElement.lang = lang;

  document.querySelectorAll('[data-i18n]').forEach(function (el) {
    const key = el.getAttribute('data-i18n');
    if (dict[key]) el.innerHTML = dict[key];
  });

  document.querySelectorAll('[data-i18n-ph]').forEach(function (el) {
    const key = el.getAttribute('data-i18n-ph');
    if (dict[key]) el.placeholder = dict[key];
  });
}

// Apply the saved language as soon as the page is ready
if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', function () { applyLanguage(currentLang()); });
} else {
  applyLanguage(currentLang());
}

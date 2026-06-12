/* i18n.js — every piece of text on the site, in English and Bulgarian.
   Loads before all other site scripts so t() is available everywhere.
   The language is saved in localStorage under 'ib_lang' ('en' or 'bg'). */

/* English strings live here only when JavaScript builds the text itself
   (toasts, validation messages, card labels). For text written directly
   in the HTML we leave the English in the page and only swap to Bulgarian. */
const I18N = {

  en: {
    /* cards + grid */
    'card.public': 'Public',
    'card.private': 'Private',
    'card.auth': 'Auth.',
    'card.unverified': 'Unverified entry',
    'card.edit': 'Edit',
    'card.delete': 'Delete',
    'card.favAdd': 'Mark favorite',
    'card.favRemove': 'Remove favorite',
    'dir.allCountries': 'All countries',

    /* toasts */
    'toast.favAdded': 'Added to favorites.',
    'toast.favRemoved': 'Removed from favorites.',
    'toast.added': 'School added to the directory.',
    'toast.updated': 'School updated.',
    'toast.deleted': 'School deleted.',
    'toast.deletedName': '"{name}" deleted.',

    /* add/edit modal */
    'modal.newEntry': 'New entry',
    'modal.addTitle': 'Add an institution',
    'modal.editEntry': 'Edit entry',
    'modal.editTitle': 'Revise this institution',
    'modal.addBtn': 'Add school',
    'modal.saveBtn': 'Save changes',
    'confirm.remove': 'Remove {name}?',

    /* validation */
    'err.name': 'Name is required (min 2 chars).',
    'err.city': 'City is required.',
    'err.country': 'Country is required.',
    'err.language': 'Language is required.',
    'err.year': 'Enter a year between 1968 and {year}.',
    'err.programmes': 'Select at least one programme.',
    'err.type': 'Select a school type.',
    'err.imageurl': 'Must be a URL (https://…) or empty.',

    /* map */
    'map.schoolsMapped': '{n} schools mapped',
    'map.schoolMapped': '1 school mapped',
    'map.ibSince': 'IB since',
    'map.unverified': 'Unverified',
    'map.viewPortfolio': 'View portfolio →',

    /* details page */
    'detail.notFound': 'Not found',
    'detail.notFoundTitle': 'School not found.',
    'detail.notFoundBody': "The school you're looking for doesn't exist or may have been deleted.",
    'detail.backToDirectory': 'Back to directory',
    'detail.type': 'Type',
    'detail.programmes': 'Programmes',
    'detail.authorised': 'Authorised',
    'detail.language': 'Language',
    'detail.publicState': 'Public / State',
    'detail.plate': 'Plate',
    'detail.addedByYou': 'Added by you · Unverified',
    'detail.favorited': '★ Favorited',
    'detail.favorite': '☆ Favorite',
    'detail.profileHeading': 'An institution in profile.',
    'detail.progOffered': 'Programmes offered',
    'detail.ibSince': 'IB since',
    'detail.new': 'New',
    'detail.justAuthorized': 'Just authorized',
    'detail.yearsAuthorized': 'Years authorized',
    'detail.editSchool': 'Edit school',
    'detail.deleteSchool': 'Delete school',
    'detail.backToIndex': '← Back to the index',
    'detail.location': 'Location',
    'detail.confirmDelete': 'Delete "{name}"? This cannot be undone.',
    'detail.defaultDesc': '{name} is an International Baccalaureate world school based in {city}, {country}, offering the {progs} programme{s}. Authorised in {year}.',

    /* programme info (details accordion) */
    'prog.PYP.full': 'Primary Years Programme',
    'prog.PYP.ages': 'Ages 3–12',
    'prog.PYP.desc': 'An inquiry-based framework that nurtures curiosity and develops foundational academic skills alongside social and emotional growth — designed for young learners across all cultures.',
    'prog.MYP.full': 'Middle Years Programme',
    'prog.MYP.ages': 'Ages 11–16',
    'prog.MYP.desc': 'Encourages students to make practical connections between their studies and the real world. Spans eight subject groups and builds critical, reflective thinking over five years.',
    'prog.DP.full': 'Diploma Programme',
    'prog.DP.ages': 'Ages 16–19',
    'prog.DP.desc': 'A rigorous pre-university course recognized by leading universities worldwide. Students study six subjects across groups, plus Theory of Knowledge, an Extended Essay, and CAS activities.',
    'prog.CP.full': 'Career-related Programme',
    'prog.CP.ages': 'Ages 16–19',
    'prog.CP.desc': 'Combines IB Diploma courses with career-related studies, developing practical skills alongside academic rigour — preparing students for further education, employment, and lifelong learning.',

    /* add page (strings set from add.js) */
    'add.fixErrors': 'Please fix the errors above.',
    'add.updated': 'School updated successfully!',
    'add.added': 'School added to the directory!',
    'add.updateFailed': 'Could not update — school not found.',
    'add.onlyOwn': 'Only schools you have added can be edited.',
    'add.editEyebrow': 'Edit Entry · IB Schools of Europe',
    'add.editTitle': 'Revise this <em>institution.</em>',
    'add.saveChanges': 'Save changes',
    'add.imgTooBig': 'That image is larger than 2 MB and may exceed storage limits.\nPlease paste a URL instead, or choose a smaller file.',
    'add.backToDirectory': 'Back to directory',

    /* auth dropdown */
    'auth.theme': 'Theme',
    'auth.light': 'Light',
    'auth.dark': 'Dark',
    'auth.language': 'Language',
    'auth.changePassword': 'Change password',
    'auth.newPassword': 'New password (min 6 chars)',
    'auth.confirmPassword': 'Confirm new password',
    'auth.save': 'Save',
    'auth.cancel': 'Cancel',
    'auth.signOut': 'Sign out',
    'auth.signIn': 'Sign in',
    'auth.passMin': 'Password must be at least 6 characters.',
    'auth.passMismatch': 'Passwords do not match.',
    'auth.saving': 'Saving…',
    'auth.passUpdated': 'Password updated!',

    /* login page (strings set from login.js) */
    'login.emailRequired': 'Email is required.',
    'login.passwordRequired': 'Password is required.',
    'login.signedIn': 'Signed in! Redirecting…',
    'login.usernameMin': 'Username must be at least 2 characters.',
    'login.accountCreated': 'Account created! Check your email to verify your address.',
    'login.resetSent': 'Reset link sent — check your inbox.',
    'login.passUpdated': 'Password updated! Redirecting…',

    /* newsletter (footer.js) */
    'news.invalidEmail': 'Please enter a valid email address.',
    'news.sending': 'Sending your welcome issue…',
    'news.sent': 'Sent — check your inbox!',
    'news.failed': 'Could not send — please try again later.',
    'news.offline': 'Could not send — are you online?',

    /* about page */
    'about.viewMore': 'View more'
  },

  bg: {
    /* page titles */
    'title.index': 'IB Училища в Европа — Директория',
    'title.about': 'Нашата история — IB Училища в Европа',
    'title.add': 'Добави училище — IB Училища в Европа',
    'title.login': 'Вход — IB Училища в Европа',

    /* nav + drawer */
    'nav.home': 'Начало',
    'nav.schools': 'Училища',
    'nav.story': 'История',
    'nav.contact': 'Контакт',
    'nav.about': 'За нас',
    'nav.addSchool': 'Добави училище',

    /* hero (index) */
    'hero.eyebrow': 'Първото държавно IB училище в България &nbsp;&middot;&nbsp; Бургас &nbsp;&middot;&nbsp; ПГКПИ',
    'hero.title': 'Гимназия за програмисти<br><em>край морето.</em>',
    'hero.body': 'На брега на Черно море ПГКПИ подготвя следващото поколение инженери на България — съчетавайки държавното средно образование с IB Career-related Programme. Тази директория е техният архив.',
    'hero.cta': 'Разгледай архива <span aria-hidden="true">&darr;</span>',
    'hero.scroll': 'Скролни — разгледай архива',

    /* story section (index) */
    'story.label': 'Историята',
    'story.heading': 'Проектираме бъдещето на европейските класни стаи.',
    'story.lead': 'Международният бакалауреат (IB) в Европа е повече от учебен план — той е архитектурен подход към мисленето. От манастирските дворове на Оксфорд до бруталистките крила на Берлин, тези институции са физическото въплъщение на критичното мислене и междукултурния диалог.',
    'story.body': 'Тази директория събира институциите, които преобразяват континента: от вековни частни колежи в Швейцария до чисто нови държавни училища, които тихо оторизират първите си випуски. Разглеждай, търси и добавяй какво откриеш.',
    'story.readMore': 'Прочети цялата история <span aria-hidden="true">&rarr;</span>',

    /* map section */
    'map.label': 'На картата',
    'map.title': 'Училища из цяла Европа.',
    'map.legend': '<i></i> IB училище',
    'map.schoolsMapped': '{n} училища на картата',
    'map.schoolMapped': '1 училище на картата',
    'map.ibSince': 'IB от',
    'map.unverified': 'Непроверено',
    'map.viewPortfolio': 'Виж профила →',

    /* directory header + controls */
    'dir.eyebrowPre': 'Индексът &mdash;&nbsp;',
    'dir.eyebrowPost': '&nbsp;институции',
    'dir.title': 'Училища.',
    'dir.addBtn': 'Добави училище <span aria-hidden="true">+</span>',
    'dir.search': 'Търсене',
    'dir.searchPlaceholder': 'Търси училища, градове или държави…',
    'dir.country': 'Държава',
    'dir.sort': 'Подреди',
    'dir.sortNameAsc': 'Име А–Я',
    'dir.sortNameDesc': 'Име Я–А',
    'dir.sortYearAsc': 'Година ↑',
    'dir.sortYearDesc': 'Година ↓',
    'dir.sortFavorites': 'Първо любимите',
    'dir.sortCountry': 'Държава',
    'dir.programme': 'Програма',
    'dir.type': 'Тип',
    'dir.all': 'Всички',
    'dir.public': 'Държавни',
    'dir.private': 'Частни',
    'dir.favPill': '&#9733; Любими',
    'dir.reset': 'Изчисти',
    'dir.emptyText': 'Няма институции, отговарящи на търсенето.',
    'dir.emptyReset': 'Изчисти филтрите',
    'dir.allCountries': 'Всички държави',

    /* cards */
    'card.public': 'Държавно',
    'card.private': 'Частно',
    'card.auth': 'От',
    'card.unverified': 'Непроверен запис',
    'card.edit': 'Редактирай',
    'card.delete': 'Изтрий',
    'card.favAdd': 'Добави в любими',
    'card.favRemove': 'Премахни от любими',

    /* toasts */
    'toast.favAdded': 'Добавено в любими.',
    'toast.favRemoved': 'Премахнато от любими.',
    'toast.added': 'Училището е добавено в директорията.',
    'toast.updated': 'Училището е обновено.',
    'toast.deleted': 'Училището е изтрито.',
    'toast.deletedName': '„{name}“ е изтрито.',

    /* add/edit modal */
    'modal.newEntry': 'Нов запис',
    'modal.addTitle': 'Добави институция',
    'modal.editEntry': 'Редакция',
    'modal.editTitle': 'Редактирай тази институция',
    'modal.addBtn': 'Добави училище',
    'modal.saveBtn': 'Запази промените',
    'modal.close': 'Затвори',
    'modal.cancel': 'Отказ',
    'modal.name': 'Име на училището',
    'modal.city': 'Град',
    'modal.country': 'Държава',
    'modal.programmes': 'Програми',
    'modal.type': 'Тип',
    'modal.typePrivate': 'Частно',
    'modal.typePublic': 'Държавно',
    'modal.year': 'Година на оторизация',
    'modal.language': 'Език',
    'modal.imageUrl': 'URL на снимка <span style="opacity:.5;font-style:italic">(по избор)</span>',
    'modal.description': 'Описание <span style="opacity:.5;font-style:italic">(по избор)</span>',
    'confirm.eyebrow': 'Потвърди',
    'confirm.title': 'Да премахна ли това училище?',
    'confirm.remove': 'Да премахна ли {name}?',
    'confirm.body': 'Това изтрива записа от локалния ти архив. Могат да се премахват само училища, добавени от теб.',
    'confirm.delete': 'Изтрий',

    /* validation */
    'err.name': 'Името е задължително (мин. 2 знака).',
    'err.city': 'Градът е задължителен.',
    'err.country': 'Държавата е задължителна.',
    'err.language': 'Езикът е задължителен.',
    'err.year': 'Въведи година между 1968 и {year}.',
    'err.programmes': 'Избери поне една програма.',
    'err.type': 'Избери тип училище.',
    'err.imageurl': 'Трябва да е URL (https://…) или празно.',

    /* footer */
    'footer.ctaSub': 'Жив архив на IB образованието в Европа',
    'footer.discoverStory': 'Открий нашата история',
    'footer.browseDirectory': 'Разгледай директорията',
    'footer.home': 'Начало',
    'footer.schools': 'Училища',
    'footer.story': 'История',
    'footer.addSchool': 'Добави училище',
    'footer.contact': 'Контакт',
    'footer.location': 'Бургас, България',
    'footer.school': 'ПГКПИ &mdash; първото държавно IB училище в България',
    'footer.readStory': 'Прочети историята &rarr;',
    'footer.exploreDirectory': 'Разгледай директорията &rarr;',
    'footer.newsletter': 'Абонирай се за бюлетина ни',
    'footer.emailPlaceholder': 'Въведи своя имейл',
    'footer.backTop': 'Към началото &uarr;',
    'footer.legalNotAffiliated': 'Не сме свързани с IB Organization',

    /* newsletter messages */
    'news.invalidEmail': 'Моля, въведи валиден имейл адрес.',
    'news.sending': 'Изпращаме приветствения брой…',
    'news.sent': 'Изпратено — провери пощата си!',
    'news.failed': 'Неуспешно изпращане — опитай пак по-късно.',
    'news.offline': 'Неуспешно изпращане — имаш ли интернет?',

    /* details page */
    'detail.notFound': 'Не е намерено',
    'detail.notFoundTitle': 'Училището не е намерено.',
    'detail.notFoundBody': 'Училището, което търсиш, не съществува или е било изтрито.',
    'detail.backToDirectory': 'Обратно към директорията',
    'detail.type': 'Тип',
    'detail.programmes': 'Програми',
    'detail.authorised': 'Оторизирано',
    'detail.language': 'Език',
    'detail.publicState': 'Държавно',
    'detail.plate': 'Запис',
    'detail.addedByYou': 'Добавено от теб · Непроверено',
    'detail.favorited': '★ В любими',
    'detail.favorite': '☆ Любимо',
    'detail.profileHeading': 'Профил на институцията.',
    'detail.progOffered': 'Предлагани програми',
    'detail.ibSince': 'IB от',
    'detail.new': 'Ново',
    'detail.justAuthorized': 'Току-що оторизирано',
    'detail.yearsAuthorized': 'Години с IB',
    'detail.editSchool': 'Редактирай',
    'detail.deleteSchool': 'Изтрий',
    'detail.backToIndex': '← Обратно към индекса',
    'detail.location': 'Местоположение',
    'detail.confirmDelete': 'Да изтрия ли „{name}“? Това действие е необратимо.',
    'detail.defaultDesc': '{name} е световно IB училище в {city}, {country}, което предлага програмата {progs}. Оторизирано през {year} г.',

    /* programme info */
    'prog.PYP.full': 'Primary Years Programme',
    'prog.PYP.ages': '3–12 г.',
    'prog.PYP.desc': 'Рамка, основана на проучването, която подхранва любопитството и изгражда основни академични умения заедно със социалното и емоционалното развитие — създадена за малки ученици от всички култури.',
    'prog.MYP.full': 'Middle Years Programme',
    'prog.MYP.ages': '11–16 г.',
    'prog.MYP.desc': 'Насърчава учениците да правят практически връзки между ученето и реалния свят. Обхваща осем предметни групи и развива критично, рефлексивно мислене в продължение на пет години.',
    'prog.DP.full': 'Diploma Programme',
    'prog.DP.ages': '16–19 г.',
    'prog.DP.desc': 'Взискателен предуниверситетски курс, признат от водещи университети по целия свят. Учениците изучават шест предмета, плюс Теория на познанието, разширено есе и CAS дейности.',
    'prog.CP.full': 'Career-related Programme',
    'prog.CP.ages': '16–19 г.',
    'prog.CP.desc': 'Съчетава предмети от IB Diploma с професионално ориентирано обучение и развива практически умения наред с академичната подготовка — за следване, работа и учене през целия живот.',

    /* about page */
    'about.eyebrow': 'Историята',
    'about.title': 'Проектираме бъдещето на <em>европейските</em> класни стаи.',
    'about.sub': 'Как ПГКПИ Бургас се превърна в забележителност — и защо това е важно за държавното образование на целия континент.',
    'about.newsLabel': 'IB Новини',
    'about.news1Date': 'Юни 2026',
    'about.news1Title': 'ПГКПИ става първото държавно IB световно училище в България',
    'about.news1Body': 'Професионалната гимназия по компютърно програмиране и иновации в Бургас получава официална IB оторизация — крайъгълен камък за държавното образование в България.',
    'about.news2Date': 'Октомври 2025',
    'about.news2Title': 'IB надхвърля 9 000 оторизирани училища по света',
    'about.news2Body': 'Международната бакалауреатска организация обявява, че вече има над 9 000 световни училища в 160 държави, като Европа дава близо 20% от всички оторизации.',
    'about.news3Date': 'Април 2025',
    'about.news3Title': 'Централна и Източна Европа отбелязва скок в IB програмите',
    'about.news3Body': 'Ръст от 16% на годишна база в оторизациите на IB световни училища в Централна и Източна Европа отразява растящото търсене на международно признати квалификации в региона.',
    'about.news4Date': 'Септември 2024',
    'about.news4Title': 'IB обновява учебния план на Diploma Programme за 2026',
    'about.news4Body': 'IBO публикува преработени учебни програми за DP с по-силен акцент върху изследователските умения, интердисциплинарното мислене и практическото приложение във всичките шест предметни групи.',
    'about.news5Date': 'Март 2024',
    'about.news5Title': 'Career-related Programme се разраства в държавните училища',
    'about.news5Body': 'CP — създадена да съчетае академичната взискателност на IB с професионално обучение — вече се предлага в над 400 училища по света, като държавните институции са най-бързо растящият сегмент.',
    'about.viewMore': 'Виж още',
    'about.h2Why': 'Защо е важно',
    'about.p1': 'Международният бакалауреат отдавна се свързва с частни платени училища и семействата на дипломати или служители на международни компании. В по-голямата част от Европа достъпът до взискателна, международно призната учебна програма изискваше или такси за частно училище, или живот в някой от малкото градове-пионери.',
    'about.p2': 'Решението на България да оторизира <strong>държавно</strong> училище за IB е знак, че това се променя. ПГКПИ &mdash; Професионална гимназия по компютърно програмиране и иновации &mdash; вече предлага IB Career-related Programme на ученици, които иначе не биха имали достъп до такова международно ориентирано образование.',
    'about.caption1': 'ПГКПИ Бургас — първото държавно IB училище в България',
    'about.h2Directory': 'За тази директория',
    'about.p3': 'IB Schools of Europe е подбран индекс на училищата с международен бакалауреат на континента. Разглеждаме всяко училище като отделен случай: отбелязваме програмите му, типа (държавно или частно), езика на преподаване и годината на първата му оторизация от IBO.',
    'about.p4': 'Директорията идва с четиринадесет начални записа &mdash; реални, внимателно проучени училища. Можеш да <a href="add.html">добавиш свое училище</a>, да редактираш записите си, да отбелязваш любими и да търсиш и филтрираш целия списък. Добавеното от теб се запазва между сесиите.',
    'about.caption2': 'IB образованието обхваща континента — от Женева до Хелзинки',
    'about.h2Programmes': 'Четирите IB програми',
    'about.progPYP': '<strong>Primary Years Programme</strong> &mdash; от 3 до 12 г.<br>Трансдисциплинарна рамка, която изгражда любопитство, рефлексия и международно мислене у малките ученици.',
    'about.progMYP': '<strong>Middle Years Programme</strong> &mdash; от 11 до 16 г.<br>Развива критично мислене и практически умения чрез взискателна, концептуална рамка в осем предметни групи.',
    'about.progDP': '<strong>Diploma Programme</strong> &mdash; от 16 до 19 г.<br>Световно признатата предуниверситетска квалификация, приемана от хиляди университети в над 90 държави.',
    'about.progCP': '<strong>Career-related Programme</strong> &mdash; от 16 до 19 г.<br>Съчетава предмети от IB Diploma с професионално обучение и подготвя учениците както за висше образование, така и за работа.',
    'about.ctaExplore': 'Разгледай директорията',
    'about.ctaAdd': 'Добави своето училище',

    /* add page */
    'add.eyebrow': 'Нов запис &middot; IB Schools of Europe',
    'add.title': 'Регистрирай <em>институция.</em>',
    'add.sub': 'Добави ново IB световно училище към европейската директория. Само училища, добавени от теб, могат да се редактират или изтриват.',
    'add.secInstitution': 'Институция',
    'add.secLocation': 'Местоположение',
    'add.secProgTypes': 'Програми и тип',
    'add.secDetails': 'Детайли',
    'add.lblName': 'Име на училището',
    'add.phName': 'напр. Софийска гимназия',
    'add.lblDescription': 'Описание',
    'add.optional': '— по избор',
    'add.phDescription': 'Кратко описание на училището — история, кампус или какво го отличава.',
    'add.lblCity': 'Град',
    'add.phCity': 'напр. София',
    'add.lblCountry': 'Държава',
    'add.phCountry': 'напр. България',
    'add.lblProgrammes': 'Предлагани IB програми',
    'add.progPYPName': 'Начален етап',
    'add.progMYPName': 'Среден етап',
    'add.progDPName': 'Диплома',
    'add.progCPName': 'Професионална',
    'add.agesPYP': '3–12 г.',
    'add.agesMYP': '11–16 г.',
    'add.agesDPCP': '16–19 г.',
    'add.lblType': 'Тип училище',
    'add.typePrivate': 'Частно',
    'add.typePrivateDesc': 'Платено обучение',
    'add.typePublic': 'Държавно',
    'add.typePublicDesc': 'Държавно финансиране',
    'add.lblYear': 'Година на оторизация',
    'add.phYear': 'напр. 2010',
    'add.lblLanguage': 'Език на преподаване',
    'add.phLanguage': 'напр. български',
    'add.coverImage': 'Заглавна снимка',
    'add.remove': 'Премахни &times;',
    'add.attachPhoto': 'Прикачи снимка',
    'add.orDrag': 'или я провлачи тук',
    'add.orPasteUrl': 'Или постави URL',
    'add.imgNote': 'Показва се като корица на училището в директорията. Макс. размер: 2&thinsp;MB.',
    'add.additionalPhotos': 'Допълнителни снимки',
    'add.submitBtn': 'Добави в директорията',
    'add.cancel': 'Отказ',
    'add.fixErrors': 'Моля, поправи грешките по-горе.',
    'add.updated': 'Училището е обновено успешно!',
    'add.added': 'Училището е добавено в директорията!',
    'add.updateFailed': 'Неуспешно обновяване — училището не е намерено.',
    'add.onlyOwn': 'Могат да се редактират само училища, добавени от теб.',
    'add.editEyebrow': 'Редакция &middot; IB Schools of Europe',
    'add.editTitle': 'Редактирай тази <em>институция.</em>',
    'add.saveChanges': 'Запази промените',
    'add.imgTooBig': 'Снимката е по-голяма от 2 MB и може да надхвърли лимита за съхранение.\nПостави URL или избери по-малък файл.',
    'add.backToDirectory': 'Обратно към директорията',

    /* auth dropdown */
    'auth.theme': 'Тема',
    'auth.light': 'Светла',
    'auth.dark': 'Тъмна',
    'auth.language': 'Език',
    'auth.changePassword': 'Смени паролата',
    'auth.newPassword': 'Нова парола (мин. 6 знака)',
    'auth.confirmPassword': 'Потвърди новата парола',
    'auth.save': 'Запази',
    'auth.cancel': 'Отказ',
    'auth.signOut': 'Изход',
    'auth.signIn': 'Вход',
    'auth.passMin': 'Паролата трябва да е поне 6 знака.',
    'auth.passMismatch': 'Паролите не съвпадат.',
    'auth.saving': 'Запазваме…',
    'auth.passUpdated': 'Паролата е сменена!',

    /* login page */
    'login.back': 'Обратно към директорията',
    'login.welcome': 'Добре дошъл отново.',
    'login.email': 'Имейл',
    'login.password': 'Парола',
    'login.signIn': 'Вход',
    'login.noAccount': 'Нямаш акаунт?',
    'login.createOne': 'Създай си &rarr;',
    'login.forgot': 'Забравена парола?',
    'login.createTitle': 'Създай акаунт.',
    'login.username': 'Потребителско име',
    'login.phUsername': 'Твоето име',
    'login.phPassMin': 'Мин. 6 знака',
    'login.confirm': 'Потвърди паролата',
    'login.phRepeat': 'Повтори паролата',
    'login.createBtn': 'Създай акаунт',
    'login.haveAccount': 'Вече имаш акаунт?',
    'login.signInArrow': 'Вход &rarr;',
    'login.forgotTitle': 'Забравена парола.',
    'login.forgotSub': 'Въведи имейла си и ще ти изпратим линк за смяна.',
    'login.sendReset': 'Изпрати имейл за смяна',
    'login.backToSignIn': '&larr; Обратно към входа',
    'login.resetTitle': 'Нова парола.',
    'login.newPassword': 'Нова парола',
    'login.setNewPassword': 'Запази новата парола',
    'login.quote': '&bdquo;Образованието е най-мощното оръжие, с което можеш да промениш света.&ldquo;',
    'login.quoteSub': 'IB Schools of Europe &mdash; архивът',
    'login.emailRequired': 'Имейлът е задължителен.',
    'login.passwordRequired': 'Паролата е задължителна.',
    'login.signedIn': 'Влезе успешно! Пренасочваме…',
    'login.usernameMin': 'Потребителското име трябва да е поне 2 знака.',
    'login.accountCreated': 'Акаунтът е създаден! Провери имейла си за потвърждение.',
    'login.resetSent': 'Линкът е изпратен — провери пощата си.',
    'login.passUpdated': 'Паролата е сменена! Пренасочваме…'
  }
};

/* Bulgarian display names for the seeded countries and cities.
   We only translate what shows on screen — the stored data stays in
   English so search and the country filter keep working. */
const COUNTRY_BG = {
  'Bulgaria': 'България',  'Austria': 'Австрия',     'Denmark': 'Дания',
  'Switzerland': 'Швейцария', 'Germany': 'Германия', 'Netherlands': 'Нидерландия',
  'Portugal': 'Португалия', 'Italy': 'Италия',       'Sweden': 'Швеция',
  'Finland': 'Финландия',  'United Kingdom': 'Обединено кралство',
  'Czechia': 'Чехия',      'Greece': 'Гърция'
};

const CITY_BG = {
  'Burgas': 'Бургас',       'Sofia': 'София',        'Vienna': 'Виена',
  'Copenhagen': 'Копенхаген', 'Geneva': 'Женева',    'Berlin': 'Берлин',
  'Amsterdam': 'Амстердам', 'Carcavelos': 'Каркавелош', 'Milan': 'Милано',
  'Stockholm': 'Стокхолм',  'Helsinki': 'Хелзинки',  'Oxford': 'Оксфорд',
  'Prague': 'Прага',        'Thessaloniki': 'Солун'
};

const LANGUAGE_BG = {
  'Bulgarian': 'български',
  'English': 'английски',
  'English / French': 'английски / френски'
};

/* Bulgarian descriptions for the 14 seeded schools, keyed by school id.
   User-added schools keep whatever language they were typed in. */
const SCHOOL_DESC_BG = {
  'pgkpi-burgas': 'ПГКПИ — Професионалната гимназия по компютърно програмиране и иновации — е държавно средно училище в Бургас, посветено на софтуерното инженерство, системното програмиране и дигиталния дизайн. Зад цветната ѝ фасада на българското черноморие се крие взискателна петгодишна програма, която съчетава българските държавни стандарти с IB Career-related Programme, а възпитаниците ѝ редовно се класират на национални олимпиади по информатика.',
  'zlatarski-sofia': 'Основано през 2002 г., Златарски международно училище става първата институция в България, оторизирана да предлага IB Diploma Programme. Възпитаниците му следват в университети във Великобритания, Нидерландия и САЩ.',
  'vienna-is': 'Едно от водещите международни училища в Австрия, което предлага IB програми на пъстра международна общност от ученици в сърцето на Виена.',
  'copenhagen-is': 'Водещото международно училище в Дания, със силна IB традиция, продължаваща вече четири десетилетия в сърцето на Копенхаген.',
  'geneva-is': 'Еколинт — най-старото международно училище в света — формира международно мислещи ученици от 1924 г. насам на брега на Женевското езеро.',
  'berlin-bbis': 'Водещо международно училище в региона Берлин–Потсдам, което предлага пълния IB цикъл на ученици от над 60 държави.',
  'amsterdam-is': 'Разположено в Амстелвен, Международното училище на Амстердам обслужва международната общност на нидерландската столица повече от четири десетилетия.',
  'st-julians-lisbon': 'Историческо училище с британски традиции край Лисабон, което предлага IB Diploma наред с A-Levels и богата извънкласна програма.',
  'milan-is': 'Разположено в Баранцате, Международното училище на Милано предлага и четирите IB програми на ученици от над 60 националности.',
  'stockholm-is': 'Най-реномираното международно училище в Стокхолм, което предлага взискателно IB образование в един от най-приятните за живеене градове в Европа.',
  'helsinki-is': 'Държавно международно училище във финландската столица, което предлага IB програми като част от училищната система на град Хелзинки.',
  'st-clares-oxford': 'Едно от първите IB училища в Англия, Сейнт Клерс в Оксфорд е пионер на международното образование от 70-те години на XX век.',
  'prague-isp': 'Най-дълго съществуващото международно училище в Прага, което съчетава британска традиция с IB постижения в сърцето на Централна Европа.',
  'anatolia-thessaloniki': 'Престижен международен колеж в Северна Гърция, който предлага IB Diploma на ученици от целите Балкани.'
};

/* The language saved by the dropdown in auth.js — 'en' unless changed */
function getLang() {
  return localStorage.getItem('ib_lang') || 'en';
}

/* Look up a string by key. Falls back to English, then to the key itself,
   so a missing translation never breaks the page. */
function t(key) {
  const lang = getLang();
  if (I18N[lang] && I18N[lang][key]) return I18N[lang][key];
  if (I18N.en[key]) return I18N.en[key];
  return key;
}

/* Same as t() but fills {placeholders} with real values */
function tFill(key, values) {
  let text = t(key);
  Object.keys(values || {}).forEach(function(name) {
    text = text.replace('{' + name + '}', values[name]);
  });
  return text;
}

/* Country / city / language shown in Bulgarian when the language is bg */
function tCountry(name) {
  return getLang() === 'bg' ? (COUNTRY_BG[name] || name) : name;
}
function tCity(name) {
  return getLang() === 'bg' ? (CITY_BG[name] || name) : name;
}
function tLanguageName(name) {
  return getLang() === 'bg' ? (LANGUAGE_BG[name] || name) : name;
}

/* The right description for a school in the current language.
   Seeded schools have a Bulgarian version; user-added ones don't. */
function tSchoolDesc(school) {
  if (getLang() === 'bg' && SCHOOL_DESC_BG[school.id]) return SCHOOL_DESC_BG[school.id];
  return school.description || '';
}

/* Walk the page and swap every element marked with data-i18n to Bulgarian.
   The English text is written directly in the HTML, so when the language
   is English there is nothing to do. */
function applyTranslations() {
  if (getLang() !== 'bg') return;

  document.querySelectorAll('[data-i18n]').forEach(function(el) {
    el.innerHTML = t(el.getAttribute('data-i18n'));
  });
  document.querySelectorAll('[data-i18n-placeholder]').forEach(function(el) {
    el.placeholder = t(el.getAttribute('data-i18n-placeholder'));
  });

  const titleEl = document.querySelector('title[data-i18n-title]');
  if (titleEl) document.title = t(titleEl.getAttribute('data-i18n-title'));
}

if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', applyTranslations);
} else {
  applyTranslations();
}

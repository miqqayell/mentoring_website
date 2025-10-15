<!-- TRANSLATIONS + SWITCHER SCRIPT -->
    // Full translations map
    const translations = {
    en: {
    logo: "Armen Ghalumyan",
    nav: { home: "Home", books: "My Books", contact: "Contact" },
    hero: { title: "Armen Ghalumyan", subtitle: "Writer, Thinker, Mentor" },
    intro: {
    quote: "Want to wait a little longer? But for whom or what? I can wait for you, but time certainly will not.",
    p1: "Turn to someone who knows what to talk about but does not push the void on others. To someone who knows the value of own words and time, and therefore does not devalue either with useless chatter.",
    p2: "Still do not recognise me? Then let us get acquainted in absentia!"
},
    bioList1: [
    "I have accumulated considerable experience but not a fortune.",
    "I have collected knowledge but not diplomas.",
    "I have been moving towards my goals but not in a hurry.",
    "I have accomplished a lot but that is not the end."
    ],
    bioList2: [
        "Now, more concretely:",
    "Self-employed in the richest country of Europe",
    "50 years of life experience and 25 years of professional experience",
    "Bachelor, Master and PhD all in one",
    "Three books and several scientific articles published",
    "Two brainy kids studying at European universities",
    "A wonderful wife and a life for pleasure"
    ],
    profile: {
    heading: "Meet Armen Ghalumyan",
    bio: "Armen Ghalumyan brings experience, wisdom, and a unique human touch to his mentorship. From academic success to life fulfillment, he’s here to walk with you on your own journey."
},
    cta: {
    heading: "Still not impressed?",
    text: "Discover more about me and dive deeper into my books, philosophy, and mentorship.",
    button: "Explore My Books"
},
    footer: "© 2025 Armen Ghalumyan. All rights reserved."
},
    hy: {
    logo: "Արմեն Ղալումյան",
    nav: { home: "Գլխավոր", books: "Իմ Գրքերը", contact: "Կապ" },
    hero: { title: "Արմեն Ղալումյան", subtitle: "Գրող, Մտածող, Խորհրդատու" },
    intro: {
    quote: "Ցանկանում եք մի փո՞քր էլ սպասել։ Սակա՞յն, ո՞ւմ կամ ինչի՞ն։ Ես ձեզ կսպասեմ, բայց ժամանակն, անշուշտ, չի սպասի։",
    p1: "Դիմեք մեկին, ով գիտի, թե ինչի մասին է խոսում, բայց դատարկախոսությամբ չի զբաղվում։ Մեկին, ով գիտի իր խոսքերի և ժամանակի արժեքը, հետևաբար, չի արժեզրկում ոչ մեկը, ոչ էլ մյուսն անիմաստ շաղակրատությամբ։",
    p2: "Դեռ չճանաչեցի՞ք ինձ։ Ուրեմն, եկեք ծանոթանանք հեռակա կարգով։"
},
    bioList1: [
    "Կուտակել եմ զգալի փորձ, այլ ոչ թե կարողություն։",
    "Ձեռք եմ բերել գիտելիքներ, այլ ոչ թե դիպլոմներ հավաքել։",
    "Շարժվել եմ նպատակներիս ընդառաջ, բայց չեմ շտապել։",
    "Շատ ձեռքբերումներ եմ արձանագրել, բայց չեմ հոգնել։"
    ],
    bioList2: [
        "Իսկ եթե ավելի կոնկրետ:",
    "Ինքնազբաղվածություն Եվրոպայի ամենահարուստ երկրում",
    "50 տարվա կյանքի և 25 տարվա մասնագիտական փորձ",
    "Բակալավրի, մագիստրոսի և դոկտորական աստիճաններ՝ բոլորը մեկում",
    "Տպագրված երեք գիրք և մի շարք գիտական հոդվածներ",
    "Եվրոպական համալսարաններում սովորող երկու խելացի երեխա",
    "Հրաշալի կին և հաճույքով լի կյանք"
    ],
    profile: {
    heading: "Ծանոթացեք՝ Արմեն Ղալումյան",
    bio: "Արմեն Ղալումյանը բերում է փորձ, իմաստություն և մարդկային եզակի մոտեցում։ Կրթությունից մինչև լիարժեք կյանք՝ Արմեն Ղալումյանը պատրաստ է ուղեկցել ձեզ ձեր ճանապարհին։"
},
    cta: {
    heading: "Դեռ տպավորվա՞ծ չեք։",
    text: "Իմացեք ավելին իմ մասին և խորացեք իմ գրքերում և փիլիսոփայության մեջ։",
    /*text: "Իմացեք ավելին իմ մասին և խորացեք իմ գրքերում, իմ փիլիսոփայության մեջ։",*/
    button: "Բացահայտիր Իմ Գրքերը"
},
    footer: "© 2025 Արմեն Ղալումյան. Բոլոր իրավունքները պաշտպանված են։"
},
    ru: {
    logo: "Армен Галумян",
    nav: { home: "Главная", books: "Мои Книги", contact: "Контакты" },
    hero: { title: "Армен Галумян", subtitle: "Писатель, Мыслитель, Наставник" },
    intro: {
    quote: "Хотите ещё немного подождать? Вот только кого или чего? Я-то вас подожду, но время уж точно ждать не будет.",
    p1: "Обращайтесь к тому, кто знает толк, но не толкает пустоту. К тому, кто знает цену своим словам и времени, поэтому не обесценивает ни то, ни другое бесполезной болтовнёй.",
    p2: "Ещё не узнали меня? Тогда будем заочно знакомы!"
},
    bioList1: [
    "Накопил немалый опыт, но не состояние.",
    "Приобрёл знания, но не собирал дипломы.",
    "Шёл к своим целям, но не спешил.",
    "Многое успел, но не устал."
    ],
    bioList2: [
        "А если более конкретно, то:",
    "Самозанятый в самой богатой стране Европы",
    "50 лет жизненного и 25 лет профессионального опыта",
    "Бакалавр, магистр и кандидат в одном флаконе",
    "Три книги и несколько научных статей",
    "Двое башковитых детей, учащихся в вузах Европы",
    "Прекрасная жена и жизнь в удовольствие"
    ],
    profile: {
    heading: "Знакомьтесь - Армен Галумян",
    bio: "Армен Галумян привносить опыт, мудрость и уникальный человеческий подход. От академического успеха до гармоничной жизни, он готов сопровождать вас на вашем пути."
},
    cta: {
    heading: "Все еще не впечатлены?",
    text: "Узнайте больше обо мне и погрузитесь в мои книги, философию и наставления.",
    button: "Исследовать Мои Книги"
},
    footer: "© 2025 Армен Галумян. Все права защищены."
}
};

    function setText(key, value) {
    document.querySelectorAll(`[data-i18n="${key}"]`).forEach(el => {
        if (el) el.textContent = value;
    });
}
    function setList(key, items) {
    document.querySelectorAll(`[data-i18n-list="${key}"]`).forEach(ul => {
        if (!ul) return;
        ul.innerHTML = "";
        items.forEach(t => {
            const li = document.createElement('li');
            li.textContent = t;
            ul.appendChild(li);
        });
    });
}

    function applyLanguage(lang) {
    const map = translations[lang];
    if (!map) return;

    // Nav + Logo
    setText('logo', map.logo);
    setText('nav.home', map.nav.home);
    setText('nav.books', map.nav.books);
    setText('nav.contact', map.nav.contact);

    // Hero
    setText('hero.title', map.hero.title);
    setText('hero.subtitle', map.hero.subtitle);

    // Intro
    setText('intro.quote', map.intro.quote);
    setText('intro.p1', map.intro.p1);
    setText('intro.p2', map.intro.p2);

    // Lists
    setList('bioList1', map.bioList1);
    setList('bioList2', map.bioList2);

    // Profile
    setText('profile.heading', map.profile.heading);
    setText('profile.bio', map.profile.bio);

    // CTA
    setText('cta.heading', map.cta.heading);
    setText('cta.text', map.cta.text);
    setText('cta.button', map.cta.button);

    // Footer
    setText('footer', map.footer);

    // Active button styling
    document.querySelectorAll('.nav-links button').forEach(b => b.classList.remove('active'));
    const activeBtn = document.querySelector(`.nav-links button[onclick="applyLanguage('${lang}')"]`);
    if (activeBtn) activeBtn.classList.add('active');
}

    // Initialize
    document.addEventListener('DOMContentLoaded', () => {
    applyLanguage('en');
});

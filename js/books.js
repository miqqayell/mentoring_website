let currentLang = "en"; // default language

const translations = {
    en: {
        siteName: "Armen Ghalumyan",
        navHome: "Home",
        navBooks: "My Books",
        navContact: "Contact",
        booksTitle: "My Books",
        booksIntro: `Each book reflects deep personal insights and years of academic and professional experience. 
                     <br>Available for preview, purchase, and download at 
                     <a href="https://litres.com/author/armen-galumyan/" target="_blank" id="litres-link">LitRes</a>.`,
        bookLink: "View on LitRes",
        footer: "&copy; 2025 Armen Ghalumyan. All rights reserved."
    },
    hy: {
        siteName: "Արմեն Ղալումյան",
        navHome: "Գլխավոր",
        navBooks: "Իմ Գրքերը",
        navContact: "Կապ",
        booksTitle: "Իմ Գրքերը",
        booksIntro: `Յուրաքանչյուր գիրք արտացոլում է խորը անձնական մտքեր և երկար տարիների ակադեմիական ու մասնագիտական փորձ։

                     Հասանելի է նախադիտման, գնման և ներբեռնման համար 
                     <a href="https://litres.com/author/armen-galumyan/" target="_blank" id="litres-link">LitRes</a> կայքում։`,
        bookLink: "Դիտել LitRes-ում",
        footer: "&copy; 2025 Արմեն Ղալումյան. Բոլոր իրավունքները պաշտպանված են։"
    },
    ru: {
        siteName: "Армен Галунян",
        navHome: "Главная",
        navBooks: "Мои Книги",
        navContact: "Контакты",
        booksTitle: "Мои Книги",
        booksIntro: `Каждая книга отражает глубокие личные размышления и многолетний академический и профессиональный опыт. 
                     <br>Доступны для ознакомления, покупки и скачивания на 
                     <a href="https://litres.com/author/armen-galumyan/" target="_blank" id="litres-link">LitRes</a>.`,
        bookLink: "Смотреть на LitRes",
        footer: "&copy; 2025 Армен Галунян. Все права защищены."
    }
};

// Switch language
function switchLanguage(lang) {
    if (!translations[lang]) return;
    currentLang = lang;
    applyTranslations();
}

// Apply translations everywhere
function applyTranslations() {
    const t = translations[currentLang];

    // Logo
    const logoEl = document.querySelector(".logo");
    if (logoEl) logoEl.textContent = t.siteName;

    // Navbar
    const homeEl = document.getElementById("nav-home");
    const booksEl = document.getElementById("nav-books");
    const contactEl = document.getElementById("nav-contact");
    if (homeEl) homeEl.textContent = t.navHome;
    if (booksEl) booksEl.textContent = t.navBooks;
    if (contactEl) contactEl.textContent = t.navContact;

    // Page title & intro
    const titleEl = document.getElementById("books-title");
    const introEl = document.getElementById("books-intro");
    if (titleEl) titleEl.textContent = t.booksTitle;
    if (introEl) introEl.innerHTML = t.booksIntro;

    // Book action links
    document.querySelectorAll(".book-link").forEach(link => {
        link.textContent = t.bookLink;
    });

    // Footer
    const footerText = document.getElementById("footer-text");
    if (footerText) footerText.innerHTML = t.footer;
    else {
        const footer = document.querySelector("footer");
        if (footer) footer.innerHTML = t.footer;
    }

    // Update active button
    document.querySelectorAll(".lang-btn").forEach(btn => {
        btn.classList.remove("active");
        if (btn.getAttribute("onclick") === `switchLanguage('${currentLang}')`) {
            btn.classList.add("active");
        }
    });
}

// Init on page load
document.addEventListener("DOMContentLoaded", () => {
    applyTranslations();
});

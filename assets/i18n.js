const resources = {
    uk: {
        translation: {
            page: {
                home: "Головна",
                about: "Про мене",
                portfolio: "Портфоліо"
            },
            language: {
                uk: "українська",
                en: "english"
            },
            nav: {
                home: "головна",
                about: "про мене",
                portfolio: "портфоліо"
            },
            home: {
                label: "особистий сайт",
                title: "Назар — медійні проєкти та відео",
                text: "Тут я збираю свої відео, ідеї та творчі роботи.",
                cta: "переглянути портфоліо"
            },
            portfolio: {
                title: "Портфоліо",
                items: {
                    cubic: {
                        title: "Кубик",
                        description: "Фотографія предмета з експериментом зі світлом і формою.",
                        alt: "Кубик на столі"
                    },
                    grafiti: {
                        title: "Графіті",
                        description: "Фотографія міського напису та фактури стіни.",
                        alt: "Графіті на міській стіні"
                    }
                }
            },
            footer: {
                rights: "все належить мені 2026"
            },
            splash: [
                "Ласкаво просимо на мій сайт!",
                "Досліджуйте моє портфоліо!",
                "Знайомтесь зі мною!"
            ]
        }
    },
    en: {
        translation: {
            page: {
                home: "Home",
                about: "About me",
                portfolio: "Portfolio"
            },
            language: {
                uk: "українська",
                en: "english"
            },
            nav: {
                home: "home",
                about: "about me",
                portfolio: "portfolio"
            },
            home: {
                label: "personal website",
                title: "Nazar — media projects and video",
                text: "Here I collect my videos, ideas and creative work.",
                cta: "view portfolio"
            },
            portfolio: {
                title: "Portfolio",
                items: {
                    cubic: {
                        title: "Cube",
                        description: "A product photograph experimenting with light and shape.",
                        alt: "A cube on a table"
                    },
                    grafiti: {
                        title: "Graffiti",
                        description: "A photograph of an urban inscription and wall texture.",
                        alt: "Graffiti on an urban wall"
                    }
                }
            },
            footer: {
                rights: "everything belongs to me 2026"
            },
            splash: [
                "Welcome to my website!",
                "Explore my portfolio!",
                "Get to know me!"
            ]
        }
    }
};

function translatePage() {
    document.querySelectorAll("[data-i18n]").forEach((element) => {
        element.textContent = i18next.t(element.dataset.i18n);
    });

    document.querySelectorAll("[data-i18n-alt]").forEach((element) => {
        element.alt = i18next.t(element.dataset.i18nAlt);
    });

    const splashText = document.querySelector("#splash-text");

    if (splashText) {
        const messages = i18next.t("splash", { returnObjects: true });
        const randomIndex = Math.floor(Math.random() * messages.length);
        splashText.textContent = messages[randomIndex];
    }

    document.documentElement.lang = i18next.language;

    document.querySelectorAll("[data-language]").forEach((button) => {
        button.classList.toggle(
            "is-active",
            button.dataset.language === i18next.language
        );
    });
}

i18next.init({
    lng: "uk",
    fallbackLng: "uk",
    resources
}).then(() => {
    translatePage();
});

document.querySelectorAll("[data-language]").forEach((button) => {
    button.addEventListener("click", () => {
        const language = button.dataset.language;

        i18next.changeLanguage(language).then(() => {
            translatePage();
            localStorage.setItem("language", language);
        });
    });
});
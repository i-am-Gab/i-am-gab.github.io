// Inicializa o controle de tema em um escopo isolado, sem criar variáveis globais.
(() => {
    const root = document.documentElement;
    const button = document.getElementById("botaoTema") || document.getElementById("themeToggle");

    // Aplica o tema ao HTML e aos controles nativos do navegador.
    // Atualiza também o ícone, o título e o rótulo acessível do botão.
    function applyTheme(theme) {
        const dark = theme === "dark";
        root.setAttribute("data-theme", theme);
        root.setAttribute("data-bs-theme", theme);
        root.style.colorScheme = theme;

        if (button) {
            const english = root.lang === "en";
            const label = english
                ? (dark ? "Switch to light theme" : "Switch to dark theme")
                : (dark ? "Ativar tema claro" : "Ativar tema escuro");
            button.setAttribute("aria-label", label);
            button.setAttribute("title", label);
            const icon = button.querySelector("i");
            if (icon) {
                icon.className = button.id === "botaoTema"
                    ? (dark ? "bi bi-sun-fill" : "bi bi-moon-fill")
                    : (dark ? "fa-solid fa-sun" : "fa-solid fa-moon");
                icon.setAttribute("aria-hidden", "true");
            }
        }
    }

    // Recupera a preferência da última visita, quando o navegador permite.
    let savedTheme;
    try {
        savedTheme = localStorage.getItem("theme");
    } catch {
        // A alternância continua funcionando quando o armazenamento está bloqueado.
    }
    // Na ausência de uma preferência válida, usa o tema do sistema operacional.
    const preferredTheme = window.matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light";
    applyTheme(savedTheme === "dark" || savedTheme === "light" ? savedTheme : preferredTheme);

    if (button) {
        // Alterna entre claro e escuro ao clicar e salva a escolha para a próxima visita.
        button.addEventListener("click", () => {
            const theme = root.getAttribute("data-theme") === "dark" ? "light" : "dark";
            applyTheme(theme);
            try {
                localStorage.setItem("theme", theme);
            } catch {
                // A preferência vale para a página atual mesmo sem persistência.
            }
        });
    }
})();
(() => {
    const menu = document.getElementById("menuPrincipal");
    menu?.addEventListener("click", (event) => {
        const link = event.target.closest('a[href^="#"]');
        if (!link || !menu.classList.contains("show")) return;

        const target = document.getElementById(link.hash.slice(1));
        if (target) {
            target.setAttribute("tabindex", "-1");
            target.focus({ preventScroll: true });
        }
        bootstrap.Collapse.getOrCreateInstance(menu, { toggle: false }).hide();
    });
})();

(() => {
    const dialog = document.getElementById("agrodigital-gallery");
    const triggers = [...document.querySelectorAll("#agrodigital-requisitos [data-gallery-trigger]")];
    if (!dialog?.showModal || !triggers.length) return;

    const image = dialog.querySelector(".gallery-dialog-image");
    const caption = dialog.querySelector(".gallery-dialog-caption");
    const english = document.documentElement.lang === "en";
    let active = 0;
    let opener;

    function showPhoto(index) {
        active = (index + triggers.length) % triggers.length;
        const trigger = triggers[active];
        const text = trigger.querySelector("img").alt;
        image.alt = text;
        image.src = trigger.href;
        const position = english ? 'Photo ' + (active + 1) + ' of ' + triggers.length
            : 'Foto ' + (active + 1) + ' de ' + triggers.length;
        caption.textContent = position + ' · ' + text;
    }

    triggers.forEach((trigger, index) => {
        trigger.setAttribute("aria-haspopup", "dialog");
        trigger.addEventListener("click", (event) => {
            if (event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;
            event.preventDefault();
            opener = trigger;
            showPhoto(index);
            dialog.showModal();
        });
    });

    dialog.querySelector("[data-gallery-previous]").addEventListener("click", () => showPhoto(active - 1));
    dialog.querySelector("[data-gallery-next]").addEventListener("click", () => showPhoto(active + 1));

    dialog.addEventListener("keydown", (event) => {
        if (event.key !== "ArrowLeft" && event.key !== "ArrowRight") return;
        event.preventDefault();
        showPhoto(active + (event.key === "ArrowLeft" ? -1 : 1));
    });

    dialog.addEventListener("close", () => opener?.focus({ preventScroll: true }));
})();

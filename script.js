/* ============================================================
   Антична культура — логіка презентаційного сайту
   Навігація: стрілки / коліщатко / свайп / точки / пробіл / Home-End
   ============================================================ */
(function () {
    "use strict";

    const deck = document.getElementById("deck");
    const slides = Array.from(deck.querySelectorAll(".slide"));
    const dotsNav = document.getElementById("dots");
    const progressBar = document.getElementById("progressBar");
    const counter = document.getElementById("counter");

    let current = 0;
    const total = slides.length;
    let wheelLock = false;

    /* ---------- Побудова точок-навігації ---------- */
    slides.forEach((slide, i) => {
        const btn = document.createElement("button");
        btn.type = "button";
        btn.setAttribute("aria-label", slide.dataset.title || ("Слайд " + (i + 1)));
        btn.innerHTML = '<span class="tip">' + (slide.dataset.title || "") + "</span>";
        btn.addEventListener("click", () => goTo(i));
        dotsNav.appendChild(btn);
    });
    const dotBtns = Array.from(dotsNav.children);

    /* ---------- Перехід до слайда ---------- */
    function goTo(index) {
        if (index < 0) index = 0;
        if (index > total - 1) index = total - 1;
        if (index === current) return;
        current = index;
        deck.style.transform = "translateY(" + -current * 100 + "vh)";
        updateUI();
    }

    function next() { goTo(current + 1); }
    function prev() { goTo(current - 1); }

    /* ---------- Оновлення інтерфейсу ---------- */
    function updateUI() {
        slides.forEach((s, i) => s.classList.toggle("active", i === current));
        dotBtns.forEach((b, i) => b.classList.toggle("active", i === current));
        progressBar.style.width = ((current + 1) / total * 100) + "%";
        counter.textContent = (current + 1) + " / " + total;
    }

    /* ---------- Клавіатура ---------- */
    document.addEventListener("keydown", (e) => {
        switch (e.key) {
            case "ArrowDown": case "ArrowRight": case "PageDown": case " ":
                e.preventDefault(); next(); break;
            case "ArrowUp": case "ArrowLeft": case "PageUp":
                e.preventDefault(); prev(); break;
            case "Home": goTo(0); break;
            case "End": goTo(total - 1); break;
        }
    });

    /* ---------- Коліщатко миші ---------- */
    window.addEventListener("wheel", (e) => {
        if (wheelLock) return;
        wheelLock = true;
        if (e.deltaY > 24) next();
        else if (e.deltaY < -24) prev();
        setTimeout(() => (wheelLock = false), 950); // синхронно з анімацією слайда
    }, { passive: true });

    /* ---------- Свайпи (тачпад / смартфон) ---------- */
    let touchStartY = 0;
    window.addEventListener("touchstart", (e) => {
        touchStartY = e.touches[0].clientY;
    }, { passive: true });
    window.addEventListener("touchend", (e) => {
        const dy = e.changedTouches[0].clientY - touchStartY;
        if (Math.abs(dy) < 50) return;
        if (dy < 0) next(); else prev();
    }, { passive: true });

    /* ---------- Авто-активний перший слайд ---------- */
    updateUI();
})();
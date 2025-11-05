document.addEventListener("DOMContentLoaded", () => {
    const btn = document.querySelector(".btn");
    if (btn) {
        btn.addEventListener("click", (e) => {
            e.preventDefault();
            btn.classList.add("fade-out");
            setTimeout(() => {
                window.location.href = btn.getAttribute("href");
            }, 600);
        });
    }
});

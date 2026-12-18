function revealStep(id) {
    const step = document.getElementById(id);
    if (step instanceof HTMLDetailsElement) step.open = true;
    return step;
}

revealStep(window.location.hash.slice(1));
window.addEventListener("hashchange", () => revealStep(window.location.hash.slice(1)));

document.querySelectorAll(".roadmap-controls a").forEach((link) => {
    link.addEventListener("click", (event) => {
        if (event.ctrlKey || event.metaKey || event.altKey || event.shiftKey) return;
        const step = revealStep(link.hash.slice(1));
        if (!step) return;
        event.preventDefault();
        if (window.location.hash !== link.hash) window.history.pushState(null, "", link.hash);
        step.querySelector("summary")?.focus({ preventScroll: true });
        step.scrollIntoView({ block: "nearest" });
    });
});

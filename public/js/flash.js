document.querySelectorAll(".flash-close").forEach(button => {
    button.addEventListener("click", () => {
        button.closest(".flash-alert").remove();
    });
});
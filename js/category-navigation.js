document.addEventListener("DOMContentLoaded", () => {

    document.querySelectorAll(".discovery-card[data-category]").forEach(card => {

        card.style.cursor = "pointer";

        card.addEventListener("click", () => {

            const category = card.dataset.category;

            window.location.href =
                `category.html?category=${encodeURIComponent(category)}`;

        });

    });

});

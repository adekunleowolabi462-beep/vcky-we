/* =========================================
   VICKY WEB - DISCOVERY ENGINE
========================================= */

const discoveries = [

    {
        category: "animals",
        title: "The Beautiful World of Dogs",
        description: "Discover amazing dog breeds, their personalities and the special bond they share with humans.",
        image: "https://images.unsplash.com/photo-1543466835-00a7907e9de1?w=1000"
    },
    {
        category: "travel",
        title: "Discover Beautiful Mountains",
        description: "Explore breathtaking landscapes and beautiful destinations around the world.",
        image: "https://images.unsplash.com/photo-1470770841072-f978cf4d019e?w=1000"
    },
    {
        category: "fashion",
        title: "Modern Fashion Inspiration",
        description: "Explore clothing styles, fashion inspiration and creative everyday outfits.",
        image: "https://images.unsplash.com/photo-1483985988355-763728e1935b?w=1000"
    },
    {
        category: "food",
        title: "Delicious Food Inspiration",
        description: "Discover delicious meals, beautiful food photography and cooking inspiration.",
        image: "https://images.unsplash.com/photo-1504674900247-0877df9cc836?w=1000"
    },
    {
        category: "cars",
        title: "The World of Luxury Cars",
        description: "Explore beautiful automobiles, modern designs and automotive innovation.",
        image: "https://images.unsplash.com/photo-1492144534655-ae79c964c9d7?w=1000"
    },
    {
        category: "nature",
        title: "The Beauty of Green Forests",
        description: "Enjoy peaceful forests, natural landscapes and the wonders of our planet.",
        image: "https://images.unsplash.com/photo-1441974231531-c6227db76b6e?w=1000"
    },
    {
        category: "lifestyle",
        title: "Beauty and Lifestyle Inspiration",
        description: "Discover beauty inspiration, skincare, wellness and everyday lifestyle ideas.",
        image: "https://images.unsplash.com/photo-1522335789203-aabd1fc54bc9?w=1000"
    },
    {
        category: "travel",
        title: "Beautiful Places to Explore",
        description: "Find inspiration for your next adventure through amazing places and scenery.",
        image: "https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?w=1000"
    },
    {
        category: "animals",
        title: "Amazing Wildlife",
        description: "Discover fascinating wildlife and the incredible animals sharing our planet.",
        image: "https://images.unsplash.com/photo-1517849845537-4d257902454a?w=1000"
    },
    {
        category: "fashion",
        title: "Everyday Style Ideas",
        description: "Get inspired by modern outfits, personal style and creative fashion ideas.",
        image: "https://images.unsplash.com/photo-1490481651871-ab68de25d43d?w=1000"
    },
    {
        category: "cars",
        title: "Beautiful Automotive Design",
        description: "Discover stunning vehicle designs and the creativity behind modern cars.",
        image: "https://images.unsplash.com/photo-1503376780353-7e6692767b70?w=1000"
    },
    {
        category: "food",
        title: "Fresh and Beautiful Meals",
        description: "Explore food photography and discover inspiration for your next meal.",
        image: "https://images.unsplash.com/photo-1547592180-85f173990554?w=1000"
    },
    {
        category: "nature",
        title: "Amazing Natural Landscapes",
        description: "Discover the peaceful beauty of nature and wonderful outdoor destinations.",
        image: "https://images.unsplash.com/photo-1472396961693-142e6e269027?w=1000"
    },
    {
        category: "lifestyle",
        title: "Creative Everyday Living",
        description: "Explore beautiful spaces, everyday inspiration and modern living ideas.",
        image: "https://images.unsplash.com/photo-1616486338812-3dadae4b4ace?w=1000"
    },
    {
        category: "travel",
        title: "Beautiful Beach Destinations",
        description: "Explore stunning coastlines, tropical scenery and peaceful beaches.",
        image: "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?w=1000"
    },
    {
        category: "animals",
        title: "The Wonderful World of Cats",
        description: "Discover adorable cats, their behaviour and the joy of having pets.",
        image: "https://images.unsplash.com/photo-1514888286974-6c03e2ca1dba?w=1000"
    },
    {
        category: "fashion",
        title: "Fashion Details and Accessories",
        description: "Discover accessories, personal style and beautiful fashion details.",
        image: "https://images.unsplash.com/photo-1491553895911-0055eca6402d?w=1000"
    },
    {
        category: "food",
        title: "Beautiful Breakfast Ideas",
        description: "Get inspired by colourful breakfasts and delicious food ideas.",
        image: "https://images.unsplash.com/photo-1533089860892-a7c6f0a88666?w=1000"
    }
];

document.addEventListener("DOMContentLoaded", function () {

    const feed = document.getElementById("discoveryFeed");
    const filters = document.getElementById("discoveryFilters");
    const loadMoreButton = document.getElementById("loadMoreDiscoveries");

    if (!feed || !filters || !loadMoreButton) {
        return;
    }

    let activeCategory = "all";
    let visibleCount = 8;

    function getFilteredDiscoveries() {

        if (activeCategory === "all") {
            return discoveries;
        }

        return discoveries.filter(item =>
            item.category === activeCategory
        );
    }

    function renderDiscoveries() {

        const filtered = getFilteredDiscoveries();

        feed.innerHTML = "";

        const visibleItems = filtered.slice(0, visibleCount);

        visibleItems.forEach(function (item) {

            const card = document.createElement("article");

            card.className = "discovery-card";

            card.innerHTML = `
                <a class="discovery-image-link"
                   href="category.html?category=${encodeURIComponent(item.category)}">

                    <img
                        src="${item.image}"
                        alt="${item.title}"
                        loading="lazy"
                    >

                </a>

                <div class="discovery-caption">

                    <span class="discovery-category">
                        ${item.category.toUpperCase()}
                    </span>

                    <h3>${item.title}</h3>

                    <p>${item.description}</p>

                    <a class="discovery-more"
                       href="category.html?category=${encodeURIComponent(item.category)}">
                        Explore More →
                    </a>

                </div>
            `;

            feed.appendChild(card);

        });

        loadMoreButton.style.display =
            visibleCount >= filtered.length ? "none" : "block";
    }

    filters.addEventListener("click", function (event) {

        const button = event.target.closest("[data-filter]");

        if (!button) return;

        activeCategory = button.dataset.filter;
        visibleCount = 8;

        filters.querySelectorAll("[data-filter]").forEach(function (item) {
            item.classList.remove("active");
        });

        button.classList.add("active");

        renderDiscoveries();

    });

    loadMoreButton.addEventListener("click", function () {

        visibleCount += 8;

        renderDiscoveries();

    });

    renderDiscoveries();

});

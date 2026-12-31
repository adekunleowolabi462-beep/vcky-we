/* ==========================================
   VICKY WEB - CATEGORY CONTENT ENGINE
========================================== */

const categoryData = {

    animals: {
        title: "🐶 Animal World",
        description: "Discover beautiful animals, adorable pets, fascinating wildlife and amazing creatures from around the world.",
        topics: ["All", "Dogs", "Cats", "Wildlife", "Birds"],
        items: [
            {
                topic: "Dogs",
                title: "The Wonderful World of Dogs",
                description: "Discover different dog breeds and the special bond between dogs and people.",
                image: "https://images.unsplash.com/photo-1543466835-00a7907e9de1?w=1000"
            },
            {
                topic: "Cats",
                title: "Beautiful Cats",
                description: "Explore adorable cats, their personalities and fascinating behaviour.",
                image: "https://images.unsplash.com/photo-1514888286974-6c03e2ca1dba?w=1000"
            },
            {
                topic: "Wildlife",
                title: "Wildlife Adventures",
                description: "Discover the incredible beauty of animals living in the wild.",
                image: "https://images.unsplash.com/photo-1549366021-9f761d450615?w=1000"
            },
            {
                topic: "Birds",
                title: "Beautiful Birds",
                description: "Explore colourful birds and the amazing diversity of birdlife.",
                image: "https://images.unsplash.com/photo-1444464666168-49d633b86797?w=1000"
            },
            {
                topic: "Wildlife",
                title: "Amazing Lions",
                description: "Learn about one of the most fascinating animals in the wild.",
                image: "https://images.unsplash.com/photo-1546182990-dffeafbe841d?w=1000"
            }
        ]
    },

    fashion: {
        title: "👗 Fashion & Style",
        description: "Explore clothing, shoes, hairstyles, accessories, fashion inspiration and modern trends.",
        topics: ["All", "Clothing", "Shoes", "Accessories", "Beauty"],
        items: [
            {
                topic: "Clothing",
                title: "Modern Fashion Inspiration",
                description: "Discover beautiful outfits and modern everyday fashion.",
                image: "https://images.unsplash.com/photo-1483985988355-763728e1935b?w=1000"
            },
            {
                topic: "Shoes",
                title: "Sneakers and Footwear",
                description: "Explore stylish footwear and creative shoe designs.",
                image: "https://images.unsplash.com/photo-1491553895911-0055eca6402d?w=1000"
            },
            {
                topic: "Accessories",
                title: "Fashion Accessories",
                description: "Discover bags, watches, jewellery and other fashion accessories.",
                image: "https://images.unsplash.com/photo-1490481651871-ab68de25d43d?w=1000"
            },
            {
                topic: "Beauty",
                title: "Beauty and Personal Style",
                description: "Explore beauty inspiration and creative personal styling.",
                image: "https://images.unsplash.com/photo-1522335789203-aabd1fc54bc9?w=1000"
            }
        ]
    },

    cars: {
        title: "🚗 Cars & Technology",
        description: "Explore luxury cars, beautiful vehicles, automotive designs, gadgets and modern technology.",
        topics: ["All", "Luxury Cars", "Sports Cars", "Technology"],
        items: [
            {
                topic: "Luxury Cars",
                title: "Luxury Automobile Designs",
                description: "Discover elegant vehicles and impressive automotive designs.",
                image: "https://images.unsplash.com/photo-1492144534655-ae79c964c9d7?w=1000"
            },
            {
                topic: "Sports Cars",
                title: "Beautiful Sports Cars",
                description: "Explore stylish sports cars and exciting automotive designs.",
                image: "https://images.unsplash.com/photo-1503376780353-7e6692767b70?w=1000"
            },
            {
                topic: "Technology",
                title: "Modern Technology",
                description: "Discover innovative gadgets and technology changing everyday life.",
                image: "https://images.unsplash.com/photo-1519389950473-47ba0277781c?w=1000"
            }
        ]
    },

    travel: {
        title: "🌍 Travel & Beautiful Places",
        description: "Explore beautiful countries, beaches, mountains, hotels and unforgettable destinations.",
        topics: ["All", "Beaches", "Mountains", "Cities", "Nature"],
        items: [
            {
                topic: "Mountains",
                title: "Beautiful Mountain Landscapes",
                description: "Discover breathtaking mountain views and peaceful destinations.",
                image: "https://images.unsplash.com/photo-1470770841072-f978cf4d019e?w=1000"
            },
            {
                topic: "Beaches",
                title: "Tropical Beach Destinations",
                description: "Explore beautiful coastlines and relaxing beach destinations.",
                image: "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?w=1000"
            },
            {
                topic: "Cities",
                title: "Amazing Cities Around the World",
                description: "Discover beautiful architecture and exciting city destinations.",
                image: "https://images.unsplash.com/photo-1519501025264-65ba15a82390?w=1000"
            },
            {
                topic: "Nature",
                title: "Explore the Great Outdoors",
                description: "Find inspiration in wonderful natural destinations.",
                image: "https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?w=1000"
            }
        ]
    },

    food: {
        title: "🍕 Food & Cooking",
        description: "Discover delicious meals, food photography, cooking inspiration and recipes.",
        topics: ["All", "Meals", "Breakfast", "Desserts", "Healthy Food"],
        items: [
            {
                topic: "Meals",
                title: "Delicious Meals",
                description: "Explore delicious dishes and beautiful food inspiration.",
                image: "https://images.unsplash.com/photo-1504674900247-0877df9cc836?w=1000"
            },
            {
                topic: "Breakfast",
                title: "Beautiful Breakfast Ideas",
                description: "Discover colourful breakfasts and tasty morning meal ideas.",
                image: "https://images.unsplash.com/photo-1533089860892-a7c6f0a88666?w=1000"
            },
            {
                topic: "Desserts",
                title: "Sweet Desserts",
                description: "Explore delicious desserts and sweet treats.",
                image: "https://images.unsplash.com/photo-1551024506-0bccd828d307?w=1000"
            },
            {
                topic: "Healthy Food",
                title: "Fresh and Healthy Food",
                description: "Discover fresh ingredients and healthy food inspiration.",
                image: "https://images.unsplash.com/photo-1512621776951-a57141f2eefd?w=1000"
            }
        ]
    },

    nature: {
        title: "🌳 Nature & Wildlife",
        description: "Discover beautiful forests, natural landscapes, plants, rivers and the wonders of our planet.",
        topics: ["All", "Forests", "Flowers", "Landscapes", "Wildlife"],
        items: [
            {
                topic: "Forests",
                title: "Beautiful Green Forests",
                description: "Enjoy the peaceful beauty of green forests and natural environments.",
                image: "https://images.unsplash.com/photo-1441974231531-c6227db76b6e?w=1000"
            },
            {
                topic: "Flowers",
                title: "Beautiful Flowers",
                description: "Explore colourful flowers and the beauty of nature.",
                image: "https://images.unsplash.com/photo-1490750967868-88aa4486c946?w=1000"
            },
            {
                topic: "Landscapes",
                title: "Amazing Natural Landscapes",
                description: "Discover beautiful scenery and peaceful natural places.",
                image: "https://images.unsplash.com/photo-1472396961693-142e6e269027?w=1000"
            }
        ]
    },

    lifestyle: {
        title: "✨ Lifestyle & Beauty",
        description: "Find inspiration in beauty, skincare, fitness, wellness, personal style and everyday living.",
        topics: ["All", "Beauty", "Skincare", "Fitness", "Living"],
        items: [
            {
                topic: "Beauty",
                title: "Beauty Inspiration",
                description: "Discover beauty ideas and personal care inspiration.",
                image: "https://images.unsplash.com/photo-1522335789203-aabd1fc54bc9?w=1000"
            },
            {
                topic: "Skincare",
                title: "Skincare Inspiration",
                description: "Explore skincare routines and everyday beauty ideas.",
                image: "https://images.unsplash.com/photo-1608248543803-ba4f8c70ae0b?w=1000"
            },
            {
                topic: "Fitness",
                title: "Fitness and Wellness",
                description: "Discover fitness inspiration and healthy lifestyle ideas.",
                image: "https://images.unsplash.com/photo-1534438327276-14e5300c3a48?w=1000"
            },
            {
                topic: "Living",
                title: "Beautiful Living Spaces",
                description: "Explore interior inspiration and modern everyday living.",
                image: "https://images.unsplash.com/photo-1616486338812-3dadae4b4ace?w=1000"
            }
        ]
    }

};


/* ==========================================
   CATEGORY PAGE DISPLAY
========================================== */

document.addEventListener("DOMContentLoaded", function () {

    const title = document.getElementById("categoryTitle");
    const description = document.getElementById("categoryDescription");
    const topicsContainer = document.getElementById("categoryTopics");
    const feed = document.getElementById("categoryFeed");

    if (!title || !description || !topicsContainer || !feed) {
        return;
    }

    const params = new URLSearchParams(window.location.search);
    const category = params.get("category");

    const data = categoryData[category];

    if (!data) {

        title.textContent = "Discover VICKY WEB";

        description.textContent =
            "Choose a category from our homepage to explore pictures and inspiration.";

        topicsContainer.innerHTML = "";

        feed.innerHTML = `
            <p>We couldn't find that category.</p>
            <a href="home.html">Return to homepage</a>
        `;

        return;
    }

    title.textContent = data.title;
    description.textContent = data.description;

    let activeTopic = "All";

    function renderTopics() {

        topicsContainer.innerHTML = "";

        data.topics.forEach(function (topic) {

            const button = document.createElement("button");

            button.type = "button";
            button.textContent = topic;

            if (topic === activeTopic) {
                button.classList.add("active");
            }

            button.addEventListener("click", function () {

                activeTopic = topic;

                renderTopics();
                renderFeed();

            });

            topicsContainer.appendChild(button);

        });

    }

    function renderFeed() {

        feed.innerHTML = "";

        const filteredItems = activeTopic === "All"
            ? data.items
            : data.items.filter(item => item.topic === activeTopic);

        if (filteredItems.length === 0) {

            feed.innerHTML = "<p>No pictures available in this topic yet.</p>";

            return;
        }

        filteredItems.forEach(function (item) {

            const card = document.createElement("article");

            card.className = "category-card";

            const img = document.createElement("img");
            img.src = item.image;
            img.alt = item.title;
            img.loading = "lazy";

            const content = document.createElement("div");
            content.className = "category-card-content";

            const topic = document.createElement("small");
            topic.textContent = item.topic.toUpperCase();

            const heading = document.createElement("h3");
            heading.textContent = item.title;

            const paragraph = document.createElement("p");
            paragraph.textContent = item.description;

            content.append(topic, heading, paragraph);
            card.append(img, content);

            feed.appendChild(card);

        });

    }

    renderTopics();
    renderFeed();

});

import { auth, db } from "./firebase.js";

import {
    onAuthStateChanged,
    signOut
} from "https://www.gstatic.com/firebasejs/11.10.0/firebase-auth.js";

import {
    collection,
    addDoc,
    doc,
    getDocs,
    query,
    orderBy,
    limit,
    startAfter,
    serverTimestamp
} from "https://www.gstatic.com/firebasejs/11.10.0/firebase-firestore.js";

const cloudName = "gmgyppqi";
const uploadPreset = "vicky_web_uploads";

let currentUser = null;
let lastVisiblePost = null;
let isLoadingPosts = false;
let hasMorePosts = true;

const POSTS_PER_PAGE = 8;

const postsContainer = document.getElementById("postsContainer");
const publishButton = document.getElementById("publishPost");

const loadingMessage = document.createElement("p");
loadingMessage.textContent = "Loading more posts...";
loadingMessage.className = "feed-loading";

const endMessage = document.createElement("p");
endMessage.textContent = "You're all caught up! More posts will appear here as members share.";
endMessage.className = "feed-end";

if (postsContainer) {
    postsContainer.after(loadingMessage);
    loadingMessage.after(endMessage);
    loadingMessage.hidden = true;
    endMessage.hidden = true;
}

// MEMBER LOGIN
onAuthStateChanged(auth, async (user) => {
    if (!user) {
        window.location.href = "login.html";
        return;
    }

    currentUser = user;

    const welcomeName = document.getElementById("welcomeName");

    if (welcomeName) {
        welcomeName.textContent =
            "Hello, " + (user.displayName || user.email);
    }

    await loadPosts(true);
});

// INFINITE SCROLL
const feedObserver = new IntersectionObserver((entries) => {
    if (entries[0].isIntersecting && hasMorePosts && !isLoadingPosts) {
        loadPosts(false);
    }
}, {
    root: null,
    rootMargin: "500px",
    threshold: 0
});

if (loadingMessage) {
    feedObserver.observe(loadingMessage);
}

// LOAD POSTS FROM FIREBASE
async function loadPosts(reset = false) {
    if (!postsContainer || isLoadingPosts) return;

    if (!reset && !hasMorePosts) return;

    isLoadingPosts = true;
    loadingMessage.hidden = false;
    endMessage.hidden = true;

    if (reset) {
        postsContainer.replaceChildren();
        lastVisiblePost = null;
        hasMorePosts = true;
    }

    try {
        const postsRef = collection(db, "posts");

        let postsQuery;

        if (lastVisiblePost) {
            postsQuery = query(
                postsRef,
                orderBy("createdAt", "desc"),
                startAfter(lastVisiblePost),
                limit(POSTS_PER_PAGE)
            );
        } else {
            postsQuery = query(
                postsRef,
                orderBy("createdAt", "desc"),
                limit(POSTS_PER_PAGE)
            );
        }

        const snapshot = await getDocs(postsQuery);

        if (!snapshot.empty) {
            lastVisiblePost = snapshot.docs[snapshot.docs.length - 1];

            snapshot.docs.forEach((postDocument) => {
                const post = postDocument.data();
                displayPost(post);
            });

            if (snapshot.docs.length < POSTS_PER_PAGE) {
                hasMorePosts = false;
            }
        } else {
            hasMorePosts = false;
        }

        if (!hasMorePosts) {
            feedObserver.unobserve(loadingMessage);
            endMessage.hidden = false;
        }

    } catch (error) {
        console.error("Could not load posts:", error);
        loadingMessage.textContent =
            "Unable to load posts. Please refresh the page.";
    }

    loadingMessage.hidden = true;
    isLoadingPosts = false;
}

// DISPLAY EACH POST
function displayPost(post) {
    const card = document.createElement("article");
    card.className = "post-card";

    const heading = document.createElement("h3");
    heading.textContent = post.userName || "VICKY WEB Member";

    const paragraph = document.createElement("p");
    paragraph.textContent = post.text || "";

    card.appendChild(heading);
    card.appendChild(paragraph);

    if (post.imageURL) {
        const image = document.createElement("img");

        image.src = post.imageURL;
        image.alt = "Member's shared picture";
        image.loading = "lazy";

        card.appendChild(image);
    }

    postsContainer.appendChild(card);
}

// PUBLISH A POST
publishButton.addEventListener("click", async () => {
    const text = document.getElementById("postText").value.trim();
    const imageFile = document.getElementById("postImage").files[0];
    const status = document.getElementById("postStatus");

    if (!currentUser) {
        status.textContent = "Please log in first.";
        return;
    }

    if (!text && !imageFile) {
        status.textContent = "Write something or select a picture.";
        return;
    }

    if (imageFile) {
        if (!["image/jpeg", "image/png", "image/webp"].includes(imageFile.type)) {
            status.textContent = "Choose a JPG, PNG or WEBP picture.";
            return;
        }

        if (imageFile.size > 5 * 1024 * 1024) {
            status.textContent = "Picture must be smaller than 5MB.";
            return;
        }
    }

    status.textContent = "Publishing your post...";
    publishButton.disabled = true;

    try {
        let imageURL = "";

        if (imageFile) {
            const formData = new FormData();

            formData.append("file", imageFile);
            formData.append("upload_preset", uploadPreset);

            const response = await fetch(
                `https://api.cloudinary.com/v1_1/${cloudName}/image/upload`,
                {
                    method: "POST",
                    body: formData
                }
            );

            const result = await response.json();

            if (!response.ok) {
                throw new Error(result.error?.message || "Image upload failed.");
            }

            imageURL = result.secure_url;
        }

        await addDoc(collection(db, "posts"), {
            userId: currentUser.uid,
            userName: currentUser.displayName || currentUser.email,
            text: text,
            imageURL: imageURL,
            createdAt: serverTimestamp()
        });

        document.getElementById("postText").value = "";
        document.getElementById("postImage").value = "";

        status.textContent = "Your post has been published!";

        await loadPosts(true);

    } catch (error) {
        status.textContent = "Error: " + error.message;
    }

    publishButton.disabled = false;
});

// LOG OUT
document.getElementById("logoutBtn").addEventListener("click", async () => {
    await signOut(auth);
    window.location.href = "login.html";
});

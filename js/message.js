import { auth, db } from "./firebase.js";

import {
    onAuthStateChanged
} from "https://www.gstatic.com/firebasejs/11.10.0/firebase-auth.js";

import {
    collection,
    getDocs,
    addDoc,
    query,
    orderBy,
    onSnapshot,
    serverTimestamp
} from "https://www.gstatic.com/firebasejs/11.10.0/firebase-firestore.js";

const usersList = document.getElementById("usersList");
const messagesBox = document.getElementById("messages");
const chatTitle = document.getElementById("chatTitle");
const messageForm = document.getElementById("messageForm");
const messageInput = document.getElementById("messageInput");
const sendButton = document.getElementById("sendButton");

let currentUser = null;
let selectedUser = null;
let unsubscribeMessages = null;

onAuthStateChanged(auth, async (user) => {
    if (!user) {
        window.location.href = "login.html";
        return;
    }

    currentUser = user;
    loadUsers();
});

async function loadUsers() {
    try {
        const snapshot = await getDocs(collection(db, "users"));
        usersList.innerHTML = "";

        snapshot.forEach((userDoc) => {
            if (userDoc.id === currentUser.uid) return;

            const userData = userDoc.data();
            const button = document.createElement("div");

            button.className = "user";
            button.textContent = userData.fullName || userData.username || "VICKY WEB User";

            button.onclick = () => {
                document.querySelectorAll(".user").forEach(item =>
                    item.classList.remove("active")
                );

                button.classList.add("active");
                openChat(userDoc.id, button.textContent);
            };

            usersList.appendChild(button);
        });

        if (!usersList.children.length) {
            usersList.textContent = "No other users found.";
        }

    } catch (error) {
        usersList.textContent = "Error loading users: " + error.message;
    }
}

function openChat(otherUserId, otherUserName) {
    selectedUser = otherUserId;
    chatTitle.textContent = otherUserName;

    messageInput.disabled = false;
    sendButton.disabled = false;

    if (unsubscribeMessages) unsubscribeMessages();

    const conversationId = [currentUser.uid, otherUserId].sort().join("_");

    const messagesRef = collection(
        db, "conversations", conversationId, "messages"
    );

    const messagesQuery = query(messagesRef, orderBy("createdAt", "asc"));

    unsubscribeMessages = onSnapshot(messagesQuery, (snapshot) => {
        messagesBox.innerHTML = "";

        if (snapshot.empty) {
            messagesBox.textContent = "No messages yet. Say hello!";
            return;
        }

        snapshot.forEach((messageDoc) => {
            const data = messageDoc.data();
            const bubble = document.createElement("div");

            bubble.className = "message";

            if (data.senderId === currentUser.uid) {
                bubble.classList.add("mine");
            }

            bubble.textContent = data.text;
            messagesBox.appendChild(bubble);
        });

        messagesBox.scrollTop = messagesBox.scrollHeight;

    }, (error) => {
        messagesBox.textContent = "Message error: " + error.message;
    });
}

messageForm.addEventListener("submit", async (event) => {
    event.preventDefault();

    const text = messageInput.value.trim();

    if (!text || !selectedUser) return;

    const conversationId = [currentUser.uid, selectedUser].sort().join("_");

    sendButton.disabled = true;

    try {
        await addDoc(
            collection(db, "conversations", conversationId, "messages"),
            {
                text,
                senderId: currentUser.uid,
                receiverId: selectedUser,
                createdAt: serverTimestamp()
            }
        );

        messageInput.value = "";

    } catch (error) {
        alert("Could not send message: " + error.message);
    }

    sendButton.disabled = false;
});

import { auth, db } from "./firebase.js";

import {
    onAuthStateChanged
} from "https://www.gstatic.com/firebasejs/11.10.0/firebase-auth.js";

import {
    collection,
    doc,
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
    usersList.textContent = "Loading users...";

    try {
        const snapshot = await getDocs(collection(db, "users"));

        usersList.innerHTML = "";

        snapshot.forEach((userDoc) => {
            if (userDoc.id === currentUser.uid) return;

            const userData = userDoc.data();

            const button = document.createElement("div");
            button.className = "user";

            const name = userData.fullName || userData.username || "VICKY WEB user";
            button.textContent = name;

            button.addEventListener("click", () => {
                document.querySelectorAll(".user").forEach(item => {
                    item.classList.remove("active");
                });

                button.classList.add("active");
                openChat(userDoc.id, name);
            });

            usersList.appendChild(button);
        });

        if (!usersList.children.length) {
            usersList.textContent = "No other users registered yet.";
        }

    } catch (error) {
        usersList.textContent = "Could not load users: " + error.message;
    }
}

function openChat(otherUserId, otherUserName) {
    selectedUser = otherUserId;

    chatTitle.textContent = otherUserName;
    messagesBox.textContent = "Loading messages...";

    messageInput.disabled = false;
    sendButton.disabled = false;

    if (unsubscribeMessages) {
        unsubscribeMessages();
    }

    const members = [currentUser.uid, otherUserId].sort();
    const conversationId = members.join("_");

    const messagesRef = collection(
        db,
        "conversations",
        conversationId,
        "messages"
    );

    const messagesQuery = query(
        messagesRef,
        orderBy("createdAt", "asc")
    );

    unsubscribeMessages = onSnapshot(messagesQuery, (snapshot) => {
        messagesBox.innerHTML = "";

        if (snapshot.empty) {
            messagesBox.textContent = "Start your conversation!";
            return;
        }

        snapshot.forEach((messageDoc) => {
            const data = messageDoc.data();

            const bubble = document.createElement("div");
            bubble.className = "message";

            if (data.senderId === currentUser.uid) {
                bubble.classList.add("mine");
            }

            bubble.textContent = data.text || "";
            messagesBox.appendChild(bubble);
        });

        messagesBox.scrollTop = messagesBox.scrollHeight;

    }, (error) => {
        messagesBox.textContent = "Could not load messages: " + error.message;
    });
}

messageForm.addEventListener("submit", async (event) => {
    event.preventDefault();

    const text = messageInput.value.trim();

    if (!text || !selectedUser) return;

    const members = [currentUser.uid, selectedUser].sort();
    const conversationId = members.join("_");

    sendButton.disabled = true;

    try {
        await addDoc(
            collection(db, "conversations", conversationId, "messages"),
            {
                text: text,
                senderId: currentUser.uid,
                receiverId: selectedUser,
                createdAt: serverTimestamp()
            }
        );

        messageInput.value = "";

    } catch (error) {
        alert("Message could not be sent: " + error.message);
    }

    sendButton.disabled = false;
});

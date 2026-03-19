import { initializeApp } from "https://www.gstatic.com/firebasejs/12.10.0/firebase-app.js";
import { getFirestore, collection, addDoc, serverTimestamp } from "https://www.gstatic.com/firebasejs/12.10.0/firebase-firestore.js";

const firebaseConfig = {
  apiKey: "AIzaSyBMUQoN1y1yem-PvO68fhH8lKYyF4V0-_w",
  authDomain: "codemate-homepage.firebaseapp.com",
  projectId: "codemate-homepage",
  storageBucket: "codemate-homepage.firebasestorage.app",
  messagingSenderId: "946564025113",
  appId: "1:946564025113:web:7c862c01e426b266261388",
  measurementId: "G-NZDYK14XNL"
};

const app = initializeApp(firebaseConfig);
const db = getFirestore(app);

const form = document.querySelector(".contact-form");
const messageBox = document.querySelector(".form-message");

form.addEventListener("submit", async function (event) {
  event.preventDefault();

  const nameInput = form.querySelector('input[type="text"]');
  const emailInput = form.querySelector('input[type="email"]');
  const messageInput = form.querySelector("textarea");

  const name = nameInput.value.trim();
  const email = emailInput.value.trim();
  const message = messageInput.value.trim();

  if (!name || !email || !message) {
    messageBox.textContent = "모든 항목을 입력해주세요.";
    messageBox.className = "form-message error";
    messageBox.style.display = "block";
    return;
  }

  try {
    await addDoc(collection(db, "contacts"), {
      name,
      email,
      message,
      createdAt: serverTimestamp()
    });

    messageBox.textContent = "문의가 정상적으로 제출되었습니다!";
    messageBox.className = "form-message success";
    messageBox.style.display = "block";

    form.reset();
  } catch (error) {
    console.error("Firestore 저장 오류:", error);

    messageBox.textContent = "전송 중 오류가 발생했습니다. 다시 시도해주세요.";
    messageBox.className = "form-message error";
    messageBox.style.display = "block";
  }
});
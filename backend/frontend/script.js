const chat = document.getElementById("chat");

function addMessage(text, type) {
    const div = document.createElement("div");
    div.className = "msg " + type;
    div.innerText = text;
    chat.appendChild(div);
    chat.scrollTop = chat.scrollHeight;
}

let loadingDiv;

function showLoading() {
    loadingDiv = document.createElement("div");
    loadingDiv.className = "msg bot";
    loadingDiv.innerText = "🧠 Tutor is thinking...";
    chat.appendChild(loadingDiv);
    chat.scrollTop = chat.scrollHeight;
}

function removeLoading() {
    if (loadingDiv) {
        loadingDiv.remove();
        loadingDiv = null;
    }
}

async function askTutor() {
    const interests = document.getElementById("interests").value;
    const subject = document.getElementById("subject").value;
    const concept = document.getElementById("concept").value;
    const difficulty = document.getElementById("difficulty").value;

    // show user message
    addMessage(
        `You:\nInterests: ${interests}\nSubject: ${subject}\nConcept: ${concept}`,
        "user"
    );

    // 🧠 show loading animation
    showLoading();

    const res = await fetch("/tutor", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ interests, subject, concept, difficulty })
    });

    const data = await res.json();

    // ⛔ remove loading
    removeLoading();

    // show AI response
    addMessage(data.response, "bot");
}
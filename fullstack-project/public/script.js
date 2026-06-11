async function loadMessage() {
    try {
        const response = await fetch("/api/message");
        const data = await response.json();

        document.getElementById("message").textContent =
            data.message;
    } catch (error) {
        document.getElementById("message").textContent =
            "Failed to connect to backend";
    }
}

loadMessage();
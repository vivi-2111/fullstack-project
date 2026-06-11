async function loadItems() {
    try {
        const response = await fetch("/api/items");
        const data = await response.json();

        const container = document.getElementById("message");

        container.innerHTML = data.map(item =>
            `<p>${item.id}. ${item.name}</p>`
        ).join("");

    } catch (error) {
        document.getElementById("message").innerHTML =
            "<p>Failed to connect to backend.</p>";
    }
}

loadItems();
async function addItem() {
    const input = document.getElementById("itemName");
    const name = input.value;

    if (!name) {
        alert("Please enter item name");
        return;
    }

    await fetch("/api/items", {
        method: "POST",
        headers: {
            "Content-Type": "application/json"
        },
        body: JSON.stringify({ name })
    });

    input.value = "";
    loadItems(); // refresh UI instantly
}
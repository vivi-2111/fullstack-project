const express = require("express");

const app = express();
const PORT = 3000;

app.use(express.json());
app.use(express.static("public"));

let items = [
    { id: 1, name: "Item One" },
    { id: 2, name: "Item Two" },
    { id: 3, name: "Item Three" }
];

/* Test Route */
app.get("/test", (req, res) => {
    res.send("Server is working");
});

/* GET ALL */
app.get("/api/items", (req, res) => {
    res.json(items);
});

/* GET ONE */
app.get("/api/items/:id", (req, res) => {
    const item = items.find(i => i.id == req.params.id);

    if (!item) {
        return res.status(404).json({
            message: "Item not found"
        });
    }

    res.json(item);
});

/* POST CREATE */
app.post("/api/items", (req, res) => {
    const { name } = req.body;

    if (!name) {
        return res.status(400).json({
            message: "Name is required"
        });
    }

    const newItem = {
        id: items.length + 1,
        name: name
    };

    items.push(newItem);

    res.status(201).json({
        success: true,
        item: newItem
    });
});

/* Additional Message Route */
app.get("/api/message", (req, res) => {
    res.json({
        message: "Backend is working!"
    });
});

app.listen(PORT, () => {
    console.log(`Server running on http://localhost:${PORT}`);
});
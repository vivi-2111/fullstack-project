const express = require("express");

const app = express();
const PORT = 3000;

app.use(express.json());
app.use(express.static("public"));

/* GET API */
app.get("/api/message", (req, res) => {
    res.json({
        success: true,
        message: "Hello from Express Backend!"
    });
});

/* POST API */
app.post("/api/message", (req, res) => {
    const { name } = req.body;

    res.json({
        success: true,
        message: `Welcome ${name}`
    });
});

/* Health Check */
app.get("/api/health", (req, res) => {
    res.json({
        status: "Server Running"
    });
});

app.listen(PORT, () => {
    console.log(`Server running on http://localhost:${PORT}`);
});
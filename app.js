
const express = require("express");

const app = express();
const PORT = 3000;

app.get("/", (req, res) => {
    res.send(`
     <h1>Hello from Jenkins CI/CD - Version 2!!!</h1>
        <p>Application deployed successfully using Docker.</p>
    `);
});

app.get("/health", (req, res) => {
    res.json({ status: "healthy" });
});

app.listen(PORT, "0.0.0.0", () => {
    console.log(`Server running on port ${PORT}`);
});

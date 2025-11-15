const express = require("express");
const app = express();

let notifications = [
    { title: "Welcome to home", body: "Hello user!" },
    { title: "Welcome", body: "Hello user!" }
];

app.get("/notifications", (req, res) => {
    res.json(notifications);
    notifications = [];  
});

app.listen(3000, () => console.log("Server running on 3000"));

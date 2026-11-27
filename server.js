
const express = require("express");
const app = express();
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.get("/", (req, res) => {
    res.send("Welcome to WabiSkills 9th Round!");
});
app.post("/register", (req, res) => {
 const { fullName, email, course } = req.body;
 res.status(201).json({
        message: "Student registered successfully!",
        student: {
            fullName: fullName,
            email: email,
            course: course
        }
    });
});


const PORT = 3000;

app.listen(PORT, () => {
    console.log(`Server is running on http://localhost:${PORT}`);
});

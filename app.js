const express = require("express");

const app = express();

const blogRoutes = require("./routes/blogRoutes");

app.use(express.json());

app.get("/", (req, res) => {
    res.send("Blog API Running...");
});

app.use("/api/blogs", blogRoutes);

const PORT = 3000;

app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
});
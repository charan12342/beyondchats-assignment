const express = require("express");
const mongoose = require("mongoose");
const Article = require("./Article");

const app = express();
app.use(express.json());

// MongoDB connection
mongoose
  .connect(
    "mongodb+srv://saicharanbunny803_db_user:bw2iuKz38ea3nNNw@cluster0.jcohqtr.mongodb.net/blogsDB"
  )
  .then(() => console.log("MongoDB connected"))
  .catch((err) => console.error(err));

// Home route
app.get("/", (req, res) => {
  res.send("Backend running successfully");
});

// 🔥 ARTICLES API (THIS WAS MISSING)
app.get("/articles", async (req, res) => {
  try {
    const articles = await Article.find();
    res.json(articles);
  } catch (error) {
    res.status(500).json({ error: "Failed to fetch articles" });
  }
});

app.listen(3000, () => {
  console.log("Server running on port 3000");
});

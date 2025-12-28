const axios = require("axios");
const cheerio = require("cheerio");
const mongoose = require("mongoose");
const Article = require("./Article");

async function scrapeAndSave() {
  try {
    await mongoose.connect(
      "mongodb+srv://saicharanbunny803_db_user:bw2iuKz38ea3nNNw@cluster0.jcohqtr.mongodb.net/blogsDB"
    );
    console.log("MongoDB connected for scraping");

    const url = "https://beyondchats.com/blogs/";
    const response = await axios.get(url);
    const $ = cheerio.load(response.data);

    let count = 0;

    const links = $("a").toArray();

    for (const element of links) {
      const title = $(element).text().trim();
      let link = $(element).attr("href");

      if (
        title &&
        link &&
        link.includes("/blogs/") &&
        !link.includes("/tag/") &&
        !link.endsWith("/blogs/") &&
        count < 5
      ) {
        if (link.startsWith("/")) {
          link = "https://beyondchats.com" + link;
        }

        await Article.create({ title, link });
        count++;
      }
    }

    console.log("Blogs saved to database");
    process.exit(0);
  } catch (error) {
    console.error("Error:", error.message);
    process.exit(1);
  }
}

scrapeAndSave();

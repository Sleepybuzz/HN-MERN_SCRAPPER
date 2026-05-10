const axios = require("axios");
const cheerio = require("cheerio");
const Story = require("../models/Story");

const HN_URL = "https://news.ycombinator.com";

const scrapeHackerNews = async () => {
  const { data } = await axios.get(HN_URL, {
    headers: {
      "User-Agent":
        "Mozilla/5.0 (compatible; HN-Scraper/1.0; +https://github.com)",
    },
    timeout: 10000,
  });

  const $ = cheerio.load(data);
  const stories = [];

  $(".athing").each((index, element) => {
    if (index >= 10) return false;

    const row = $(element);
    const nextRow = row.next("tr");

    const titleCell = row.find(".titleline > a").first();
    const title = titleCell.text().trim();
    const url = titleCell.attr("href") || "";

    const hnId = row.attr("id") || "";

    const subtext = nextRow.find(".subtext");
    const pointsText = subtext.find(".score").text().trim();
    const points = pointsText ? parseInt(pointsText.replace(" points", "").replace(" point", ""), 10) : 0;

    const author = subtext.find(".hnuser").text().trim() || "unknown";
    const postedAt = subtext.find(".age").attr("title") || subtext.find(".age a").text().trim() || "";

    if (title) {
      stories.push({ title, url, points, author, postedAt, hnId, rank: index + 1 });
    }
  });

  return stories;
};

const runScraper = async (req, res) => {
  const stories = await scrapeHackerNews();

  const upsertOps = stories.map((story) => ({
    updateOne: {
      filter: { hnId: story.hnId },
      update: { $set: story },
      upsert: true,
    },
  }));

  await Story.bulkWrite(upsertOps);

  if (res) {
    res.status(200).json({
      success: true,
      message: `Successfully scraped and saved ${stories.length} stories`,
      count: stories.length,
    });
  }

  return stories;
};

const scrapeOnStartup = async () => {
  console.log("Running initial scrape on startup...");
  const stories = await scrapeHackerNews();

  const upsertOps = stories.map((story) => ({
    updateOne: {
      filter: { hnId: story.hnId },
      update: { $set: story },
      upsert: true,
    },
  }));

  await Story.bulkWrite(upsertOps);
  console.log(`Startup scrape complete: ${stories.length} stories saved.`);
};

module.exports = { runScraper, scrapeOnStartup };

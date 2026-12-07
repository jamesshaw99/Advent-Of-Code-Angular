const express = require("express");
const { scrapeChallengeData } = require("./scrape");
const {
  readCachedDescription,
  writeCachedDescription,
} = require("./cache");
const { getOrFetchInput, LoginPageError } = require("./aoc-client");
const app = express();
const port = 3000;

const cors = require("cors");
app.use(cors());

require('dotenv').config();

const sessionKey = process.env.SESSION_KEY;

function isValidYearDay(year, day) {
  return /^\d{4}$/.test(year) && /^\d{1,2}$/.test(day);
}

function parseDays(daysParam) {
  return String(daysParam || '')
    .split(',')
    .map((day) => parseInt(day, 10))
    .filter((day) => Number.isInteger(day) && day > 0);
}

app.get('/challenge/:year/batch', async (req, res) => {
  const year = req.params.year;
  const days = parseDays(req.query.days);

  if (!/^\d{4}$/.test(year) || !days.length) {
    res.status(400).send('Invalid year/days');
    return;
  }

  const results = {};
  let fetchedAny = false;
  for (const day of days) {
    try {
      const { data, wasFetched } = await getOrFetchInput(year, day, sessionKey, { delay: fetchedAny });
      results[day] = data;
      if (wasFetched) {
        fetchedAny = true;
      }
    } catch (error) {
      console.error(error);
      results[day] = null;
    }
  }
  res.json(results);
});

app.get('/challenge/:year/:day', async (req, res) => {
  const year = req.params.year;
  const day = req.params.day;

  if (!isValidYearDay(year, day)) {
    res.status(400).send('Invalid year/day');
    return;
  }

  try {
    const { data } = await getOrFetchInput(year, day, sessionKey);
    res.json(data);
  } catch (error) {
    if (error instanceof LoginPageError) {
      res.status(401).send(error.message);
      return;
    }
    console.error(error);
    res.status(500).send('Error fetching challenge data');
  }
});

app.get("/scrape/:year/:day", async (req, res) => {
  const { year, day } = req.params;

  if (!isValidYearDay(year, day)) {
    res.status(400).send('Invalid year/day');
    return;
  }

  const cached = readCachedDescription(year, day);
  if (cached && cached.part2Description) {
    res.json(cached);
    return;
  }

  try {
    const data = await scrapeChallengeData(year, day);
    writeCachedDescription(year, day, data);
    res.json(data);
  } catch (error) {
    if (error instanceof LoginPageError) {
      res.status(401).send(error.message);
      return;
    }
    res.status(500).send(`Error scraping challenge data: ${error}`);
  }
});

app.listen(port, () => {
  console.log(`Server is running on http://localhost:${port}`);
});

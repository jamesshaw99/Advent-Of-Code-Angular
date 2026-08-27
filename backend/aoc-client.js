const axios = require('axios');
const cache = require('./cache');

const AOC_USER_AGENT = 'github.com/jamesshaw99/Advent-Of-Code-Angular by jamesshaw99';
const BATCH_FETCH_DELAY_MS = 2000;

class LoginPageError extends Error {}

function sleep(ms) {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

function looksLikeLoginPage(text) {
  return typeof text === 'string' && /<html|please log in/i.test(text);
}

async function fetchPuzzleInput(year, day, sessionKey) {
  const response = await axios.get(`https://adventofcode.com/${year}/day/${day}/input`, {
    headers: {
      'Cookie': `session=${sessionKey}`,
      'User-Agent': AOC_USER_AGENT,
    },
    responseType: 'text',
  });
  return response.data;
}

async function getOrFetchInput(year, day, sessionKey, { delay = false } = {}) {
  const cached = cache.readCachedInput(year, day);
  if (cached !== null) {
    return { data: cached, wasFetched: false };
  }

  if (delay) {
    await sleep(BATCH_FETCH_DELAY_MS);
  }

  const data = await fetchPuzzleInput(year, day, sessionKey);
  if (looksLikeLoginPage(data)) {
    throw new LoginPageError('AoC session is invalid or expired — check SESSION_KEY');
  }
  cache.writeCachedInput(year, day, data);
  return { data, wasFetched: true };
}

module.exports = {
  AOC_USER_AGENT,
  BATCH_FETCH_DELAY_MS,
  LoginPageError,
  fetchPuzzleInput,
  getOrFetchInput,
  looksLikeLoginPage,
};

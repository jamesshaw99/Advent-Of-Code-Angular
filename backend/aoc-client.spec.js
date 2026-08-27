const axios = require('axios');
const { fetchPuzzleInput, AOC_USER_AGENT, looksLikeLoginPage } = require('./aoc-client');

describe('fetchPuzzleInput', () => {
  afterEach(() => {
    vi.restoreAllMocks();
  });

  it('sends the expected URL, Cookie, and User-Agent headers', async () => {
    vi.spyOn(axios, 'get').mockResolvedValue({ data: 'puzzle input text' });

    const result = await fetchPuzzleInput(2024, 5, 'my-session');

    expect(axios.get).toHaveBeenCalledWith(
      'https://adventofcode.com/2024/day/5/input',
      {
        headers: {
          Cookie: 'session=my-session',
          'User-Agent': AOC_USER_AGENT,
        },
        responseType: 'text',
      }
    );
    expect(result).toBe('puzzle input text');
  });
});

describe('looksLikeLoginPage', () => {
  it('detects a login page response', () => {
    expect(looksLikeLoginPage('<html><body>please log in</body></html>')).toBe(true);
  });

  it('treats real puzzle input as not a login page', () => {
    expect(looksLikeLoginPage('1\n2\n3\n')).toBe(false);
  });
});

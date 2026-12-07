const puppeteer = require('puppeteer');
const { scrapeChallengeData } = require('./scrape');
const { LoginPageError } = require('./aoc-client');

describe('scrapeChallengeData', () => {
  let browser;

  function mockPage(evaluateResult) {
    const page = {
      setUserAgent: vi.fn().mockResolvedValue(undefined),
      goto: vi.fn().mockResolvedValue(undefined),
      waitForSelector: vi.fn().mockResolvedValue(undefined),
      evaluate: vi.fn().mockResolvedValue(evaluateResult),
    };
    browser = {
      newPage: vi.fn().mockResolvedValue(page),
      setCookie: vi.fn().mockResolvedValue(undefined),
      close: vi.fn().mockResolvedValue(undefined),
    };
    vi.spyOn(puppeteer, 'launch').mockResolvedValue(browser);
  }

  afterEach(() => {
    vi.restoreAllMocks();
  });

  it('returns the challenge data without the login flag when logged in', async () => {
    // Arrange
    mockPage({ loggedIn: true, title: 'Day 1: Test', part1Description: '<p>one</p>', part2Description: '<p>two</p>' });

    // Act
    const result = await scrapeChallengeData(2026, 1);

    // Assert
    expect(result).toEqual({ title: 'Day 1: Test', part1Description: '<p>one</p>', part2Description: '<p>two</p>' });
    expect(browser.close).toHaveBeenCalled();
  });

  it('throws LoginPageError when the page was served logged out', async () => {
    // Arrange
    mockPage({ loggedIn: false, title: 'Day 1: Test', part1Description: '<p>one</p>', part2Description: '' });

    // Act
    const resultPromise = scrapeChallengeData(2026, 1);

    // Assert
    await expect(resultPromise).rejects.toBeInstanceOf(LoginPageError);
    expect(browser.close).toHaveBeenCalled();
  });
});

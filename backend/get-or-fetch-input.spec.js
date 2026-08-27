const axios = require('axios');
const cache = require('./cache');
const { getOrFetchInput, BATCH_FETCH_DELAY_MS, LoginPageError } = require('./aoc-client');

describe('getOrFetchInput', () => {
  afterEach(() => {
    vi.restoreAllMocks();
  });

  it('returns the cached value immediately without fetching', async () => {
    vi.spyOn(cache, 'readCachedInput').mockReturnValue('cached input');
    const getSpy = vi.spyOn(axios, 'get');

    const result = await getOrFetchInput(2024, 1, 'session');

    expect(result).toEqual({ data: 'cached input', wasFetched: false });
    expect(getSpy).not.toHaveBeenCalled();
  });

  it('fetches, caches, and returns a missing day', async () => {
    vi.spyOn(cache, 'readCachedInput').mockReturnValue(null);
    const writeSpy = vi.spyOn(cache, 'writeCachedInput').mockImplementation(() => {});
    vi.spyOn(axios, 'get').mockResolvedValue({ data: 'fresh input' });

    const result = await getOrFetchInput(2024, 1, 'session');

    expect(result).toEqual({ data: 'fresh input', wasFetched: true });
    expect(writeSpy).toHaveBeenCalledWith(2024, 1, 'fresh input');
  });

  it('throws LoginPageError for an expired session instead of caching', async () => {
    vi.spyOn(cache, 'readCachedInput').mockReturnValue(null);
    const writeSpy = vi.spyOn(cache, 'writeCachedInput').mockImplementation(() => {});
    vi.spyOn(axios, 'get').mockResolvedValue({ data: '<html>please log in</html>' });

    await expect(getOrFetchInput(2024, 1, 'session')).rejects.toBeInstanceOf(LoginPageError);
    expect(writeSpy).not.toHaveBeenCalled();
  });

  it('applies the stagger delay before a second real fetch, but not the first', async () => {
    vi.useFakeTimers();
    try {
      vi.spyOn(cache, 'readCachedInput').mockReturnValue(null);
      vi.spyOn(cache, 'writeCachedInput').mockImplementation(() => {});
      vi.spyOn(axios, 'get').mockResolvedValue({ data: 'input' });

      const firstResultPromise = getOrFetchInput(2024, 1, 'session', { delay: false });
      await vi.advanceTimersByTimeAsync(0);
      await expect(firstResultPromise).resolves.toEqual({ data: 'input', wasFetched: true });

      let secondSettled = false;
      const secondResultPromise = getOrFetchInput(2024, 2, 'session', { delay: true }).then((r) => {
        secondSettled = true;
        return r;
      });

      await vi.advanceTimersByTimeAsync(BATCH_FETCH_DELAY_MS - 1);
      expect(secondSettled).toBe(false);

      await vi.advanceTimersByTimeAsync(1);
      await expect(secondResultPromise).resolves.toEqual({ data: 'input', wasFetched: true });
    } finally {
      vi.useRealTimers();
    }
  });

  it('propagates a network error rather than swallowing it (the caller decides how to handle it)', async () => {
    vi.spyOn(cache, 'readCachedInput').mockReturnValue(null);
    const writeSpy = vi.spyOn(cache, 'writeCachedInput').mockImplementation(() => {});
    vi.spyOn(axios, 'get').mockRejectedValue(new Error('network error'));

    await expect(getOrFetchInput(2024, 1, 'session')).rejects.toThrow('network error');
    expect(writeSpy).not.toHaveBeenCalled();
  });
});

import { fetchGoDaddyRepositories } from '../src/lib/api';

global.fetch = jest.fn();

describe('API functions', () => {
  beforeEach(() => {
    fetch.mockClear();
  });

  it('fetches GoDaddy repositories successfully', async () => {
    const mockRepos = [
      { id: 1, name: 'repo1' },
      { id: 2, name: 'repo2' },
    ];

    fetch.mockResolvedValueOnce({
      ok: true,
      json: async () => mockRepos,
    });

    const result = await fetchGoDaddyRepositories();

    expect(fetch).toHaveBeenCalledWith('https://api.github.com/orgs/godaddy/repos?per_page=100');
    expect(result).toEqual(mockRepos);
  });

  it('throws error when fetch fails', async () => {
    fetch.mockResolvedValueOnce({
      ok: false,
      status: 404,
      statusText: 'Not Found',
    });

    await expect(fetchGoDaddyRepositories()).rejects.toThrow(
      'Failed to fetch repositories: 404 Not Found'
    );
  });
});

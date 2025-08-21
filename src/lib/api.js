const API_BASE_URL = "https://api.github.com";

export async function fetchGoDaddyRepositories() {
  try {
    const response = await fetch(
      `${API_BASE_URL}/orgs/godaddy/repos?per_page=100`
    );

    if (!response.ok) {
      throw new Error(
        `Failed to fetch repositories: ${response.status} ${response.statusText}`
      );
    }

    const repositories = await response.json();
    return repositories;
  } catch (error) {
    console.error("Error fetching GoDaddy repositories:", error);
    throw error;
  }
}

export async function fetchRepositoryById(id) {
  try {
    const repositories = await fetchGoDaddyRepositories();
    return repositories.find((repo) => repo.id.toString() === id) || null;
  } catch (error) {
    console.error(`Error fetching repository with ID ${id}:`, error);
    throw error;
  }
}

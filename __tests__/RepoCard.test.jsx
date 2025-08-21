import { render, screen } from "@testing-library/react";
import "@testing-library/jest-dom";
import RepoCard from "../src/app/components/RepoCard";

const mockRepository = {
  id: 1,
  name: "test-repo",
  html_url: "https://github.com/godaddy/test-repo",
  description: "A test repository",
  stargazers_count: 25,
  watchers_count: 10,
  language: "JavaScript",
  forks_count: 5,
  open_issues_count: 3,
  updated_at: "2023-12-01T00:00:00Z",
  archived: false,
};

describe("RepoCard", () => {
  it("renders repository information correctly", () => {
    render(<RepoCard repository={mockRepository} />);

    expect(screen.getByText("test-repo")).toBeInTheDocument();
    expect(screen.getByText("A test repository")).toBeInTheDocument();
    expect(screen.getByText("JavaScript")).toBeInTheDocument();
    expect(screen.getByText("25")).toBeInTheDocument(); // stars
    expect(screen.getByText("5")).toBeInTheDocument(); // forks
    expect(screen.getByText("3")).toBeInTheDocument(); // issues
    expect(screen.getByText("10")).toBeInTheDocument(); // watchers
  });

  it("shows archived badge for archived repositories", () => {
    const archivedRepo = { ...mockRepository, archived: true };
    render(<RepoCard repository={archivedRepo} />);

    expect(screen.getByText("Archived")).toBeInTheDocument();
  });
});

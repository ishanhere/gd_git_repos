"use client";

import Link from "next/link";
import PropTypes from "prop-types";
import { Star, GitFork, AlertCircle, Eye, Calendar } from "lucide-react";

export default function RepoCard({ repository }) {
  const formatDate = (dateString) => {
    return new Date(dateString).toLocaleDateString("en-US", {
      year: "numeric",
      month: "short",
      day: "numeric",
    });
  };

  const getLanguageColor = (language) => {
    const colors = {
      JavaScript: "bg-yellow-400",
      TypeScript: "bg-blue-500",
      Python: "bg-green-500",
      Java: "bg-red-500",
      Go: "bg-cyan-500",
      PHP: "bg-purple-500",
      Ruby: "bg-red-600",
      "C#": "bg-green-600",
      "C++": "bg-blue-600",
      Shell: "bg-gray-600",
    };
    return colors[language] || "bg-gray-400";
  };

  return (
    <div className="bg-white rounded-lg shadow-md hover:shadow-lg transition-shadow duration-200 p-6">
      <div className="flex justify-between items-start mb-4">
        <div className="flex-1">
          <Link
            href={`/repos/${repository.id}`}
            className="text-xl font-semibold text-blue-600 hover:text-blue-800 transition-colors"
          >
            {repository.name}
          </Link>
          {repository.archived && (
            <span className="ml-2 px-2 py-1 text-xs bg-yellow-100 text-yellow-800 rounded">
              Archived
            </span>
          )}
        </div>
        <div className="flex items-center space-x-4 text-sm text-gray-500">
          <div className="flex items-center space-x-1">
            <Star className="w-4 h-4" />
            <span>{repository.stargazers_count}</span>
          </div>
        </div>
      </div>

      <p className="text-gray-600 mb-4 line-clamp-3">
        {repository.description || "No description available"}
      </p>

      <div className="flex items-center justify-between">
        <div className="flex items-center space-x-4 text-sm text-gray-500">
          {repository.language && (
            <div className="flex items-center space-x-1">
              <div
                className={`w-3 h-3 rounded-full ${getLanguageColor(
                  repository.language
                )}`}
              ></div>
              <span>{repository.language}</span>
            </div>
          )}
          <div className="flex items-center space-x-1">
            <GitFork className="w-4 h-4" />
            <span>{repository.forks_count}</span>
          </div>
          <div className="flex items-center space-x-1">
            <AlertCircle className="w-4 h-4" />
            <span>{repository.open_issues_count}</span>
          </div>
          <div className="flex items-center space-x-1">
            <Eye className="w-4 h-4" />
            <span>{repository.watchers_count}</span>
          </div>
        </div>
        <div className="flex items-center space-x-1 text-xs text-gray-400">
          <Calendar className="w-3 h-3" />
          <span>Updated {formatDate(repository.updated_at)}</span>
        </div>
      </div>
    </div>
  );
}

RepoCard.propTypes = {
  repository: PropTypes.shape({
    id: PropTypes.number.isRequired,
    name: PropTypes.string.isRequired,
    html_url: PropTypes.string.isRequired,
    description: PropTypes.string,
    stargazers_count: PropTypes.number.isRequired,
    watchers_count: PropTypes.number.isRequired,
    language: PropTypes.string,
    forks_count: PropTypes.number.isRequired,
    open_issues_count: PropTypes.number.isRequired,
    updated_at: PropTypes.string.isRequired,
    archived: PropTypes.bool.isRequired,
  }).isRequired,
};

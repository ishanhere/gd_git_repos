import { notFound } from "next/navigation";
import Link from "next/link";
import { fetchRepositoryById } from "../../../lib/api";
import {
  ArrowLeft,
  ExternalLink,
  Star,
  GitFork,
  AlertCircle,
  Eye,
  Calendar,
  Code,
  Archive,
} from "lucide-react";

export default async function RepoDetailsPage({ params }) {
  const repository = await fetchRepositoryById(params.id);

  if (!repository) {
    notFound();
  }

  const formatDate = (dateString) => {
    return new Date(dateString).toLocaleDateString("en-US", {
      year: "numeric",
      month: "long",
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
    <div className="max-w-4xl mx-auto">
      {/* Back Navigation */}
      <div className="mb-6">
        <Link
          href="/"
          className="inline-flex items-center space-x-2 text-blue-600 hover:text-blue-800 transition-colors"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Back to Repositories</span>
        </Link>
      </div>

      {/* Repository Header */}
      <div className="bg-white rounded-lg shadow-md p-8 mb-6">
        <div className="flex justify-between items-start mb-6">
          <div>
            <h1 className="text-3xl font-bold text-gray-900 mb-2">
              {repository.name}
            </h1>
            <div className="flex items-center space-x-4">
              {repository.archived && (
                <span className="inline-flex items-center space-x-1 px-3 py-1 text-sm bg-yellow-100 text-yellow-800 rounded-full">
                  <Archive className="w-4 h-4" />
                  <span>Archived</span>
                </span>
              )}
              {repository.fork && (
                <span className="px-3 py-1 text-sm bg-gray-100 text-gray-800 rounded-full">
                  Fork
                </span>
              )}
              {repository.is_template && (
                <span className="px-3 py-1 text-sm bg-green-100 text-green-800 rounded-full">
                  Template
                </span>
              )}
            </div>
          </div>
          <a
            href={repository.html_url}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center space-x-2 px-4 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700 transition-colors"
          >
            <span>View on GitHub</span>
            <ExternalLink className="w-4 h-4" />
          </a>
        </div>

        <p className="text-lg text-gray-600 mb-6">
          {repository.description || "No description available"}
        </p>

        {repository.homepage && (
          <div className="mb-6">
            <a
              href={repository.homepage}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center space-x-1 text-blue-600 hover:text-blue-800"
            >
              <span>{repository.homepage}</span>
              <ExternalLink className="w-4 h-4" />
            </a>
          </div>
        )}

        {/* Statistics */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6 p-6 bg-gray-50 rounded-lg">
          <div className="text-center">
            <div className="flex items-center justify-center space-x-1 mb-2">
              <Star className="w-5 h-5 text-yellow-500" />
              <span className="text-2xl font-bold text-gray-900">
                {repository.stargazers_count}
              </span>
            </div>
            <p className="text-sm text-gray-600">Stars</p>
          </div>
          <div className="text-center">
            <div className="flex items-center justify-center space-x-1 mb-2">
              <GitFork className="w-5 h-5 text-blue-500" />
              <span className="text-2xl font-bold text-gray-900">
                {repository.forks_count}
              </span>
            </div>
            <p className="text-sm text-gray-600">Forks</p>
          </div>
          <div className="text-center">
            <div className="flex items-center justify-center space-x-1 mb-2">
              <AlertCircle className="w-5 h-5 text-red-500" />
              <span className="text-2xl font-bold text-gray-900">
                {repository.open_issues_count}
              </span>
            </div>
            <p className="text-sm text-gray-600">Open Issues</p>
          </div>
          <div className="text-center">
            <div className="flex items-center justify-center space-x-1 mb-2">
              <Eye className="w-5 h-5 text-green-500" />
              <span className="text-2xl font-bold text-gray-900">
                {repository.watchers_count}
              </span>
            </div>
            <p className="text-sm text-gray-600">Watchers</p>
          </div>
        </div>
      </div>

      {/* Repository Details */}
      <div className="bg-white rounded-lg shadow-md p-8">
        <h2 className="text-2xl font-semibold text-gray-900 mb-6">
          Repository Details
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="space-y-4">
            <div>
              <h3 className="text-sm font-medium text-gray-500 uppercase tracking-wide">
                Primary Language
              </h3>
              {repository.language ? (
                <div className="flex items-center space-x-2 mt-1">
                  <div
                    className={`w-4 h-4 rounded-full ${getLanguageColor(
                      repository.language
                    )}`}
                  ></div>
                  <span className="text-lg text-gray-900">
                    {repository.language}
                  </span>
                </div>
              ) : (
                <span className="text-lg text-gray-500">Not specified</span>
              )}
            </div>

            <div>
              <h3 className="text-sm font-medium text-gray-500 uppercase tracking-wide">
                License
              </h3>
              <p className="text-lg text-gray-900 mt-1">
                {repository.license
                  ? repository.license.name
                  : "No license specified"}
              </p>
            </div>

            {/* Add more details as needed */}
          </div>

          <div className="space-y-4">
            <div>
              <h3 className="text-sm font-medium text-gray-500 uppercase tracking-wide">
                Created
              </h3>
              <div className="flex items-center space-x-2 mt-1">
                <Calendar className="w-4 h-4 text-gray-400" />
                <span className="text-lg text-gray-900">
                  {formatDate(repository.created_at)}
                </span>
              </div>
            </div>

            <div>
              <h3 className="text-sm font-medium text-gray-500 uppercase tracking-wide">
                Last Updated
              </h3>
              <div className="flex items-center space-x-2 mt-1">
                <Calendar className="w-4 h-4 text-gray-400" />
                <span className="text-lg text-gray-900">
                  {formatDate(repository.updated_at)}
                </span>
              </div>
            </div>

            {/* Add more details as needed */}
          </div>
        </div>

        {repository.topics && repository.topics.length > 0 && (
          <div className="mt-8">
            <h3 className="text-lg font-medium text-gray-900 mb-4">Topics</h3>
            <div className="flex flex-wrap gap-2">
              {repository.topics.map((topic) => (
                <span
                  key={topic}
                  className="px-3 py-1 text-sm bg-blue-100 text-blue-800 rounded-full"
                >
                  {topic}
                </span>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

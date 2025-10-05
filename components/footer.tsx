import Link from "next/link";
import { Cloud, Linkedin, ExternalLink } from "lucide-react";

export function Footer() {
  return (
    <footer className="bg-gray-900 text-gray-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-8">
          <div>
            <div className="flex items-center space-x-2 mb-4">
              <Cloud className="h-8 w-8 text-blue-400" />
              <span className="text-xl font-bold text-white">RainCheck</span>
            </div>
            <p className="text-sm text-gray-400">
              Predicting weather impacts on your events with advanced meteorological data and AI-powered insights.
            </p>
          </div>

          <div id="team">
            <h3 className="text-white font-semibold mb-4">Team SyncThinker</h3>
            <div className="space-y-3">
              <div className="flex items-center space-x-2">
                <Linkedin className="h-4 w-4 text-blue-400" />
                <Link
                  href="https://linkedin.com/in/shehrozarshad"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-sm hover:text-blue-400 transition-colors flex items-center space-x-1"
                >
                  <span>Shehroz Arshad</span>
                  <ExternalLink className="h-3 w-3" />
                </Link>
              </div>
              <div className="flex items-center space-x-2">
              <Linkedin className="h-4 w-4 text-blue-400" />
                <Link
                  href="https://linkedin.com/in/talha-asif7"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-sm hover:text-blue-400 transition-colors flex items-center space-x-1"
                >
                  <span>Talha Asif</span>
                  <ExternalLink className="h-3 w-3" />
                </Link>
              </div>
            </div>
          </div>

          <div>
            <h3 className="text-white font-semibold mb-4">NASA Space Apps Challenge 2025</h3>
            <p className="text-sm text-gray-400 mb-2">
              Challenge: Will it rain in my Parade
            </p>
            <p className="text-sm text-gray-400">
              Built with passion for innovation and community impact.
            </p>
          </div>
        </div>

        <div className="border-t border-gray-800 pt-8">
          <div className="flex flex-col md:flex-row justify-between items-center space-y-4 md:space-y-0">
            <p className="text-sm text-gray-400">
              &copy; {new Date().getFullYear()} SyncThinker. All rights reserved.
            </p>
            <div className="flex items-center space-x-2 text-sm text-gray-400">
              <span>Powered by NASA Earth Science Data</span>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}

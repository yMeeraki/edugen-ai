function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-white border-t border-gray-200 mt-auto">
      <div className="container mx-auto px-4 py-8">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {/* About Section */}
          <div>
            <h3 className="text-lg font-bold text-[var(---secondary-light)] mb-3">EduGen AI</h3>
            <p className="text-gray-600 text-sm">
              AI-powered educational content generator helping teachers create
              comprehensive lesson plans, quizzes, and worksheets in minutes.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-lg font-bold text-gray-900 mb-3">
              Quick Links
            </h3>
            <ul className="space-y-2 text-sm">
              <li>
                <a
                  href="#"
                  className="text-gray-600 hover:text-blue-600 transition-colors"
                >
                  About
                </a>
              </li>
              <li>
                <a
                  href="#"
                  className="text-gray-600 hover:text-blue-600 transition-colors"
                >
                  Documentation
                </a>
              </li>
              <li>
                <a
                  href="https://github.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-gray-600 hover:text-blue-600 transition-colors"
                >
                  GitHub
                </a>
              </li>
              <li>
                <a
                  href="#"
                  className="text-gray-600 hover:text-blue-600 transition-colors"
                >
                  Support
                </a>
              </li>
            </ul>
          </div>

          {/* Technology */}
          <div>
            <h3 className="text-lg font-bold text-gray-900 mb-3">Powered By</h3>
            <ul className="space-y-2 text-sm text-gray-600">
              <li className="flex items-center space-x-2">
                <span>⚛️</span>
                <span>React</span>
              </li>
              <li className="flex items-center space-x-2">
                <span>🎨</span>
                <span>Tailwind CSS</span>
              </li>
              <li className="flex items-center space-x-2">
                <span>🤖</span>
                <span>Google Gemini AI</span>
              </li>
              <li className="flex items-center space-x-2">
                <span>▲</span>
                <span>Vercel</span>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="border-t border-gray-200 mt-8 pt-6 text-center">
          <p className="text-gray-600 text-sm">
            © {currentYear} EduGen AI. Built for IBM AI Builders Challenge 2026.
          </p>
          <p className="text-gray-500 text-xs mt-2">
            Reimagining Creative Industries with AI
          </p>
        </div>
      </div>
    </footer>
  );
}

export default Footer;

// Made with Bob

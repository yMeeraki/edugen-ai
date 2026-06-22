import {
  FileQuestionMark,
  House,
  NotebookPen,
  Presentation,
} from "lucide-react";
import { useState } from "react";
import logo from "../../images/logo.png";

function Header({ currentView, onNavigate }) {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  const navItems = [
    { id: "home", label: "Home", icon: <House /> },
    { id: "lesson-plan", label: "Lesson Plans", icon: <Presentation /> },
    { id: "quiz", label: "Quizzes", icon: <FileQuestionMark /> },
    { id: "worksheet", label: "Worksheets", icon: <NotebookPen /> },
  ];

  const handleNavClick = (viewId) => {
    onNavigate(viewId);
    setIsMobileMenuOpen(false);
  };

  return (
    <header className="bg-[var(--bg)] backdrop-blur-md border-b border-[var(--border)] sticky top-0 z-50">
      {" "}
      <div className="container mx-auto px-4">
        <div className="flex items-center justify-between h-20">
          {/* Logo and Brand */}
          <div
            className="flex items-center space-x-3 cursor-pointer"
            onClick={() => handleNavClick("home")}
          >
            <div>
              <img src={logo} alt="Logo" className="w-suto h-20" />
            </div>
          </div>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex space-x-2">
            {navItems.map((item) => (
              <button
                key={item.id}
                onClick={() => handleNavClick(item.id)}
                className={`px-4 py-2 rounded-lg font-medium transition-all duration-200 flex items-center space-x-2 ${
                  currentView === item.id
                    ? "shadow-lg text-[var(--accent)] bg-[var(--accent-bg)] border "
                    : "text-[var(--secondary-dark)]/60 hover:bg-[var(--accent-bg)] hover:text-[var(--accent)]"
                }`}
              >
                <span>{item.icon}</span>
                <span>{item.label}</span>
              </button>
            ))}
          </nav>

          {/* Mobile Menu Button */}
          <button
            className="md:hidden p-2 rounded-lg hover:bg-gray-100 transition-colors"
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            aria-label="Toggle menu"
          >
            <svg
              className="w-6 h-6 text-gray-600"
              fill="none"
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth="2"
              viewBox="0 0 24 24"
              stroke="currentColor"
            >
              {isMobileMenuOpen ? (
                <path d="M6 18L18 6M6 6l12 12" />
              ) : (
                <path d="M4 6h16M4 12h16M4 18h16" />
              )}
            </svg>
          </button>
        </div>

        {/* Mobile Navigation */}
        {isMobileMenuOpen && (
          <nav className="md:hidden py-4 border-t border-[var(--secondary-dark)]">
            <div className="flex flex-col space-y-2">
              {navItems.map((item) => (
                <button
                  key={item.id}
                  onClick={() => handleNavClick(item.id)}
                  className={`px-4 py-3 rounded-lg font-medium transition-all duration-200 flex items-center space-x-3 ${
                    currentView === item.id
                      ? "shadow-lg text-[var(--accent)] bg-[var(--accent-bg)] border  "
                      : "text-[var(--secondary-dark)]/50 hover:bg-[var(--accent-bg)] hover:text-[var(--accent)] "
                  }`}
                >
                  <span className="">{item.icon}</span>
                  <span>{item.label}</span>
                </button>
              ))}
            </div>
          </nav>
        )}
      </div>
    </header>
  );
}

export default Header;

// Made with Bob

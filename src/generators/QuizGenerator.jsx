import { useState } from 'react';
import InputForm from '../components/InputForm';
import { generateQuiz } from '../services/geminiService';

function QuizGenerator() {
  const [generatedContent, setGeneratedContent] = useState(null);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState(null);

  const handleGenerate = async (formData) => {
    setIsLoading(true);
    setError(null);
    setGeneratedContent(null);

    try {
      const content = await generateQuiz(formData);
      setGeneratedContent(content);
    } catch (err) {
      setError(err.message || 'Failed to generate quiz. Please try again.');
      console.error('Generation error:', err);
    } finally {
      setIsLoading(false);
    }
  };

  const handleReset = () => {
    setGeneratedContent(null);
    setError(null);
  };

  return (
    <div className="max-w-7xl mx-auto">
      {/* Header */}
      <div className="mb-8">
        <h1 className="text-4xl font-bold text-gray-900 mb-2">
          ❓ Quiz Generator
        </h1>
        <p className="text-lg text-gray-600">
          Create engaging quizzes with multiple question types and answer keys
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Input Form - Left Side */}
        <div className="lg:col-span-1">
          <div className="bg-white rounded-xl shadow-lg p-6 sticky top-24">
            <h2 className="text-xl font-bold text-gray-900 mb-4">
              Quiz Details
            </h2>
            <InputForm
              onGenerate={handleGenerate}
              isLoading={isLoading}
              contentType="quiz"
            />
          </div>
        </div>

        {/* Generated Content - Right Side */}
        <div className="lg:col-span-2">
          <div className="bg-white rounded-xl shadow-lg p-8">
            {/* Loading State */}
            {isLoading && (
              <div className="flex flex-col items-center justify-center py-16">
                <div className="relative">
                  <div className="w-20 h-20 border-4 border-purple-200 rounded-full"></div>
                  <div className="w-20 h-20 border-4 border-purple-600 rounded-full animate-spin border-t-transparent absolute top-0 left-0"></div>
                </div>
                <p className="mt-6 text-lg text-gray-600 font-medium">
                  Generating your quiz...
                </p>
                <p className="mt-2 text-sm text-gray-500">
                  Creating questions and answer key
                </p>
              </div>
            )}

            {/* Error State */}
            {error && !isLoading && (
              <div className="py-8">
                <div className="bg-red-50 border border-red-200 rounded-lg p-6">
                  <div className="flex items-start">
                    <div className="flex-shrink-0">
                      <svg
                        className="h-6 w-6 text-red-600"
                        fill="none"
                        viewBox="0 0 24 24"
                        stroke="currentColor"
                      >
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          strokeWidth="2"
                          d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"
                        />
                      </svg>
                    </div>
                    <div className="ml-3 flex-1">
                      <h3 className="text-lg font-medium text-red-800">
                        Generation Failed
                      </h3>
                      <p className="mt-2 text-sm text-red-700">{error}</p>
                      <button
                        onClick={handleReset}
                        className="mt-4 px-4 py-2 bg-red-600 text-white rounded-lg hover:bg-red-700 transition-colors"
                      >
                        Try Again
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            )}

            {/* Empty State */}
            {!generatedContent && !isLoading && !error && (
              <div className="text-center py-16">
                <div className="text-6xl mb-4">❓</div>
                <h3 className="text-2xl font-bold text-gray-900 mb-2">
                  Ready to Create a Quiz
                </h3>
                <p className="text-gray-600 max-w-md mx-auto">
                  Fill in the quiz details on the left and click "Generate Quiz" 
                  to create an engaging assessment with multiple question types.
                </p>
                <div className="mt-8 grid grid-cols-1 md:grid-cols-3 gap-4 max-w-2xl mx-auto">
                  <div className="bg-purple-50 rounded-lg p-4">
                    <div className="text-2xl mb-2">📝</div>
                    <p className="text-sm font-medium text-gray-900">Multiple Choice</p>
                  </div>
                  <div className="bg-purple-50 rounded-lg p-4">
                    <div className="text-2xl mb-2">✓✗</div>
                    <p className="text-sm font-medium text-gray-900">True/False</p>
                  </div>
                  <div className="bg-purple-50 rounded-lg p-4">
                    <div className="text-2xl mb-2">✍️</div>
                    <p className="text-sm font-medium text-gray-900">Short Answer</p>
                  </div>
                </div>
              </div>
            )}

            {/* Generated Content Display */}
            {generatedContent && !isLoading && (
              <div>
                {/* Action Buttons */}
                <div className="flex justify-between items-center mb-6 pb-4 border-b border-gray-200">
                  <h2 className="text-2xl font-bold text-gray-900">
                    Your Quiz
                  </h2>
                  <div className="flex space-x-3">
                    <button
                      onClick={handleReset}
                      className="px-4 py-2 bg-gray-100 text-gray-700 rounded-lg hover:bg-gray-200 transition-colors font-medium"
                    >
                      Generate New
                    </button>
                    <button
                      onClick={() => window.print()}
                      className="px-4 py-2 bg-purple-600 text-white rounded-lg hover:bg-purple-700 transition-colors font-medium flex items-center space-x-2"
                    >
                      <svg
                        className="w-5 h-5"
                        fill="none"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth="2"
                        viewBox="0 0 24 24"
                        stroke="currentColor"
                      >
                        <path d="M17 17h2a2 2 0 002-2v-4a2 2 0 00-2-2H5a2 2 0 00-2 2v4a2 2 0 002 2h2m2 4h6a2 2 0 002-2v-4a2 2 0 00-2-2H9a2 2 0 00-2 2v4a2 2 0 002 2zm8-12V5a2 2 0 00-2-2H9a2 2 0 00-2 2v4h10z" />
                      </svg>
                      <span>Print / Save PDF</span>
                    </button>
                  </div>
                </div>

                {/* Markdown Content */}
                <div className="prose prose-lg max-w-none">
                  <div 
                    className="markdown-content"
                    dangerouslySetInnerHTML={{ 
                      __html: formatMarkdown(generatedContent) 
                    }}
                  />
                </div>

                {/* Success Message */}
                <div className="mt-8 bg-green-50 border border-green-200 rounded-lg p-4">
                  <div className="flex items-center">
                    <svg
                      className="h-5 w-5 text-green-600 mr-2"
                      fill="none"
                      viewBox="0 0 24 24"
                      stroke="currentColor"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth="2"
                        d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"
                      />
                    </svg>
                    <p className="text-sm text-green-800 font-medium">
                      Quiz generated successfully! Review the questions and answer key before printing.
                    </p>
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

// Helper function to format markdown to HTML
function formatMarkdown(markdown) {
  let html = markdown;

  // Headers
  html = html.replace(/^### (.*$)/gim, '<h3 class="text-xl font-bold text-gray-900 mt-6 mb-3">$1</h3>');
  html = html.replace(/^## (.*$)/gim, '<h2 class="text-2xl font-bold text-gray-900 mt-8 mb-4">$1</h2>');
  html = html.replace(/^# (.*$)/gim, '<h1 class="text-3xl font-bold text-gray-900 mt-8 mb-4">$1</h1>');

  // Bold
  html = html.replace(/\*\*(.*?)\*\*/g, '<strong class="font-semibold text-gray-900">$1</strong>');

  // Italic
  html = html.replace(/\*(.*?)\*/g, '<em class="italic">$1</em>');

  // Lists
  html = html.replace(/^\- (.*$)/gim, '<li class="ml-6 mb-2">$1</li>');
  html = html.replace(/(<li.*<\/li>)/s, '<ul class="list-disc space-y-1 my-4">$1</ul>');

  // Numbered lists
  html = html.replace(/^\d+\. (.*$)/gim, '<li class="ml-6 mb-2">$1</li>');

  // Paragraphs
  html = html.replace(/\n\n/g, '</p><p class="mb-4 text-gray-700 leading-relaxed">');
  html = '<p class="mb-4 text-gray-700 leading-relaxed">' + html + '</p>';

  // Line breaks
  html = html.replace(/\n/g, '<br>');

  return html;
}

export default QuizGenerator;

// Made with Bob

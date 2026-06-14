import { useState } from 'react';
import Layout from './components/layout/Layout';
import Home from './components/Home';
import LessonPlanGenerator from './generators/LessonPlanGenerator';
import QuizGenerator from './generators/QuizGenerator';
import WorksheetGenerator from './generators/WorksheetGenerator';

function App() {
  const [currentView, setCurrentView] = useState('home');

  const handleNavigate = (view) => {
    setCurrentView(view);
    // Scroll to top when navigating
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const renderView = () => {
    switch (currentView) {
      case 'home':
        return <Home onNavigate={handleNavigate} />;
      case 'lesson-plan':
        return <LessonPlanGenerator />;
      case 'quiz':
        return <QuizGenerator />;
      case 'worksheet':
        return <WorksheetGenerator />;
      default:
        return <Home onNavigate={handleNavigate} />;
    }
  };

  return (
    <Layout currentView={currentView} onNavigate={handleNavigate}>
      {renderView()}
    </Layout>
  );
}

export default App;

// Made with Bob

import Header from './Header';
import Footer from './Footer';

function Layout({ children, currentView, onNavigate }) {
  return (
    <div className="min-h-screen flex flex-col bg-[var(--bg)]">
      <Header currentView={currentView} onNavigate={onNavigate} />
      
      <main className="flex-1 container mx-auto px-4 py-8">
        {children}
      </main>
      
      <Footer />
    </div>
  );
}

export default Layout;

// Made with Bob

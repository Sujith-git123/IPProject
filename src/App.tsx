
import { BrowserRouter } from 'react-router-dom';
import Navbar from './components/Navbar';
import AppRouter from './router/AppRouter';

function App() {
  return (
    <BrowserRouter>
      <div className="min-h-screen bg-gray-50 font-sans selection:bg-primary-200 selection:text-primary-900">
        <Navbar />
        <main>
          <AppRouter />
        </main>
        
        {/* Simple Footer */}
        <footer className="bg-white border-t border-gray-200 py-8 mt-12">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex flex-col md:flex-row justify-between items-center text-gray-500 text-sm gap-4">
              <p>© {new Date().getFullYear()} University Student Event Portal. All rights reserved.</p>
              <nav className="flex gap-6">
                <a href="#" className="hover:text-primary-600 transition-colors">Privacy Policy</a>
                <a href="#" className="hover:text-primary-600 transition-colors">Contact Faculty</a>
                <a href="#" className="hover:text-primary-600 transition-colors">System Status</a>
              </nav>
            </div>
          </div>
        </footer>
      </div>
    </BrowserRouter>
  );
}

export default App;

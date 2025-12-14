import { ThemeProvider, useTheme } from './context/ThemeContext';
import Header from './components/Header';
import Navbar from './components/Navbar';
import Dashboard from './pages/Dashboard';
import Footer from './components/Footer';

const AppContent = () => {
  const { layoutOrientation, sidebarCollapsed } = useTheme();

  if (layoutOrientation === 'vertical') {
    return (
      <div className="min-h-screen bg-light-bg dark:bg-dark-bg flex">
        <Navbar />
        <div
          className={`flex-1 transition-all duration-300 ${
            sidebarCollapsed ? 'ml-[70px]' : 'ml-64'
          }`}
        >
          <Header />
          <main>
            <Dashboard />
          </main>
          <Footer />
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-light-bg dark:bg-dark-bg">
      <Header />
      <Navbar />
      <main>
        <Dashboard />
      </main>
      <Footer />
    </div>
  );
};

function App() {
  return (
    <ThemeProvider>
      <AppContent />
    </ThemeProvider>
  );
}

export default App;

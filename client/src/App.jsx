import React, { useState, useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route, NavLink } from 'react-router-dom';
import { Sun, Moon, BarChart2, LayoutDashboard, UserCheck, Activity, Home } from 'lucide-react';
import LandingPage from './pages/LandingPage';
import SalesDashboard from './pages/SalesDashboard';
import ChurnAnalysis from './pages/ChurnAnalysis';
import TrafficAnalysis from './pages/TrafficAnalysis';

const App = () => {
  const [darkMode, setDarkMode] = useState(true);

  useEffect(() => {
    if (darkMode) {
      document.documentElement.classList.remove('light');
    } else {
      document.documentElement.classList.add('light');
    }
  }, [darkMode]);

  const navLinks = [
    { path: "/", label: "Portfolio", icon: <Home className="h-4 w-4" /> },
    { path: "/sales", label: "Sales", icon: <LayoutDashboard className="h-4 w-4" /> },
    { path: "/churn", label: "Churn", icon: <UserCheck className="h-4 w-4" /> },
    { path: "/traffic", label: "Traffic", icon: <Activity className="h-4 w-4" /> },
  ];

  return (
    <Router>
      <div className="min-h-screen bg-background text-foreground transition-colors duration-500 overflow-x-hidden">
        {/* Animated Background Blobs */}
        <div className="fixed inset-0 pointer-events-none overflow-hidden">
          <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] bg-primary/10 rounded-full blur-[120px] animate-pulse-slow"></div>
          <div className="absolute bottom-[-10%] right-[-10%] w-[40%] h-[40%] bg-blue-500/10 rounded-full blur-[120px] animate-pulse-slow transition-delay-1000"></div>
        </div>

        {/* Navigation */}
        <nav className="sticky top-0 z-50 w-full border-b border-border/50 bg-background/60 backdrop-blur-xl">
          <div className="container mx-auto flex h-16 items-center justify-between px-6">
            <div className="flex items-center gap-3">
              <div className="p-2 bg-primary/20 rounded-xl">
                <BarChart2 className="h-6 w-6 text-primary animate-float" />
              </div>
              <span className="text-xl font-black tracking-tighter bg-linear-to-r from-foreground to-foreground/60 bg-clip-text text-transparent">
                CASE.STUDY
              </span>
            </div>
            
            <div className="hidden md:flex items-center gap-1 bg-muted/30 p-1 rounded-2xl border border-border/50">
              {navLinks.map((link) => (
                <NavLink
                  key={link.path}
                  to={link.path}
                  className={({ isActive }) => 
                    `flex items-center gap-2 px-4 py-2 rounded-xl text-sm font-semibold transition-all duration-300 ${
                      isActive 
                        ? 'bg-background text-primary shadow-sm' 
                        : 'text-muted-foreground hover:text-foreground hover:bg-muted/50'
                    }`
                  }
                >
                  {link.icon}
                  {link.label}
                </NavLink>
              ))}
            </div>

            <button 
              onClick={() => setDarkMode(!darkMode)}
              className="p-3 rounded-2xl bg-muted/50 border border-border/50 hover:bg-muted transition-all duration-300 hover:scale-105 active:scale-95"
            >
              {darkMode ? <Sun className="h-5 w-5 text-yellow-500" /> : <Moon className="h-5 w-5 text-blue-500" />}
            </button>
          </div>
        </nav>

        {/* Main Content */}
        <main className="container mx-auto px-4 py-8">
          <Routes>
            <Route path="/" element={<LandingPage />} />
            <Route path="/sales" element={<SalesDashboard />} />
            <Route path="/churn" element={<ChurnAnalysis />} />
            <Route path="/traffic" element={<TrafficAnalysis />} />
          </Routes>
        </main>

        {/* Footer */}
        <footer className="border-t border-border py-8 mt-12 bg-muted/30">
          <div className="container mx-auto px-4 text-center">
            <p className="text-sm text-muted-foreground">
              Built with React, Recharts, and TailwindCSS | Portfolio Case Studies 2024
            </p>
          </div>
        </footer>
      </div>
    </Router>
  );
};

export default App;

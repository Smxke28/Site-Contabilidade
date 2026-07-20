import React from 'react';
import { Building2, UserCircle, LayoutDashboard, Menu, X } from 'lucide-react';

interface LayoutProps {
  children: React.ReactNode;
  currentView: string;
  onNavigate: (view: string) => void;
}

export function Layout({ children, currentView, onNavigate }: LayoutProps) {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = React.useState(false);

  const handleNavigation = (view: string) => {
    onNavigate(view);
    setIsMobileMenuOpen(false);
  };

  return (
    <div className="min-h-screen bg-slate-50 flex flex-col font-sans">
      <header className="bg-white border-b border-slate-200 sticky top-0 z-50 shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between h-16">
            <div className="flex items-center cursor-pointer" onClick={() => handleNavigation('home')}>
              <Building2 className="h-8 w-8 text-blue-900" />
              <span className="ml-2 text-xl font-bold text-slate-900 tracking-tight">
                Nexus Contábil
              </span>
            </div>

            {/* Desktop Navigation */}
            <div className="hidden md:flex md:items-center md:space-x-8">
              <button
                onClick={() => handleNavigation('home')}
                className={`text-sm font-medium transition-colors ${
                  currentView === 'home' ? 'text-blue-900' : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                Início
              </button>
              <button
                onClick={() => handleNavigation('portal')}
                className={`flex items-center text-sm font-medium transition-colors ${
                  currentView === 'portal' ? 'text-blue-900' : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                <UserCircle className="h-4 w-4 mr-2" />
                Portal do Cliente
              </button>
              <button
                onClick={() => handleNavigation('admin')}
                className={`flex items-center text-sm font-medium transition-colors ${
                  currentView === 'admin' ? 'text-blue-900' : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                <LayoutDashboard className="h-4 w-4 mr-2" />
                Painel Interno
              </button>
            </div>

            {/* Mobile menu button */}
            <div className="flex items-center md:hidden">
              <button
                onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
                className="text-slate-600 hover:text-slate-900 focus:outline-none"
              >
                {isMobileMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
              </button>
            </div>
          </div>
        </div>

        {/* Mobile Navigation */}
        {isMobileMenuOpen && (
          <div className="md:hidden border-t border-slate-100 bg-white">
            <div className="px-2 pt-2 pb-3 space-y-1 sm:px-3">
              <button
                onClick={() => handleNavigation('home')}
                className="block w-full text-left px-3 py-2 text-base font-medium text-slate-700 hover:bg-slate-50 hover:text-blue-900"
              >
                Início
              </button>
              <button
                onClick={() => handleNavigation('portal')}
                className="block w-full text-left px-3 py-2 text-base font-medium text-slate-700 hover:bg-slate-50 hover:text-blue-900"
              >
                Portal do Cliente
              </button>
              <button
                onClick={() => handleNavigation('admin')}
                className="block w-full text-left px-3 py-2 text-base font-medium text-slate-700 hover:bg-slate-50 hover:text-blue-900"
              >
                Painel Interno
              </button>
            </div>
          </div>
        )}
      </header>

      <main className="flex-1 w-full max-w-7xl mx-auto pb-12">
        {children}
      </main>

      <footer className="bg-slate-900 border-t border-slate-800">
        <div className="max-w-7xl mx-auto py-8 px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row justify-between items-center">
            <div className="flex items-center mb-4 md:mb-0">
              <Building2 className="h-6 w-6 text-blue-400" />
              <span className="ml-2 text-lg font-semibold text-white tracking-tight">
                Nexus Contábil
              </span>
            </div>
            <p className="text-slate-400 text-sm text-center md:text-left">
              &copy; {new Date().getFullYear()} Nexus Contábil. Produto SaaS de Demonstração.
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
}


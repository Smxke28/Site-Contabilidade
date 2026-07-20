import { useState, useEffect } from 'react';
import { Layout } from './components/Layout';
import { Hero } from './components/Hero';
import { SocialProof } from './components/SocialProof';
import { Services } from './components/Services';
import { ClientPortal } from './components/ClientPortal';
import { AdminPanel } from './components/AdminPanel';

export default function App() {
  const [currentView, setCurrentView] = useState('home');

  useEffect(() => {
    const handleHashChange = () => {
      const hash = window.location.hash.replace('#', '') || 'home';
      setCurrentView(hash);
    };
    
    window.addEventListener('hashchange', handleHashChange);
    handleHashChange();
    
    return () => window.removeEventListener('hashchange', handleHashChange);
  }, []);

  const navigate = (view: string) => {
    window.location.hash = view;
  };

  return (
    <Layout currentView={currentView} onNavigate={navigate}>
      {currentView === 'home' && (
        <>
          <Hero onContactClick={() => alert('Em um ambiente real, abriria o WhatsApp ou formulário de contato.')} />
          <SocialProof />
          <Services />
        </>
      )}
      {currentView === 'portal' && <ClientPortal />}
      {currentView === 'admin' && <AdminPanel />}
    </Layout>
  );
}


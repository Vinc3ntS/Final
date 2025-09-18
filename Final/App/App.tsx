"use client";
import React, { useState, useEffect, useCallback } from 'react';
import { db, auth, appId, onAuthStateChanged, signInAnonymously } from '../lib/firebase';
import { doc, onSnapshot, collection, query } from 'firebase/firestore';

// Import all components
import Header from '../components/Header';
import Footer from '../components/Footer';
import HomeSection from '../components/sections/HomeSection';
import KirmesSection from '../components/sections/KirmesSection';
import TermineSection from '../components/sections/TermineSection';
import GalerieSection from '../components/sections/GalerieSection';
import VereinSection from '../components/sections/VereinSection';
import BrauchtumSection from '../components/sections/BrauchtumSection';
import ImpressumSection from '../components/sections/ImpressumSection';
import DatenschutzSection from '../components/sections/DatenschutzSection';
import AdminDashboard from '../components/sections/AdminDashboard';
import MemberArea from '../components/sections/MemberArea';
import LoadingOverlay from '../components/LoadingOverlay';
import LoginModal from '../components/LoginModal';
import Toast from '../components/Toast';
import { State } from '../lib/types';

export default function App() {
  const [loading, setLoading] = useState(true);
  const [state, setState] = useState<State>({
    authLevel: 'public',
    content: {},
    events: [],
    gallery: [],
    koenigsarchiv: [],
    memberData: { koenigstipp: { tips: [], locked: false, winner: null }, dienstplan: {} },
    rosters: [],
  });
  const [activeSection, setActiveSection] = useState('home');
  const [isLoginModalOpen, setLoginModalOpen] = useState(false);
  const [toast, setToast] = useState({ show: false, message: '', type: 'success' as 'success' | 'error' });

  const showToast = useCallback((message: string, type: 'success' | 'error') => {
    setToast({ show: true, message, type });
    setTimeout(() => setToast({ show: false, message: '', type: 'success' }), 3000);
  }, []);
  
  useEffect(() => {
    const authUnsubscribe = onAuthStateChanged(auth, user => {
      if (!user) {
        signInAnonymously(auth).catch(console.error);
      }
    });

    const dataDocRef = doc(db, "jgv-website-data", appId);
    const eventsColRef = collection(db, "jgv-website-data", appId, "events");
    const rostersColRef = collection(db, "jgv-website-data", appId, "rosters");

    const dataUnsubscribe = onSnapshot(dataDocRef, docSnap => {
      const data = docSnap.data() || {};
      setState(prevState => ({
        ...prevState,
        content: data.content || {},
        gallery: data.gallery || [],
        koenigsarchiv: data.koenigsarchiv || [],
        memberData: data.memberData || {},
      }));
      setLoading(false);
    }, console.error);

    const eventsUnsubscribe = onSnapshot(query(eventsColRef), snapshot => {
      setState(prevState => ({
        ...prevState,
        events: snapshot.docs.map(d => ({ id: d.id, ...d.data() })),
      }));
    }, console.error);
    
    const rostersUnsubscribe = onSnapshot(query(rostersColRef), snapshot => {
        setState(prevState => ({
            ...prevState,
            rosters: snapshot.docs.map(d => ({id: d.id, ...d.data()})),
        }));
    }, console.error);

    const handleHashChange = () => {
        const hash = window.location.hash.substring(1) || 'home';
        setActiveSection(hash);
    };
    window.addEventListener('hashchange', handleHashChange);
    handleHashChange();

    return () => {
      authUnsubscribe();
      dataUnsubscribe();
      eventsUnsubscribe();
      rostersUnsubscribe();
      window.removeEventListener('hashchange', handleHashChange);
    };
  }, []);

  const handleLogin = (password: string) => {
    if (password === 'admin123') {
      setState(s => ({ ...s, authLevel: 'admin' }));
      showToast('Admin-Login erfolgreich!', 'success');
      setLoginModalOpen(false);
    } else if (password === 'member123') {
      setState(s => ({ ...s, authLevel: 'member' }));
      showToast('Mitglieder-Login erfolgreich!', 'success');
      setLoginModalOpen(false);
    } else {
      showToast('Falsches Passwort!', 'error');
    }
  };

  const handleLogout = () => {
    setState(s => ({ ...s, authLevel: 'public' }));
    showToast('Erfolgreich ausgeloggt.', 'success');
    window.location.hash = '#home';
  };
  
  if (loading) {
    return <LoadingOverlay />;
  }

  const renderSection = () => {
    switch(activeSection) {
        case 'home': return <HomeSection content={state.content} events={state.events} />;
        case 'kirmes': return <KirmesSection content={state.content} />;
        case 'termine': return <TermineSection events={state.events} />;
        case 'galerie': return <GalerieSection gallery={state.gallery} content={state.content} />;
        case 'verein': return <VereinSection content={state.content} />;
        case 'brauchtum': return <BrauchtumSection content={state.content} koenigsarchiv={state.koenigsarchiv} />;
        case 'impressum': return <ImpressumSection content={state.content} />;
        case 'datenschutz': return <DatenschutzSection content={state.content} />;
        case 'admin-dashboard': return state.authLevel ==='admin' ? <AdminDashboard state={state} showToast={showToast} /> : <HomeSection content={state.content} events={state.events} />;
        case 'koenigstipp':
        case 'dienstplan':
        case 'dokumente':
            return state.authLevel !== 'public' ? <MemberArea memberData={state.memberData} rosters={state.rosters} authLevel={state.authLevel} activeTab={activeSection} /> : <HomeSection content={state.content} events={state.events} />;
        default: return <HomeSection content={state.content} events={state.events} />;
    }
  }

  return (
    <>
      <Header 
        authLevel={state.authLevel}
        onLoginClick={() => setLoginModalOpen(true)}
        onLogoutClick={handleLogout}
      />
      <main id="main-content" className="text-gray-200">
        {renderSection()}
      </main>
      <Footer />
      {isLoginModalOpen && (
        <LoginModal
          onClose={() => setLoginModalOpen(false)}
          onLogin={handleLogin}
        />
      )}
      <Toast show={toast.show} message={toast.message} type={toast.type} />
    </>
  );
}


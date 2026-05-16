import { useState, useCallback } from 'react';
import EnvelopeScreen from './components/EnvelopeScreen';
import InvitationScreen from './components/InvitationScreen';
import './App.css';

function App() {
  const [isOpen, setIsOpen] = useState(false);
  const [showInvitation, setShowInvitation] = useState(false);

  const handleOpen = useCallback(() => {
    if (isOpen) return;
    setIsOpen(true);
    setTimeout(() => setShowInvitation(true), 1800);
  }, [isOpen]);

  const handleBack = useCallback(() => {
    setShowInvitation(false);
    setTimeout(() => setIsOpen(false), 100);
  }, []);

  return (
    <div className="app">
      <EnvelopeScreen isOpen={isOpen} hidden={showInvitation} onOpen={handleOpen} />
      {showInvitation && <InvitationScreen onBack={handleBack} />}
    </div>
  );
}

export default App;

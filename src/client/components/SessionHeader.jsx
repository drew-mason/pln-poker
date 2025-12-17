import React, { useState } from 'react';

export default function SessionHeader({ session, participants, onNavigateHome }) {
  const [showCopyMessage, setShowCopyMessage] = useState(false);

  const joinCode = typeof session?.join_code === 'object' 
    ? session.join_code.display_value 
    : session?.join_code;

  const sessionName = typeof session?.name === 'object'
    ? session.name.display_value
    : session?.name;

  const copyJoinCode = async () => {
    if (!joinCode) return;

    try {
      await navigator.clipboard.writeText(joinCode);
      setShowCopyMessage(true);
      setTimeout(() => setShowCopyMessage(false), 2000);
    } catch (error) {
      console.error('Failed to copy:', error);
    }
  };

  const participantCount = participants?.length || 0;
  const activeParticipants = participants?.filter(p => 
    typeof p.is_active === 'object' ? p.is_active.display_value === 'true' : p.is_active
  ).length || 0;

  return (
    <header className="session-header poker-panel">
      <div className="header-left">
        <button 
          className="poker-button secondary home-button" 
          onClick={onNavigateHome}
          title="Back to Home"
        >
          ← Home
        </button>
        <h1 className="session-title">{sessionName}</h1>
      </div>

      <div className="header-center">
        <div className="join-code-display" onClick={copyJoinCode}>
          <span className="join-code-label">Join Code:</span>
          <span className="join-code">{joinCode}</span>
          <span className="copy-icon">📋</span>
          {showCopyMessage && (
            <span className="copy-message">Copied!</span>
          )}
        </div>
      </div>

      <div className="header-right">
        <div className="participant-count">
          <span className="count-icon">👥</span>
          <span>{activeParticipants}/{participantCount}</span>
        </div>
        
        <div className="header-actions">
          <button className="poker-button secondary icon-button" title="Timer">
            ⏱️
          </button>
          <button className="poker-button secondary icon-button" title="Sound">
            🔊
          </button>
          <button className="poker-button secondary icon-button" title="Chat">
            💬
          </button>
          <div className="user-avatar">
            {(window.g_user?.firstName?.[0] || 'U').toUpperCase()}
          </div>
        </div>
      </div>
    </header>
  );
}
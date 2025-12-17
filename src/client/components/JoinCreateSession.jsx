import React, { useState, useMemo } from 'react';
import { PokerService } from '../services/PokerService.js';
import './JoinCreateSession.css';

export default function JoinCreateSession({ onNavigateToSession }) {
  const svc = useMemo(() => new PokerService(), []);
  const [joinCode, setJoinCode] = useState('');
  const [newSessionName, setNewSessionName] = useState('');
  const [deckType, setDeckType] = useState('tshirt');
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState('');

  const handleJoinCodeChange = (e) => {
    const value = e.target.value.toUpperCase().slice(0, 6);
    setJoinCode(value);
    setError('');
  };

  const handleJoinSession = async () => {
    if (joinCode.length !== 6) return;

    setIsLoading(true);
    setError('');

    try {
      const sessionData = await svc.joinSession(joinCode);
      onNavigateToSession(sessionData.session_id, sessionData);
    } catch (error) {
      setError(error.message);
    } finally {
      setIsLoading(false);
    }
  };

  const handleCreateSession = async () => {
    if (!newSessionName.trim()) {
      setError('Please enter a session name');
      return;
    }

    setIsLoading(true);
    setError('');

    try {
      const sessionData = await svc.createSession({
        name: newSessionName.trim(),
        deck_type: deckType
      });
      onNavigateToSession(sessionData.session_id, sessionData);
    } catch (error) {
      setError(error.message);
    } finally {
      setIsLoading(false);
    }
  };

  const handleKeyPress = (e, action) => {
    if (e.key === 'Enter') {
      if (action === 'join' && joinCode.length === 6) {
        handleJoinSession();
      } else if (action === 'create' && newSessionName.trim()) {
        handleCreateSession();
      }
    }
  };

  return (
    <div className="join-create-container">
      <div className="poker-panel join-create-panel">
        <div className="logo-section">
          <h1>Plan Poker</h1>
          <p>Agile Estimation Made Simple</p>
        </div>

        {error && (
          <div className="error-message">
            {error}
          </div>
        )}

        <div className="join-section">
          <h2>Join Existing Session</h2>
          <div className="input-group">
            <input
              type="text"
              className="poker-input join-code-input"
              placeholder="Enter 6-character code"
              value={joinCode}
              onChange={handleJoinCodeChange}
              onKeyPress={(e) => handleKeyPress(e, 'join')}
              disabled={isLoading}
            />
            <button
              className="poker-button"
              onClick={handleJoinSession}
              disabled={joinCode.length !== 6 || isLoading}
            >
              {isLoading ? 'Joining...' : 'Join Session'}
            </button>
          </div>
        </div>

        <div className="divider">
          <span>or</span>
        </div>

        <div className="create-section">
          <h2>Create New Session</h2>
          <div className="create-form">
            <div className="form-group">
              <label htmlFor="sessionName">Session Name</label>
              <input
                id="sessionName"
                type="text"
                className="poker-input"
                placeholder="Sprint 23 Planning"
                value={newSessionName}
                onChange={(e) => setNewSessionName(e.target.value)}
                onKeyPress={(e) => handleKeyPress(e, 'create')}
                disabled={isLoading}
              />
            </div>

            <div className="form-group">
              <label htmlFor="deckType">Estimation Scale</label>
              <select
                id="deckType"
                className="poker-select"
                value={deckType}
                onChange={(e) => setDeckType(e.target.value)}
                disabled={isLoading}
              >
                <option value="tshirt">T-Shirt (XXS, XS, S, M, L, XL, XXL)</option>
                <option value="fibonacci">Fibonacci (1, 2, 3, 5, 8, 13, 21)</option>
                <option value="powers">Powers of 2 (1, 2, 4, 8, 16, 32, 64)</option>
              </select>
            </div>

            <button
              className="poker-button create-button"
              onClick={handleCreateSession}
              disabled={!newSessionName.trim() || isLoading}
            >
              {isLoading ? 'Creating...' : 'Create Session'}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
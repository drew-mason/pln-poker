import React, { useState } from 'react';

const DECK_SCALES = {
  tshirt: ['XXS', 'XS', 'S', 'M', 'L', 'XL', 'XXL'],
  fibonacci: ['1', '2', '3', '5', '8', '13', '21'],
  powers: ['1', '2', '4', '8', '16', '32', '64']
};

export default function DealerControls({ 
  session, 
  currentStory, 
  onRevealVotes, 
  onSetEstimate, 
  isVotesRevealed 
}) {
  const [selectedEstimate, setSelectedEstimate] = useState('');
  const [timeLimit, setTimeLimit] = useState('no_limit');

  const deckTypeValue = typeof session?.deck_type === 'object' 
    ? session.deck_type.display_value 
    : session?.deck_type;

  const estimates = DECK_SCALES[deckTypeValue] || DECK_SCALES.tshirt;

  const handleFinalizeEstimate = () => {
    if (selectedEstimate && currentStory) {
      onSetEstimate(selectedEstimate);
      setSelectedEstimate('');
    }
  };

  return (
    <div className="dealer-controls poker-panel">
      <h3>Dealer Controls</h3>

      <div className="control-section">
        <h4>Actions</h4>
        
        <div className="action-buttons">
          <button 
            className="poker-button"
            onClick={onRevealVotes}
            disabled={!currentStory}
          >
            {isVotesRevealed ? '🙈 Hide Votes' : '👁️ Reveal Votes'}
          </button>

          <button 
            className="poker-button secondary"
            disabled={!currentStory}
          >
            🔄 Re-vote
          </button>

          <button 
            className="poker-button secondary"
            disabled={!currentStory}
          >
            ⏭️ Skip
          </button>
        </div>

        <div className="time-limit-control">
          <label htmlFor="timeLimit">Time Limit</label>
          <select
            id="timeLimit"
            className="poker-select"
            value={timeLimit}
            onChange={(e) => setTimeLimit(e.target.value)}
          >
            <option value="no_limit">No limit</option>
            <option value="30s">30 seconds</option>
            <option value="1m">1 minute</option>
            <option value="2m">2 minutes</option>
            <option value="5m">5 minutes</option>
          </select>
        </div>
      </div>

      {isVotesRevealed && currentStory && (
        <div className="control-section">
          <h4>Finalize Estimate</h4>
          
          <div className="estimate-selection">
            <select
              className="poker-select"
              value={selectedEstimate}
              onChange={(e) => setSelectedEstimate(e.target.value)}
            >
              <option value="">Select final estimate</option>
              {estimates.map(estimate => (
                <option key={estimate} value={estimate}>{estimate}</option>
              ))}
            </select>

            <button
              className="poker-button complete-button"
              onClick={handleFinalizeEstimate}
              disabled={!selectedEstimate}
            >
              ✅ Complete & Next
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
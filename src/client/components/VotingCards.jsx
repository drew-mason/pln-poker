import React from 'react';

const DECK_SCALES = {
  tshirt: ['XXS', 'XS', 'S', 'M', 'L', 'XL', 'XXL', '?'],
  fibonacci: ['1', '2', '3', '5', '8', '13', '21', '?'],
  powers: ['1', '2', '4', '8', '16', '32', '64', '?']
};

export default function VotingCards({ deckType, selectedVote, hasVoted, onVote, disabled }) {
  const deckTypeValue = typeof deckType === 'object' ? deckType.display_value : deckType;
  const cards = DECK_SCALES[deckTypeValue] || DECK_SCALES.tshirt;

  return (
    <div className="voting-cards-container">
      <h3>Your Estimate</h3>
      <div className="voting-cards">
        {cards.map(card => (
          <button
            key={card}
            className={`poker-card ${selectedVote === card ? 'selected' : ''} ${disabled ? 'disabled' : ''}`}
            onClick={() => !disabled && !hasVoted && onVote(card)}
            disabled={disabled || hasVoted}
          >
            {card}
          </button>
        ))}
      </div>
      
      {hasVoted && (
        <div className="vote-status">
          ✅ You voted: <strong>{selectedVote}</strong>
        </div>
      )}
      
      {disabled && !hasVoted && (
        <div className="vote-status muted">
          Voting is currently disabled
        </div>
      )}
    </div>
  );
}
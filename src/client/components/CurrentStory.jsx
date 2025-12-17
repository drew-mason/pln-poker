import React from 'react';

export default function CurrentStory({ 
  story, 
  votes, 
  results, 
  isVotesRevealed, 
  isDealer, 
  onEditStory 
}) {
  if (!story) {
    return (
      <div className="current-story poker-panel">
        <div className="no-story">
          <h2>No Story Selected</h2>
          <p>Select a story from the queue to begin estimation</p>
        </div>
      </div>
    );
  }

  const storyNumber = typeof story.number === 'object' 
    ? story.number.display_value 
    : story.number;
  
  const storyTitle = typeof story.title === 'object'
    ? story.title.display_value
    : story.title;

  const storyDescription = typeof story.description === 'object'
    ? story.description.display_value
    : story.description;

  const acceptanceCriteria = typeof story.acceptance_criteria === 'object'
    ? story.acceptance_criteria.display_value
    : story.acceptance_criteria;

  const voteCount = votes?.length || 0;
  const voteDistribution = calculateVoteDistribution(votes, isVotesRevealed);

  return (
    <div className="current-story poker-panel">
      <div className="story-header">
        <div className="story-info">
          <span className="story-number">{storyNumber}</span>
          <h2 className="story-title">{storyTitle}</h2>
        </div>
        
        {isDealer && (
          <div className="story-actions">
            <button 
              className="poker-button secondary"
              onClick={() => onEditStory(story)}
            >
              ✏️ Edit
            </button>
          </div>
        )}
      </div>

      {storyDescription && (
        <div className="story-section">
          <h4>Description</h4>
          <p>{storyDescription}</p>
        </div>
      )}

      {acceptanceCriteria && (
        <div className="story-section">
          <h4>Acceptance Criteria</h4>
          <div className="acceptance-criteria">
            {acceptanceCriteria.split('\n').map((line, index) => (
              <p key={index}>{line}</p>
            ))}
          </div>
        </div>
      )}

      {voteCount > 0 && (
        <div className="vote-results">
          <h4>Voting Progress</h4>
          <div className="vote-progress">
            <span>{voteCount} vote{voteCount !== 1 ? 's' : ''} submitted</span>
          </div>

          {isVotesRevealed && results && (
            <div className="results-panel">
              <h4>Results</h4>
              <div className="vote-distribution">
                {Object.entries(voteDistribution).map(([estimate, count]) => (
                  <div key={estimate} className="vote-bar">
                    <span className="estimate-label">{estimate}</span>
                    <div className="bar-container">
                      <div 
                        className="bar-fill"
                        style={{ width: `${(count / voteCount) * 100}%` }}
                      />
                      <span className="count">{count}</span>
                    </div>
                  </div>
                ))}
              </div>

              {results.average && (
                <div className="consensus">
                  <strong>Average: {results.average}</strong>
                </div>
              )}

              <button className="poker-button secondary copy-results">
                📋 Copy Results
              </button>
            </div>
          )}
        </div>
      )}
    </div>
  );
}

function calculateVoteDistribution(votes, isRevealed) {
  if (!isRevealed || !votes) return {};

  const distribution = {};
  votes.forEach(vote => {
    const estimate = typeof vote.estimate === 'object' 
      ? vote.estimate.display_value 
      : vote.estimate;
    distribution[estimate] = (distribution[estimate] || 0) + 1;
  });

  return distribution;
}
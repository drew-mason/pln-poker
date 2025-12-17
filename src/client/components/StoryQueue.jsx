import React, { useState } from 'react';
import ImportStoriesModal from './ImportStoriesModal.jsx';

export default function StoryQueue({ 
  stories, 
  currentStoryId, 
  isDealer, 
  onSelectStory, 
  onEditStory,
  onRefresh 
}) {
  const [showImportModal, setShowImportModal] = useState(false);

  const currentId = typeof currentStoryId === 'object' 
    ? currentStoryId.value 
    : currentStoryId;

  const sortedStories = [...(stories || [])].sort((a, b) => {
    const orderA = typeof a.order === 'object' ? parseInt(a.order.display_value) : parseInt(a.order) || 0;
    const orderB = typeof b.order === 'object' ? parseInt(b.order.display_value) : parseInt(b.order) || 0;
    return orderA - orderB;
  });

  return (
    <div className="story-queue poker-panel">
      <div className="queue-header">
        <h3>Story Queue</h3>
        {isDealer && (
          <button 
            className="poker-button secondary add-story-btn"
            onClick={() => setShowImportModal(true)}
          >
            + Add Story
          </button>
        )}
      </div>

      <div className="stories-list">
        {sortedStories.length === 0 ? (
          <div className="empty-queue">
            <p>No stories in queue</p>
            {isDealer && (
              <button 
                className="poker-button"
                onClick={() => setShowImportModal(true)}
              >
                Import Stories
              </button>
            )}
          </div>
        ) : (
          sortedStories.map(story => {
            const storyId = typeof story.sys_id === 'object' ? story.sys_id.value : story.sys_id;
            const storyNumber = typeof story.number === 'object' ? story.number.display_value : story.number;
            const storyTitle = typeof story.title === 'object' ? story.title.display_value : story.title;
            const finalEstimate = typeof story.final_estimate === 'object' ? story.final_estimate.display_value : story.final_estimate;
            const status = typeof story.status === 'object' ? story.status.display_value : story.status;
            
            const isCurrent = storyId === currentId;
            const isCompleted = status === 'estimated';

            return (
              <div 
                key={storyId}
                className={`story-item ${isCurrent ? 'current' : ''} ${isCompleted ? 'completed' : ''}`}
                onClick={() => isDealer && !isCurrent && onSelectStory(storyId)}
              >
                <div className="story-header">
                  <span className="story-number">{storyNumber}</span>
                  {finalEstimate && (
                    <span className="final-estimate">{finalEstimate}</span>
                  )}
                </div>
                
                <div className="story-title">{storyTitle}</div>
                
                <div className="story-status">
                  {isCurrent && <span className="current-indicator">▶ Current</span>}
                  {isCompleted && <span className="completed-indicator">✅ Done</span>}
                  {status === 'voting' && <span className="voting-indicator">🗳️ Voting</span>}
                </div>

                {isDealer && (
                  <div className="story-actions">
                    <button 
                      className="action-btn edit-btn"
                      onClick={(e) => {
                        e.stopPropagation();
                        onEditStory(story);
                      }}
                      title="Edit story"
                    >
                      ✏️
                    </button>
                  </div>
                )}
              </div>
            );
          })
        )}
      </div>

      {showImportModal && (
        <ImportStoriesModal
          onClose={() => setShowImportModal(false)}
          onImportComplete={() => {
            setShowImportModal(false);
            onRefresh();
          }}
        />
      )}
    </div>
  );
}
import React, { useState, useEffect, useMemo } from 'react';
import { PokerService } from '../services/PokerService.js';

export default function ImportStoriesModal({ onClose, onImportComplete }) {
  const svc = useMemo(() => new PokerService(), []);
  const [stories, setStories] = useState([]);
  const [selectedStories, setSelectedStories] = useState(new Set());
  const [searchTerm, setSearchTerm] = useState('');
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    loadStories();
  }, [searchTerm]);

  const loadStories = async () => {
    try {
      setIsLoading(true);
      setError('');

      const queryParams = {
        sysparm_query: searchTerm ? `short_descriptionLIKE${searchTerm}` : 'active=true',
        sysparm_fields: 'sys_id,number,short_description,sprint,state',
        sysparm_orderby: 'number'
      };

      const results = await svc.searchRmStories(queryParams);
      setStories(results);
    } catch (error) {
      setError('Failed to load stories');
      console.error('Error loading stories:', error);
    } finally {
      setIsLoading(false);
    }
  };

  const handleStoryToggle = (storyId) => {
    const newSelected = new Set(selectedStories);
    if (newSelected.has(storyId)) {
      newSelected.delete(storyId);
    } else {
      newSelected.add(storyId);
    }
    setSelectedStories(newSelected);
  };

  const handleImportSelected = async () => {
    if (selectedStories.size === 0) return;

    try {
      setIsLoading(true);
      // In a real implementation, this would make API calls to create poker stories
      const selectedStoriesList = stories.filter(story => 
        selectedStories.has(typeof story.sys_id === 'object' ? story.sys_id.value : story.sys_id)
      );
      
      console.log('Importing stories:', selectedStoriesList);
      
      // Simulate API call delay
      await new Promise(resolve => setTimeout(resolve, 1000));
      
      onImportComplete();
    } catch (error) {
      setError('Failed to import stories');
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal-content import-modal" onClick={(e) => e.stopPropagation()}>
        <div className="modal-header">
          <h2>Import Stories from Agile Development</h2>
          <button className="close-button" onClick={onClose}>×</button>
        </div>

        <div className="modal-body">
          <div className="search-section">
            <input
              type="text"
              className="poker-input"
              placeholder="Search stories by title..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
          </div>

          {error && (
            <div className="error-message">{error}</div>
          )}

          {isLoading ? (
            <div className="loading">
              <div className="spinner"></div>
            </div>
          ) : (
            <div className="stories-table">
              <div className="table-header">
                <span>Select</span>
                <span>Number</span>
                <span>Description</span>
                <span>Sprint</span>
                <span>State</span>
              </div>

              <div className="table-body">
                {stories.length === 0 ? (
                  <div className="no-results">
                    <p>No stories found</p>
                  </div>
                ) : (
                  stories.map(story => {
                    const storyId = typeof story.sys_id === 'object' ? story.sys_id.value : story.sys_id;
                    const storyNumber = typeof story.number === 'object' ? story.number.display_value : story.number;
                    const shortDescription = typeof story.short_description === 'object' ? story.short_description.display_value : story.short_description;
                    const sprint = typeof story.sprint === 'object' ? story.sprint.display_value : story.sprint;
                    const state = typeof story.state === 'object' ? story.state.display_value : story.state;
                    
                    return (
                      <div key={storyId} className="table-row">
                        <input
                          type="checkbox"
                          checked={selectedStories.has(storyId)}
                          onChange={() => handleStoryToggle(storyId)}
                        />
                        <span className="story-number">{storyNumber}</span>
                        <span className="story-description">{shortDescription}</span>
                        <span className="story-sprint">{sprint || '-'}</span>
                        <span className="story-state">{state}</span>
                      </div>
                    );
                  })
                )}
              </div>
            </div>
          )}
        </div>

        <div className="modal-footer">
          <div className="selected-count">
            {selectedStories.size} story{selectedStories.size !== 1 ? 's' : ''} selected
          </div>
          
          <div className="modal-actions">
            <button className="poker-button secondary" onClick={onClose}>
              Cancel
            </button>
            <button 
              className="poker-button"
              onClick={handleImportSelected}
              disabled={selectedStories.size === 0 || isLoading}
            >
              {isLoading ? 'Importing...' : `Import Selected (${selectedStories.size})`}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
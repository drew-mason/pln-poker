import React, { useState } from 'react';

export default function StoryEditor({ story, onCancel, onSave }) {
  const [formData, setFormData] = useState({
    number: typeof story?.number === 'object' ? story.number.display_value : story?.number || '',
    title: typeof story?.title === 'object' ? story.title.display_value : story?.title || '',
    description: typeof story?.description === 'object' ? story.description.display_value : story?.description || '',
    acceptance_criteria: typeof story?.acceptance_criteria === 'object' ? story.acceptance_criteria.display_value : story?.acceptance_criteria || ''
  });

  const handleChange = (field, value) => {
    setFormData(prev => ({ ...prev, [field]: value }));
  };

  const handleSave = () => {
    // In a real implementation, this would make an API call to update the story
    console.log('Saving story:', formData);
    onSave(formData);
  };

  const generateWithAI = (field) => {
    // Placeholder for AI generation functionality
    alert('AI generation feature coming soon!');
  };

  return (
    <div className="story-editor poker-panel">
      <h3>Story Editor</h3>

      <div className="editor-form">
        <div className="form-group">
          <label htmlFor="storyNumber">Story Number</label>
          <input
            id="storyNumber"
            type="text"
            className="poker-input"
            value={formData.number}
            onChange={(e) => handleChange('number', e.target.value)}
            readOnly={!!story}
          />
        </div>

        <div className="form-group">
          <label htmlFor="storyTitle">Title</label>
          <input
            id="storyTitle"
            type="text"
            className="poker-input"
            value={formData.title}
            onChange={(e) => handleChange('title', e.target.value)}
            placeholder="Enter story title"
          />
        </div>

        <div className="form-group">
          <div className="label-with-action">
            <label htmlFor="storyDescription">Description</label>
            <button 
              className="poker-button secondary ai-button"
              onClick={() => generateWithAI('description')}
            >
              ✨ Generate with AI
            </button>
          </div>
          <textarea
            id="storyDescription"
            className="poker-textarea"
            value={formData.description}
            onChange={(e) => handleChange('description', e.target.value)}
            placeholder="Enter story description"
            rows={4}
          />
        </div>

        <div className="form-group">
          <div className="label-with-action">
            <label htmlFor="acceptanceCriteria">Acceptance Criteria</label>
            <button 
              className="poker-button secondary ai-button"
              onClick={() => generateWithAI('acceptance_criteria')}
            >
              ✨ Generate with AI
            </button>
          </div>
          <textarea
            id="acceptanceCriteria"
            className="poker-textarea"
            value={formData.acceptance_criteria}
            onChange={(e) => handleChange('acceptance_criteria', e.target.value)}
            placeholder="Enter acceptance criteria (one per line)"
            rows={5}
          />
        </div>

        <div className="editor-actions">
          <button 
            className="poker-button secondary"
            onClick={onCancel}
          >
            Cancel
          </button>
          <button 
            className="poker-button"
            onClick={handleSave}
          >
            Save Changes
          </button>
        </div>
      </div>
    </div>
  );
}
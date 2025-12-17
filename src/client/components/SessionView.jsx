import React, { useState, useEffect, useMemo, useCallback } from 'react';
import { PokerService } from '../services/PokerService.js';
import SessionHeader from './SessionHeader.jsx';
import StoryEditor from './StoryEditor.jsx';
import CurrentStory from './CurrentStory.jsx';
import VotingCards from './VotingCards.jsx';
import DealerControls from './DealerControls.jsx';
import StoryQueue from './StoryQueue.jsx';
import './SessionView.css';

export default function SessionView({ sessionId, initialSessionData, onNavigateHome }) {
  const svc = useMemo(() => new PokerService(), []);
  const [sessionData, setSessionData] = useState(initialSessionData);
  const [isLoading, setIsLoading] = useState(!initialSessionData);
  const [error, setError] = useState('');
  const [selectedVote, setSelectedVote] = useState('');
  const [hasVoted, setHasVoted] = useState(false);
  const [editingStory, setEditingStory] = useState(null);
  const [ambChannel, setAmbChannel] = useState(null);

  // Get current user info
  const currentUser = window.g_user || {};
  const isDealer = sessionData?.session?.dealer?.value === currentUser.userID;

  useEffect(() => {
    if (!sessionData) {
      loadSessionData();
    } else {
      setupAMBSubscription();
    }

    return () => {
      if (ambChannel) {
        try {
          window.amb?.getChannel(ambChannel)?.unsubscribe();
        } catch (e) {
          console.warn('Error unsubscribing from AMB channel:', e);
        }
      }
    };
  }, [sessionId]);

  const loadSessionData = async () => {
    try {
      setIsLoading(true);
      setError('');
      const data = await svc.getSessionData(sessionId);
      setSessionData(data);
      setupAMBSubscription();
    } catch (error) {
      setError(error.message);
    } finally {
      setIsLoading(false);
    }
  };

  const setupAMBSubscription = () => {
    if (!window.amb || !sessionId) return;

    const channel = `/poker/session/${sessionId}/votes`;
    setAmbChannel(channel);

    try {
      window.amb.getChannel(channel).subscribe((message) => {
        const data = JSON.parse(message.data);
        handleAMBMessage(data);
      });
    } catch (e) {
      console.warn('AMB not available, real-time updates disabled');
    }
  };

  const handleAMBMessage = useCallback((data) => {
    switch (data.type) {
      case 'vote_update':
        // Refresh session data to show updated vote counts
        loadSessionData();
        break;
      case 'votes_revealed':
        // Update session with revealed votes
        setSessionData(prev => ({
          ...prev,
          session: {
            ...prev.session,
            is_votes_revealed: true
          },
          votes: data.votes,
          results: data.results
        }));
        break;
      case 'story_changed':
        // Refresh to get new current story
        loadSessionData();
        setSelectedVote('');
        setHasVoted(false);
        break;
      case 'participant_joined':
      case 'participant_left':
        // Refresh participant list
        loadSessionData();
        break;
      case 'estimate_set':
        // Refresh to show final estimate
        loadSessionData();
        break;
    }
  }, [sessionId]);

  const handleVote = async (estimate) => {
    if (hasVoted || !sessionData?.current_story) return;

    try {
      await svc.submitVote({
        story_id: typeof sessionData.current_story.sys_id === 'object' 
          ? sessionData.current_story.sys_id.value 
          : sessionData.current_story.sys_id,
        estimate
      });

      setSelectedVote(estimate);
      setHasVoted(true);
    } catch (error) {
      setError(error.message);
    }
  };

  const handleRevealVotes = async () => {
    if (!isDealer) return;

    try {
      await svc.revealVotes(sessionId);
      // AMB will handle the UI update
    } catch (error) {
      setError(error.message);
    }
  };

  const handleSetCurrentStory = async (storyId) => {
    if (!isDealer) return;

    try {
      await svc.setCurrentStory(sessionId, storyId);
      // AMB will handle the UI update
    } catch (error) {
      setError(error.message);
    }
  };

  const handleSetEstimate = async (estimate) => {
    if (!isDealer || !sessionData?.current_story) return;

    try {
      await svc.setEstimate({
        story_id: typeof sessionData.current_story.sys_id === 'object'
          ? sessionData.current_story.sys_id.value
          : sessionData.current_story.sys_id,
        estimate
      });
      // AMB will handle the UI update
    } catch (error) {
      setError(error.message);
    }
  };

  if (isLoading) {
    return (
      <div className="loading">
        <div className="spinner"></div>
      </div>
    );
  }

  if (error && !sessionData) {
    return (
      <div className="poker-panel error-container">
        <div className="error-message">{error}</div>
        <button className="poker-button" onClick={onNavigateHome}>
          Back to Home
        </button>
      </div>
    );
  }

  return (
    <div className="session-view">
      <SessionHeader
        session={sessionData?.session}
        participants={sessionData?.participants || []}
        onNavigateHome={onNavigateHome}
      />

      {error && (
        <div className="error-message">{error}</div>
      )}

      <div className="session-content">
        <div className="left-column">
          {editingStory ? (
            <StoryEditor
              story={editingStory}
              onCancel={() => setEditingStory(null)}
              onSave={() => {
                setEditingStory(null);
                loadSessionData();
              }}
            />
          ) : (
            <div className="left-column-placeholder">
              <p>Select a story to edit</p>
            </div>
          )}
        </div>

        <div className="center-column">
          <CurrentStory
            story={sessionData?.current_story}
            votes={sessionData?.votes || []}
            results={sessionData?.results}
            isVotesRevealed={sessionData?.session?.is_votes_revealed}
            isDealer={isDealer}
            onEditStory={setEditingStory}
          />

          <VotingCards
            deckType={sessionData?.session?.deck_type}
            selectedVote={selectedVote}
            hasVoted={hasVoted}
            onVote={handleVote}
            disabled={!sessionData?.current_story || sessionData?.session?.is_votes_revealed}
          />
        </div>

        <div className="right-column">
          {isDealer && (
            <DealerControls
              session={sessionData?.session}
              currentStory={sessionData?.current_story}
              onRevealVotes={handleRevealVotes}
              onSetEstimate={handleSetEstimate}
              isVotesRevealed={sessionData?.session?.is_votes_revealed}
            />
          )}

          <StoryQueue
            stories={sessionData?.stories || []}
            currentStoryId={sessionData?.current_story?.sys_id}
            isDealer={isDealer}
            onSelectStory={handleSetCurrentStory}
            onEditStory={setEditingStory}
            onRefresh={loadSessionData}
          />
        </div>
      </div>
    </div>
  );
}
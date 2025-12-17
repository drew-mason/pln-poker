export class PokerService {
  constructor() {
    this.baseUrl = '/api/x_902080_plan_pokr/poker';
  }

  async createSession(sessionData) {
    try {
      const response = await fetch(`${this.baseUrl}/session`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Accept': 'application/json',
          'X-UserToken': window.g_ck
        },
        body: JSON.stringify(sessionData)
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.error?.message || 'Failed to create session');
      }

      return data.result || data;
    } catch (error) {
      console.error('Error creating session:', error);
      throw error;
    }
  }

  async joinSession(joinCode) {
    try {
      const response = await fetch(`${this.baseUrl}/session/${joinCode}`, {
        method: 'GET',
        headers: {
          'Accept': 'application/json',
          'X-UserToken': window.g_ck
        }
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.error?.message || 'Failed to join session');
      }

      return data.result || data;
    } catch (error) {
      console.error('Error joining session:', error);
      throw error;
    }
  }

  async getSessionData(sessionId) {
    try {
      const response = await fetch(`${this.baseUrl}/session/${sessionId}/data`, {
        method: 'GET',
        headers: {
          'Accept': 'application/json',
          'X-UserToken': window.g_ck
        }
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.error?.message || 'Failed to get session data');
      }

      return data.result || data;
    } catch (error) {
      console.error('Error getting session data:', error);
      throw error;
    }
  }

  async submitVote(voteData) {
    try {
      const response = await fetch(`${this.baseUrl}/vote`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Accept': 'application/json',
          'X-UserToken': window.g_ck
        },
        body: JSON.stringify(voteData)
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.error?.message || 'Failed to submit vote');
      }

      return data.result || data;
    } catch (error) {
      console.error('Error submitting vote:', error);
      throw error;
    }
  }

  async revealVotes(sessionId) {
    try {
      const response = await fetch(`${this.baseUrl}/reveal`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Accept': 'application/json',
          'X-UserToken': window.g_ck
        },
        body: JSON.stringify({ session_id: sessionId })
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.error?.message || 'Failed to reveal votes');
      }

      return data.result || data;
    } catch (error) {
      console.error('Error revealing votes:', error);
      throw error;
    }
  }

  async setEstimate(estimateData) {
    try {
      const response = await fetch(`${this.baseUrl}/estimate`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Accept': 'application/json',
          'X-UserToken': window.g_ck
        },
        body: JSON.stringify(estimateData)
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.error?.message || 'Failed to set estimate');
      }

      return data.result || data;
    } catch (error) {
      console.error('Error setting estimate:', error);
      throw error;
    }
  }

  async setCurrentStory(sessionId, storyId) {
    try {
      const response = await fetch(`${this.baseUrl}/session/${sessionId}/current-story`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Accept': 'application/json',
          'X-UserToken': window.g_ck
        },
        body: JSON.stringify({ story_id: storyId })
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.error?.message || 'Failed to set current story');
      }

      return data.result || data;
    } catch (error) {
      console.error('Error setting current story:', error);
      throw error;
    }
  }

  async searchRmStories(searchParams) {
    try {
      const params = new URLSearchParams({
        sysparm_display_value: 'all',
        sysparm_limit: '50',
        ...searchParams
      });

      const response = await fetch(`/api/now/table/rm_story?${params.toString()}`, {
        method: 'GET',
        headers: {
          'Accept': 'application/json',
          'X-UserToken': window.g_ck
        }
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error('Failed to search stories');
      }

      return data.result || [];
    } catch (error) {
      console.error('Error searching stories:', error);
      throw error;
    }
  }
}
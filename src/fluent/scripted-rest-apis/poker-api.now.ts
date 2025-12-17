import '@servicenow/sdk/global';
import { RestApi } from '@servicenow/sdk/core';
import { 
    createSession, 
    joinSession, 
    getSessionData, 
    submitVote, 
    revealVotes, 
    setEstimate, 
    setCurrentStory 
} from '../../server/rest/poker-handlers.js';

export const PokerRestApi = RestApi({
    $id: Now.ID['poker_rest_api'],
    name: 'Plan Poker API',
    service_id: 'poker',
    short_description: 'REST API for Plan Poker agile estimation sessions',
    active: true,
    enforce_acl: [],
    routes: [
        {
            $id: Now.ID['create_session_route'],
            method: 'POST',
            path: '/session',
            script: createSession,
            short_description: 'Create a new poker session'
        },
        {
            $id: Now.ID['join_session_route'],
            method: 'GET',
            path: '/session/{code}',
            script: joinSession,
            short_description: 'Join a poker session by code'
        },
        {
            $id: Now.ID['get_session_data_route'],
            method: 'GET',
            path: '/session/{sessionId}/data',
            script: getSessionData,
            short_description: 'Get full session data including participants, stories, and votes'
        },
        {
            $id: Now.ID['submit_vote_route'],
            method: 'POST',
            path: '/vote',
            script: submitVote,
            short_description: 'Submit a vote for the current story'
        },
        {
            $id: Now.ID['reveal_votes_route'],
            method: 'POST',
            path: '/reveal',
            script: revealVotes,
            short_description: 'Reveal votes for the current story'
        },
        {
            $id: Now.ID['set_estimate_route'],
            method: 'POST',
            path: '/estimate',
            script: setEstimate,
            short_description: 'Set the final estimate for a story'
        },
        {
            $id: Now.ID['set_current_story_route'],
            method: 'POST',
            path: '/session/{sessionId}/current-story',
            script: setCurrentStory,
            short_description: 'Set the current story for voting'
        }
    ]
});
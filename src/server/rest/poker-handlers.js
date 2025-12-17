import { gs, GlideRecord, GlideDateTime } from '@servicenow/glide';

// Create new poker session
export function createSession(request, response) {
    try {
        const body = request.body;
        const data = body.data || body;
        
        // Generate unique 6-character join code
        let joinCode;
        do {
            joinCode = generateJoinCode();
        } while (sessionExists(joinCode));
        
        // Create session record
        const sessionGr = new GlideRecord('x_902080_plan_pokr_session');
        sessionGr.initialize();
        sessionGr.setValue('name', data.name || 'New Session');
        sessionGr.setValue('join_code', joinCode);
        sessionGr.setValue('status', 'active');
        sessionGr.setValue('dealer', gs.getUserID());
        sessionGr.setValue('deck_type', data.deck_type || 'tshirt');
        sessionGr.setValue('is_votes_revealed', false);
        sessionGr.setValue('created_by', gs.getUserID());
        
        const sessionId = sessionGr.insert();
        
        if (!sessionId) {
            throw new Error('Failed to create session');
        }
        
        // Create dealer participant record
        const participantGr = new GlideRecord('x_902080_plan_pokr_participant');
        participantGr.initialize();
        participantGr.setValue('session', sessionId);
        participantGr.setValue('user', gs.getUserID());
        participantGr.setValue('display_name', gs.getUser().getDisplayName());
        participantGr.setValue('role', 'dealer');
        participantGr.setValue('is_active', true);
        participantGr.insert();
        
        response.setStatus(200);
        response.setBody({
            success: true,
            session_id: sessionId,
            join_code: joinCode,
            message: 'Session created successfully'
        });
        
    } catch (error) {
        gs.error('Error creating session: ' + error.message);
        response.setStatus(400);
        response.setBody({
            success: false,
            error: {
                message: error.message || 'Failed to create session'
            }
        });
    }
}

// Join session by code
export function joinSession(request, response) {
    try {
        const joinCode = request.pathParams.code;
        
        if (!joinCode || joinCode.length !== 6) {
            throw new Error('Invalid join code');
        }
        
        // Find session by join code
        const sessionGr = new GlideRecord('x_902080_plan_pokr_session');
        sessionGr.addQuery('join_code', joinCode);
        sessionGr.addQuery('status', 'active');
        sessionGr.query();
        
        if (!sessionGr.next()) {
            throw new Error('Session not found or no longer active');
        }
        
        const sessionId = sessionGr.getUniqueValue();
        const userId = gs.getUserID();
        
        // Check if user is already a participant
        const existingParticipant = new GlideRecord('x_902080_plan_pokr_participant');
        existingParticipant.addQuery('session', sessionId);
        existingParticipant.addQuery('user', userId);
        existingParticipant.query();
        
        if (!existingParticipant.next()) {
            // Create new participant record
            const participantGr = new GlideRecord('x_902080_plan_pokr_participant');
            participantGr.initialize();
            participantGr.setValue('session', sessionId);
            participantGr.setValue('user', userId);
            participantGr.setValue('display_name', gs.getUser().getDisplayName());
            participantGr.setValue('role', 'voter');
            participantGr.setValue('is_active', true);
            participantGr.insert();
        } else {
            // Update existing participant as active
            existingParticipant.setValue('is_active', true);
            existingParticipant.update();
        }
        
        response.setStatus(200);
        response.setBody({
            success: true,
            session_id: sessionId,
            session_name: sessionGr.getValue('name'),
            message: 'Joined session successfully'
        });
        
    } catch (error) {
        gs.error('Error joining session: ' + error.message);
        response.setStatus(400);
        response.setBody({
            success: false,
            error: {
                message: error.message || 'Failed to join session'
            }
        });
    }
}

// Get full session data
export function getSessionData(request, response) {
    try {
        const sessionId = request.pathParams.sessionId;
        
        const sessionGr = new GlideRecord('x_902080_plan_pokr_session');
        if (!sessionGr.get(sessionId)) {
            throw new Error('Session not found');
        }
        
        // Get session data
        const sessionData = {
            sys_id: sessionGr.getUniqueValue(),
            name: sessionGr.getValue('name'),
            join_code: sessionGr.getValue('join_code'),
            status: sessionGr.getValue('status'),
            deck_type: sessionGr.getValue('deck_type'),
            is_votes_revealed: sessionGr.getValue('is_votes_revealed'),
            dealer: {
                value: sessionGr.getValue('dealer'),
                display_value: sessionGr.getDisplayValue('dealer')
            }
        };
        
        // Get current story
        let currentStory = null;
        const currentStoryId = sessionGr.getValue('current_story');
        if (currentStoryId) {
            const storyGr = new GlideRecord('x_902080_plan_pokr_story');
            if (storyGr.get(currentStoryId)) {
                currentStory = {
                    sys_id: storyGr.getUniqueValue(),
                    number: storyGr.getValue('number'),
                    title: storyGr.getValue('title'),
                    description: storyGr.getValue('description'),
                    acceptance_criteria: storyGr.getValue('acceptance_criteria'),
                    status: storyGr.getValue('status')
                };
            }
        }
        
        // Get participants
        const participants = [];
        const participantGr = new GlideRecord('x_902080_plan_pokr_participant');
        participantGr.addQuery('session', sessionId);
        participantGr.query();
        while (participantGr.next()) {
            participants.push({
                sys_id: participantGr.getUniqueValue(),
                display_name: participantGr.getValue('display_name'),
                role: participantGr.getValue('role'),
                is_active: participantGr.getValue('is_active'),
                user: {
                    value: participantGr.getValue('user'),
                    display_value: participantGr.getDisplayValue('user')
                }
            });
        }
        
        // Get stories
        const stories = [];
        const storiesGr = new GlideRecord('x_902080_plan_pokr_story');
        storiesGr.addQuery('session', sessionId);
        storiesGr.orderBy('order');
        storiesGr.query();
        while (storiesGr.next()) {
            stories.push({
                sys_id: storiesGr.getUniqueValue(),
                number: storiesGr.getValue('number'),
                title: storiesGr.getValue('title'),
                final_estimate: storiesGr.getValue('final_estimate'),
                status: storiesGr.getValue('status'),
                order: storiesGr.getValue('order')
            });
        }
        
        // Get votes for current story
        const votes = [];
        if (currentStoryId) {
            const voteGr = new GlideRecord('x_902080_plan_pokr_vote');
            voteGr.addQuery('story', currentStoryId);
            voteGr.query();
            while (voteGr.next()) {
                votes.push({
                    sys_id: voteGr.getUniqueValue(),
                    estimate: voteGr.getValue('estimate'),
                    participant: {
                        value: voteGr.getValue('participant'),
                        display_value: voteGr.getDisplayValue('participant')
                    }
                });
            }
        }
        
        response.setStatus(200);
        response.setBody({
            success: true,
            session: sessionData,
            current_story: currentStory,
            participants: participants,
            stories: stories,
            votes: votes
        });
        
    } catch (error) {
        gs.error('Error getting session data: ' + error.message);
        response.setStatus(400);
        response.setBody({
            success: false,
            error: {
                message: error.message || 'Failed to get session data'
            }
        });
    }
}

// Submit vote
export function submitVote(request, response) {
    try {
        const body = request.body;
        const data = body.data || body;
        const userId = gs.getUserID();
        
        // Get participant ID
        const participantGr = new GlideRecord('x_902080_plan_pokr_participant');
        participantGr.addQuery('user', userId);
        participantGr.addQuery('session.current_story', data.story_id);
        participantGr.query();
        
        if (!participantGr.next()) {
            throw new Error('You are not a participant in this session');
        }
        
        const participantId = participantGr.getUniqueValue();
        
        // Check for existing vote
        const existingVoteGr = new GlideRecord('x_902080_plan_pokr_vote');
        existingVoteGr.addQuery('story', data.story_id);
        existingVoteGr.addQuery('participant', participantId);
        existingVoteGr.query();
        
        if (existingVoteGr.next()) {
            // Update existing vote
            existingVoteGr.setValue('estimate', data.estimate);
            existingVoteGr.setValue('voted_at', new GlideDateTime().getDisplayValue());
            existingVoteGr.update();
        } else {
            // Create new vote
            const voteGr = new GlideRecord('x_902080_plan_pokr_vote');
            voteGr.initialize();
            voteGr.setValue('story', data.story_id);
            voteGr.setValue('participant', participantId);
            voteGr.setValue('estimate', data.estimate);
            voteGr.setValue('voted_at', new GlideDateTime().getDisplayValue());
            voteGr.insert();
        }
        
        response.setStatus(200);
        response.setBody({
            success: true,
            message: 'Vote submitted successfully'
        });
        
    } catch (error) {
        gs.error('Error submitting vote: ' + error.message);
        response.setStatus(400);
        response.setBody({
            success: false,
            error: {
                message: error.message || 'Failed to submit vote'
            }
        });
    }
}

// Reveal votes
export function revealVotes(request, response) {
    try {
        const body = request.body;
        const data = body.data || body;
        const sessionId = data.session_id;
        
        // Update session to reveal votes
        const sessionGr = new GlideRecord('x_902080_plan_pokr_session');
        if (!sessionGr.get(sessionId)) {
            throw new Error('Session not found');
        }
        
        sessionGr.setValue('is_votes_revealed', true);
        sessionGr.update();
        
        response.setStatus(200);
        response.setBody({
            success: true,
            message: 'Votes revealed successfully'
        });
        
    } catch (error) {
        gs.error('Error revealing votes: ' + error.message);
        response.setStatus(400);
        response.setBody({
            success: false,
            error: {
                message: error.message || 'Failed to reveal votes'
            }
        });
    }
}

// Set final estimate
export function setEstimate(request, response) {
    try {
        const body = request.body;
        const data = body.data || body;
        
        // Update story with final estimate
        const storyGr = new GlideRecord('x_902080_plan_pokr_story');
        if (!storyGr.get(data.story_id)) {
            throw new Error('Story not found');
        }
        
        storyGr.setValue('final_estimate', data.estimate);
        storyGr.setValue('status', 'estimated');
        storyGr.update();
        
        response.setStatus(200);
        response.setBody({
            success: true,
            message: 'Estimate set successfully'
        });
        
    } catch (error) {
        gs.error('Error setting estimate: ' + error.message);
        response.setStatus(400);
        response.setBody({
            success: false,
            error: {
                message: error.message || 'Failed to set estimate'
            }
        });
    }
}

// Set current story
export function setCurrentStory(request, response) {
    try {
        const body = request.body;
        const data = body.data || body;
        const sessionId = request.pathParams.sessionId;
        
        // Update session current story
        const sessionGr = new GlideRecord('x_902080_plan_pokr_session');
        if (!sessionGr.get(sessionId)) {
            throw new Error('Session not found');
        }
        
        sessionGr.setValue('current_story', data.story_id);
        sessionGr.setValue('is_votes_revealed', false);
        sessionGr.update();
        
        // Update story status to voting
        const storyGr = new GlideRecord('x_902080_plan_pokr_story');
        if (storyGr.get(data.story_id)) {
            storyGr.setValue('status', 'voting');
            storyGr.update();
        }
        
        response.setStatus(200);
        response.setBody({
            success: true,
            message: 'Current story updated successfully'
        });
        
    } catch (error) {
        gs.error('Error setting current story: ' + error.message);
        response.setStatus(400);
        response.setBody({
            success: false,
            error: {
                message: error.message || 'Failed to set current story'
            }
        });
    }
}

// Helper functions
function generateJoinCode() {
    const chars = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789';
    let result = '';
    for (let i = 0; i < 6; i++) {
        result += chars.charAt(Math.floor(Math.random() * chars.length));
    }
    return result;
}

function sessionExists(joinCode) {
    const sessionGr = new GlideRecord('x_902080_plan_pokr_session');
    sessionGr.addQuery('join_code', joinCode);
    sessionGr.addQuery('status', 'active');
    sessionGr.query();
    return sessionGr.hasNext();
}
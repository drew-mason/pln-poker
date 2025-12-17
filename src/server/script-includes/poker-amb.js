import { gs, GlideDateTime } from '@servicenow/glide';

var PokerAMB = Class.create();
PokerAMB.prototype = {
    initialize: function() {
        this.amb = new sn_amb.AMBMessagePublisher();
    },
    
    publishVoteUpdate: function(sessionId, participantId, displayName) {
        var channel = '/poker/session/' + sessionId + '/votes';
        var message = {
            type: 'vote_update',
            participant_id: participantId,
            display_name: displayName,
            timestamp: new GlideDateTime().getNumericValue()
        };
        this.amb.publishToChannel(channel, JSON.stringify(message));
    },
    
    publishVotesRevealed: function(sessionId, votes, results) {
        var channel = '/poker/session/' + sessionId + '/votes';
        var message = {
            type: 'votes_revealed',
            votes: votes,
            results: results,
            timestamp: new GlideDateTime().getNumericValue()
        };
        this.amb.publishToChannel(channel, JSON.stringify(message));
    },
    
    publishStoryChanged: function(sessionId, storyId, storyData) {
        var channel = '/poker/session/' + sessionId + '/votes';
        var message = {
            type: 'story_changed',
            story_id: storyId,
            story_data: storyData,
            timestamp: new GlideDateTime().getNumericValue()
        };
        this.amb.publishToChannel(channel, JSON.stringify(message));
    },
    
    publishParticipantJoined: function(sessionId, participant) {
        var channel = '/poker/session/' + sessionId + '/votes';
        var message = {
            type: 'participant_joined',
            participant: participant,
            timestamp: new GlideDateTime().getNumericValue()
        };
        this.amb.publishToChannel(channel, JSON.stringify(message));
    },
    
    publishParticipantLeft: function(sessionId, participantId) {
        var channel = '/poker/session/' + sessionId + '/votes';
        var message = {
            type: 'participant_left',
            participant_id: participantId,
            timestamp: new GlideDateTime().getNumericValue()
        };
        this.amb.publishToChannel(channel, JSON.stringify(message));
    },
    
    publishEstimateSet: function(sessionId, storyId, estimate) {
        var channel = '/poker/session/' + sessionId + '/votes';
        var message = {
            type: 'estimate_set',
            story_id: storyId,
            estimate: estimate,
            timestamp: new GlideDateTime().getNumericValue()
        };
        this.amb.publishToChannel(channel, JSON.stringify(message));
    },
    
    type: 'PokerAMB'
};
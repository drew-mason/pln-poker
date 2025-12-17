import { Record } from '@servicenow/sdk/core'

Record({
    $id: Now.ID['a1b2c3d4e5f6789012345678901234a7'],
    table: 'sys_ws_operation',
    data: {
        active: true,
        consumes: 'application/json',
        consumes_customized: false,
        enforce_acl: 'cf9d01d3e73003009d6247e603f6a990' as any,
        http_method: 'POST',
        name: 'vote',
        operation_script: `
                (function process(request, response) {
                    var body = request.body.data;
                    var votingService = new x_902080_plan_pokr.PokerVotingService();

                    var voteId = votingService.submitVote(
                        body.story_id,
                        body.participant_id,
                        body.estimate
                    );

                    if (voteId) {
                        response.setBody({
                            success: true,
                            vote_id: voteId
                        });
                    } else {
                        response.setStatus(500);
                        response.setBody({
                            success: false,
                            error: 'Failed to submit vote'
                        });
                    }
                })(request, response)
            `,
        operation_uri: '/api/x_902080_plan_pokr/plan_poker_api',
        produces: 'application/json,application/xml,text/xml',
        produces_customized: false,
        relative_path: '/',
        requires_acl_authorization: true,
        requires_authentication: true,
        requires_snc_internal_role: true,
        web_service_definition: 'a1b2c3d4e5f6789012345678901234a1',
    },
})

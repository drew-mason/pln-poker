import { Record } from '@servicenow/sdk/core'

Record({
    $id: Now.ID['a1b2c3d4e5f6789012345678901234a2'],
    table: 'sys_ws_operation',
    data: {
        active: true,
        consumes: 'application/json',
        consumes_customized: false,
        enforce_acl: 'cf9d01d3e73003009d6247e603f6a990' as any,
        http_method: 'POST',
        name: 'session',
        operation_script: `
                (function process(request, response) {
                    var body = request.body.data;
                    var manager = new x_902080_plan_pokr.PokerSessionManager();

                    var sessionId = manager.createSession({
                        name: body.name || 'New Session',
                        estimation_type: body.estimation_type || 'tshirt'
                    });

                    if (sessionId) {
                        var sessionData = manager.getSessionData(sessionId);
                        response.setBody({
                            success: true,
                            session: sessionData
                        });
                    } else {
                        response.setStatus(500);
                        response.setBody({
                            success: false,
                            error: 'Failed to create session'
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

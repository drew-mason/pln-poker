import { Record } from '@servicenow/sdk/core'

Record({
    $id: Now.ID['a1b2c3d4e5f6789012345678901234a3'],
    table: 'sys_ws_operation',
    data: {
        active: true,
        consumes: 'application/json',
        consumes_customized: false,
        enforce_acl: 'cf9d01d3e73003009d6247e603f6a990' as any,
        http_method: 'GET',
        name: 'join/{code}',
        operation_script: `
                (function process(request, response) {
                    var code = request.pathParams.code;
                    var manager = new x_902080_plan_pokr.PokerSessionManager();

                    var sessionData = manager.getSessionByCode(code);

                    if (sessionData) {
                        response.setBody({
                            success: true,
                            session: sessionData
                        });
                    } else {
                        response.setStatus(404);
                        response.setBody({
                            success: false,
                            error: 'Session not found or expired'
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

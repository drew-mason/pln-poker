import '@servicenow/sdk/global';
import { ScriptInclude } from '@servicenow/sdk/core';

export const PokerAMB = ScriptInclude({
    $id: Now.ID['PokerAMB'],
    name: 'PokerAMB',
    script: Now.include('../../server/script-includes/poker-amb.js'),
    description: 'AMB messaging for Plan Poker real-time updates',
    apiName: 'x_902080_plan_pokr.PokerAMB',
    callerAccess: 'tracking',
    clientCallable: true,
    mobileCallable: true,
    sandboxCallable: true,
    accessibleFrom: 'public',
    active: true,
});
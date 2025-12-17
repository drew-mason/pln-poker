import { Record } from '@servicenow/sdk/core'

Record({
    $id: Now.ID['69afedd95e7b32166a75048bd2e5e303'],
    table: 'sys_ux_macroponent',
    data: {
        associated_types: 'd8899a0473000010f7353c78caf6a750,c1251a89db4c1010793ddf6b5e96199c',
        category: 'component',
        composition: '[]',
        disable_auto_reflow: 'false',
        dispatched_events:
            '62831b879d7192071a46019cfb7d0b89,a54e54380bb6d1e13c096fe3a761d6e7,109e4c80aab5b11de2216742961d49ff',
        form_factors: '{}',
        layout: '{}',
        name: 'Plan Poker App',
        props: `[
    {
        "description": "The sys_id of the poker session to display",
        "fieldType": "string",
        "label": "Session ID",
        "mandatory": false,
        "name": "sessionId",
        "valueType": "string"
    },
    {
        "description": "6-character code to join an existing session",
        "fieldType": "string",
        "label": "Join Code",
        "mandatory": false,
        "name": "joinCode",
        "valueType": "string"
    }
]`,
        required_translations: '[ ]',
        root_component: '5604e5ebd2a1cb0e93f8589b65603b50',
        root_component_config: '{"sessionId":"@context/sessionId","joinCode":"@context/joinCode"}',
        root_component_definition: '{"availableSlots":[]}',
        schema_version: '1.0.0',
        style_config: '{}',
    },
})

import { Record } from '@servicenow/sdk/core'

Record({
    $id: Now.ID['48ff1e49232433df39b47d95f1103682'],
    table: 'sys_ux_lib_component_attr',
    data: {
        active: 'true',
        array: 'false',
        audit: 'false',
        calculation: `(function calculatedFieldValue(current) {

	// Add your code here
	return '';  // return the calculated value

})(current);`,
        column_label: 'Session ID',
        display: 'false',
        dynamic_creation: 'false',
        element: 'sessionId',
        element_reference: 'false',
        function_field: 'false',
        internal_type: 'string',
        label: 'Session ID',
        mandatory: 'false',
        max_length: '255',
        model: '5604e5ebd2a1cb0e93f8589b65603b50',
        model_id: '5604e5ebd2a1cb0e93f8589b65603b50',
        name: 'var__m_sys_ux_lib_component_attr_5604e5ebd2a1cb0e93f8589b65603b50',
        order: '100',
        primary: 'false',
        read_only: 'false',
        reference_floats: 'false',
        spell_check: 'false',
        staged: 'false',
        table_reference: 'false',
        text_index: 'false',
        unique: 'false',
        use_dependent_field: 'false',
        use_dynamic_default: 'false',
        use_reference_qualifier: 'simple',
        virtual: 'false',
        virtual_type: 'script',
        xml_view: 'false',
    },
})

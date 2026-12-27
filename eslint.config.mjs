import tsconfigs from 'eslint-config-salesforce-typescript';
import plugin from 'eslint-plugin-sf-plugin';

const configs = [
  ...tsconfigs,
  ...plugin.configs.recommended,
  // the rule reads ./messages, which this plugin does not have
  { rules: { 'sf-plugin/no-missing-messages': 'off' } },
];

export default configs;

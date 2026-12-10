const PLUGIN_NAME = '@vzhyhunou/vzh-plugin-datasource';
const PLUGIN_SPECIFIER = PLUGIN_NAME.replace(/^@/, '');

export function isDatasourcePluginSpecifier(specifier) {
  return (
    specifier === PLUGIN_NAME ||
    specifier === PLUGIN_SPECIFIER ||
    specifier.startsWith(`${PLUGIN_NAME}#`) ||
    specifier.startsWith(`${PLUGIN_SPECIFIER}#`)
  );
}

export function getDatasourceConfig(configService) {
  const plugins = configService.get('plugins', {});

  for (const [specifier, config] of Object.entries(plugins || {})) {
    if (isDatasourcePluginSpecifier(specifier)) {
      return config || {};
    }
  }

  return undefined;
}

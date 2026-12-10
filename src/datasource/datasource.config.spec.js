import {
  getDatasourceConfig,
  isDatasourcePluginSpecifier,
} from './datasource.config';

function createConfigService(values) {
  return {
    get: jest.fn((key, defaultValue) =>
      key in values ? values[key] : defaultValue
    ),
  };
}

describe('isDatasourcePluginSpecifier', () => {
  it('matches package name and repository specifier', () => {
    expect(
      isDatasourcePluginSpecifier('@vzhyhunou/vzh-plugin-datasource')
    ).toBe(true);
    expect(isDatasourcePluginSpecifier('vzhyhunou/vzh-plugin-datasource')).toBe(
      true
    );
  });

  it('matches specifiers with a git ref', () => {
    expect(
      isDatasourcePluginSpecifier('vzhyhunou/vzh-plugin-datasource#v1.0.0')
    ).toBe(true);
    expect(
      isDatasourcePluginSpecifier('@vzhyhunou/vzh-plugin-datasource#dev')
    ).toBe(true);
  });

  it('does not match other plugins', () => {
    expect(isDatasourcePluginSpecifier('test-owner/test-plugin')).toBe(false);
  });
});

describe('getDatasourceConfig', () => {
  const config = { type: 'sqljs', autoSave: false };

  it('reads config from plugin map by repository specifier', () => {
    const configService = createConfigService({
      plugins: { 'vzhyhunou/vzh-plugin-datasource': config },
    });

    expect(getDatasourceConfig(configService)).toBe(config);
  });

  it('reads config from plugin map by package name', () => {
    const configService = createConfigService({
      plugins: { '@vzhyhunou/vzh-plugin-datasource': config },
    });

    expect(getDatasourceConfig(configService)).toBe(config);
  });

  it('ignores other plugins in the plugin map', () => {
    const configService = createConfigService({
      plugins: {
        'test-owner/test-plugin': { enabled: true },
        'vzhyhunou/vzh-plugin-datasource': config,
      },
    });

    expect(getDatasourceConfig(configService)).toBe(config);
  });

  it('returns undefined for a plugin without config', () => {
    const configService = createConfigService({
      plugins: { 'test-owner/test-plugin': {} },
    });

    expect(getDatasourceConfig(configService)).toBeUndefined();
  });

  it('returns undefined for empty plugin config', () => {
    const configService = createConfigService({ plugins: {} });

    expect(getDatasourceConfig(configService)).toBeUndefined();
  });
});

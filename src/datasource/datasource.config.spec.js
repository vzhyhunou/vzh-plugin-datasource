import { getConfig } from './datasource.config';

function createConfigService(values) {
  return {
    get: jest.fn((key, defaultValue) =>
      key in values ? values[key] : defaultValue
    ),
  };
}

describe('getConfig', () => {
  const config = { type: 'sqljs', autoSave: false };

  it('reads config from plugin map by repository specifier', () => {
    const configService = createConfigService({
      plugins: { 'vzhyhunou/vzh-plugin-datasource': config },
    });

    expect(getConfig(configService)).toBe(config);
  });

  it('reads config from plugin map by package name', () => {
    const configService = createConfigService({
      plugins: { '@vzhyhunou/vzh-plugin-datasource': config },
    });

    expect(getConfig(configService)).toBe(config);
  });

  it('reads config from plugin map by specifier with a git ref', () => {
    const configService = createConfigService({
      plugins: { 'vzhyhunou/vzh-plugin-datasource#v1.0.0': config },
    });

    expect(getConfig(configService)).toBe(config);
  });

  it('ignores other plugins in the plugin map', () => {
    const configService = createConfigService({
      plugins: {
        'test-owner/test-plugin': { enabled: true },
        'vzhyhunou/vzh-plugin-datasource': config,
      },
    });

    expect(getConfig(configService)).toBe(config);
  });

  it('returns undefined for a plugin without config', () => {
    const configService = createConfigService({
      plugins: { 'test-owner/test-plugin': {} },
    });

    expect(getConfig(configService)).toBeUndefined();
  });

  it('returns undefined for empty plugin config', () => {
    const configService = createConfigService({ plugins: {} });

    expect(getConfig(configService)).toBeUndefined();
  });
});

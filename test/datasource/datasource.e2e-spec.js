import { Test } from '@nestjs/testing';
import DatasourceModule from '../../src/datasource/datasource.module';

describe('DatasourceModule', () => {
  let service;

  beforeEach(async () => {
    const moduleRef = await Test.createTestingModule({
      imports: [DatasourceModule],
    }).compile();

    service = moduleRef.get('DATASOURCE_PING');
  });

  it('resolves DATASOURCE_PING provider from plugin entry', () => {
    expect(service.ping()).toEqual({ status: 'ok' });
  });
});

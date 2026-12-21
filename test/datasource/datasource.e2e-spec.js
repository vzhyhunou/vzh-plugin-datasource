import { ConfigModule } from '@nestjs/config';
import { Test } from '@nestjs/testing';
import DatasourceModule from '../../src/datasource/datasource.module';
import { DataSourceService } from '../../src/datasource/datasource.service';

function createDatasourceConfig() {
  return {
    type: 'sqljs',
    autoSave: false,
    logging: false,
    entities: [],
  };
}

describe('DatasourceModule', () => {
  let moduleRef;
  let service;

  beforeEach(async () => {
    moduleRef = await Test.createTestingModule({
      imports: [
        ConfigModule.forRoot({
          isGlobal: true,
          load: [
            () => ({
              plugins: {
                'vzhyhunou/vzh-plugin-datasource': createDatasourceConfig(),
              },
            }),
          ],
        }),
        DatasourceModule,
      ],
    }).compile();

    service = moduleRef.get('DATASOURCE_SERVICE');
  });

  afterEach(async () => {
    await moduleRef.close();
  });

  it('resolves DATASOURCE_SERVICE with an initialized data source', () => {
    expect(service).toBeInstanceOf(DataSourceService);
    expect(service.dataSource).toBeDefined();
    expect(service.dataSource.isInitialized).toBe(true);
  });
});

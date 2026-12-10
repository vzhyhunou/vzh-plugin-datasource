import { ConfigModule } from '@nestjs/config';
import { Test } from '@nestjs/testing';
import DatasourceModule from '../../src/datasource/datasource.module';
import { DataSourceService } from '../../src/datasource/datasource.service';

const userSchema = {
  name: 'user',
  columns: {
    id: { type: Number, primary: true },
    name: { type: String },
  },
};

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
                'vzhyhunou/vzh-plugin-datasource':
                  createDatasourceConfig(),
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

  it('resolves DATASOURCE_SERVICE with injected data source', () => {
    expect(service).toBeInstanceOf(DataSourceService);
    expect(service.dataSource).toBeDefined();
    expect(service.dataSource.isInitialized).toBe(true);
  });

  it('registers entity schemas and exposes their repositories', async () => {
    await service.save([userSchema]);

    const repository = service.getRepository('user');

    expect(repository).toBeDefined();
    await repository.save({ id: 1, name: 'Alice' });
    expect(await repository.find()).toEqual([{ id: 1, name: 'Alice' }]);
  });

  it('removes entity schemas and their repositories', async () => {
    await service.save([userSchema]);
    expect(service.getRepository('user')).toBeDefined();

    await service.remove([{ name: 'user' }]);

    expect(service.getRepository('user')).toBeUndefined();
  });
});

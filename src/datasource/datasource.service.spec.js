import { EntitySchema } from 'typeorm';
import { BaseDataSourceService } from './base.datasource.service';
import { DataSourceService } from './datasource.service';

const userSchema = {
  name: 'user',
  columns: {
    id: { type: Number, primary: true },
  },
};

function createDataSource() {
  return {
    options: { entities: [] },
    buildMetadatas: jest.fn().mockResolvedValue(undefined),
    synchronize: jest.fn().mockResolvedValue(undefined),
    getRepository: jest.fn((entity) => ({ entity })),
  };
}

describe('DataSourceService', () => {
  it('extends BaseDataSourceService', () => {
    const service = new DataSourceService(createDataSource());

    expect(service).toBeInstanceOf(BaseDataSourceService);
  });

  it('uses the injected data source for schema operations', async () => {
    const dataSource = createDataSource();
    const service = new DataSourceService(dataSource);

    await service.save([userSchema]);

    expect(dataSource.options.entities[0]).toBeInstanceOf(EntitySchema);
    expect(service.getRepository('user')).toEqual({
      entity: dataSource.options.entities[0],
    });
    expect(dataSource.getRepository).toHaveBeenCalledWith(
      dataSource.options.entities[0]
    );
  });
});

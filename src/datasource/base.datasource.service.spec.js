import { EntitySchema } from 'typeorm';
import { BaseDataSourceService } from './base.datasource.service';

const userSchema = {
  name: 'user',
  columns: {
    id: { type: Number, primary: true },
  },
};

const pageSchema = {
  name: 'page',
  columns: {
    id: { type: Number, primary: true },
  },
};

function createDataSource(entities = []) {
  return {
    options: { entities: [...entities] },
    buildMetadatas: jest.fn().mockResolvedValue(undefined),
    synchronize: jest.fn().mockResolvedValue(undefined),
    getRepository: jest.fn((entity) => ({ entity })),
  };
}

describe('BaseDataSourceService', () => {
  describe('save', () => {
    it('adds entity schemas and synchronizes the data source', async () => {
      const entity = new EntitySchema(pageSchema);
      const dataSource = createDataSource([entity]);
      const service = new BaseDataSourceService(dataSource);

      await service.save([userSchema]);

      expect(dataSource.options.entities).toHaveLength(2);
      expect(dataSource.options.entities[0]).toBe(entity);
      expect(dataSource.options.entities[1]).toBeInstanceOf(EntitySchema);
      expect(dataSource.options.entities[1].options.name).toBe('user');
      expect(dataSource.buildMetadatas).toHaveBeenCalledTimes(1);
      expect(dataSource.synchronize).toHaveBeenCalledTimes(1);
      expect(dataSource.buildMetadatas.mock.invocationCallOrder[0]).toBeLessThan(
        dataSource.synchronize.mock.invocationCallOrder[0]
      );
    });

    it('keeps existing entity schemas', async () => {
      const entity = new EntitySchema(pageSchema);
      const dataSource = createDataSource([entity]);
      const service = new BaseDataSourceService(dataSource);

      await service.save([userSchema, userSchema]);

      expect(dataSource.options.entities).toHaveLength(3);
      expect(dataSource.options.entities[0]).toBe(entity);
    });
  });

  describe('remove', () => {
    it('removes entity schemas by name and synchronizes the data source', async () => {
      const user = new EntitySchema(userSchema);
      const page = new EntitySchema(pageSchema);
      const dataSource = createDataSource([user, page]);
      const service = new BaseDataSourceService(dataSource);

      await service.remove([{ name: 'user' }]);

      expect(dataSource.options.entities).toEqual([page]);
      expect(dataSource.buildMetadatas).toHaveBeenCalledTimes(1);
      expect(dataSource.synchronize).toHaveBeenCalledTimes(1);
    });

    it('keeps entity schemas that are not listed for removal', async () => {
      const user = new EntitySchema(userSchema);
      const dataSource = createDataSource([user]);
      const service = new BaseDataSourceService(dataSource);

      await service.remove([{ name: 'page' }]);

      expect(dataSource.options.entities).toEqual([user]);
    });
  });

  describe('getRepository', () => {
    it('returns repository for a registered entity schema', () => {
      const user = new EntitySchema(userSchema);
      const dataSource = createDataSource([user]);
      const service = new BaseDataSourceService(dataSource);

      expect(service.getRepository('user')).toEqual({ entity: user });
      expect(dataSource.getRepository).toHaveBeenCalledWith(user);
    });

    it('returns undefined for an unknown resource', () => {
      const dataSource = createDataSource([new EntitySchema(userSchema)]);
      const service = new BaseDataSourceService(dataSource);

      expect(service.getRepository('page')).toBeUndefined();
      expect(dataSource.getRepository).not.toHaveBeenCalled();
    });
  });
});

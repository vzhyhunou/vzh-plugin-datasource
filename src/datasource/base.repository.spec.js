import { In, Repository } from 'typeorm';
import './base.repository';

function createRepository({ primary = 'id' } = {}) {
  const repository = Object.create(Repository.prototype);
  Object.defineProperty(repository, 'metadata', {
    value: { primaryColumns: [{ propertyName: primary }] },
  });
  repository.findOneBy = jest.fn();
  repository.findBy = jest.fn();
  return repository;
}

describe('Repository extensions', () => {
  it('returns the primary column name', () => {
    const repository = createRepository({ primary: 'uuid' });

    expect(repository.getPrimaryColumnName()).toBe('uuid');
  });

  it('finds an item by the primary column', async () => {
    const repository = createRepository();
    repository.findOneBy.mockResolvedValue({ id: 1 });

    await expect(repository.findById(1)).resolves.toEqual({ id: 1 });
    expect(repository.findOneBy).toHaveBeenCalledWith({ id: 1 });
  });

  it('finds items by primary column values', async () => {
    const repository = createRepository();
    repository.findBy.mockResolvedValue([]);

    await repository.findByIdIn([1, 2]);

    expect(repository.findBy).toHaveBeenCalledWith({ id: In([1, 2]) });
  });
});

import { Dependencies, Injectable } from '@nestjs/common';
import { getDataSourceToken } from '@nestjs/typeorm';
import { BaseSourceService } from './basesource.service';

@Injectable()
@Dependencies(getDataSourceToken())
export class DataSourceService extends BaseSourceService {
  constructor(dataSource) {
    super(dataSource);
  }
}

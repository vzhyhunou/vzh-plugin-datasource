import { Dependencies, Injectable } from '@nestjs/common';
import { getDataSourceToken } from '@nestjs/typeorm';
import { BaseDataSourceService } from './base.datasource.service';

@Injectable()
@Dependencies(getDataSourceToken())
export class DataSourceService extends BaseDataSourceService {
  constructor(dataSource) {
    super(dataSource);
  }
}

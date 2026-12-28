import { Dependencies } from '@nestjs/common';
import { getDataSourceToken } from '@nestjs/typeorm';
import { BaseDataSourceService } from './base.datasource.service';

@Dependencies(getDataSourceToken())
export class DataSourceService extends BaseDataSourceService {
  constructor(dataSource) {
    super(dataSource);
  }
}

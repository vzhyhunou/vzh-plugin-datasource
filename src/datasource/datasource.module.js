import { Module } from '@nestjs/common';
import { ConfigModule, ConfigService } from '@nestjs/config';
import { TypeOrmModule } from '@nestjs/typeorm';
import './base.repository';
import { getConfig } from './datasource.config';
import { DataSourceService } from './datasource.service';

@Module({
  imports: [
    TypeOrmModule.forRootAsync({
      inject: [ConfigService],
      imports: [ConfigModule],
      useFactory: (configService) => getConfig(configService),
    }),
  ],
  providers: [
    {
      provide: 'DATASOURCE_SERVICE',
      useClass: DataSourceService,
    },
  ],
  exports: ['DATASOURCE_SERVICE']
})
export default class DatasourceModule {}

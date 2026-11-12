import { Module } from '@nestjs/common';

@Module({
  providers: [
    {
      provide: 'DATASOURCE_PING',
      useValue: {
        ping: () => ({ status: 'ok' }),
      },
    },
  ],
})
export default class DatasourceModule {}

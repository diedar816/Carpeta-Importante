import { Module } from '@nestjs/common';
import { SpoaService } from './spoa.service';
import { SpoaController } from './spoa.controller';

@Module({
  controllers: [SpoaController],
  providers: [SpoaService],
})
export class SpoaModule {}

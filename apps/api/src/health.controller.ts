import type { HealthResponse } from '@memoryclutch/contracts';
import { Controller, Get } from '@nestjs/common';

@Controller('health')
export class HealthController {
  @Get('live')
  live(): HealthResponse {
    return { status: 'ok' };
  }

  @Get('ready')
  ready(): HealthResponse {
    return { status: 'ok' };
  }
}

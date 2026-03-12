import { Controller } from '@nestjs/common';
import { MessagePattern } from '@nestjs/microservices';

@Controller()
export class AuthServiceController {
  @MessagePattern({ cmd: 'login' })
  login(data: { email: string }) {
    return {
      token: 'fake-jwt-token',
      user: {
        email: data.email,
      },
    };
  }
}

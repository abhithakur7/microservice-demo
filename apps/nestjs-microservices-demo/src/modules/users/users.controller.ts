import { Controller, Get, Inject } from '@nestjs/common';
import { ClientProxy } from '@nestjs/microservices';
import { ApiTags } from '@nestjs/swagger';
import { firstValueFrom } from 'rxjs';

type User = {
  id: number;
  name: string;
};

@ApiTags('Users')
@Controller('users')
export class UsersController {
  constructor(
    @Inject('USER_SERVICE')
    private readonly userClient: ClientProxy,
  ) {}

  @Get()
  async getUsers(): Promise<User[]> {
    return firstValueFrom(this.userClient.send({ cmd: 'get_users' }, {}));
  }
}

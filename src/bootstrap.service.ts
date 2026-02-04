import { Injectable, OnModuleInit } from '@nestjs/common';
import { UsersService } from './users/users.service';

@Injectable()
export class BootstrapService implements OnModuleInit {
  constructor(private usersService: UsersService) {}

  async onModuleInit() {
    const adminUser = process.env.ADMIN_USER || 'admin@example.com';
    const adminPass = process.env.ADMIN_PASS || 'password';
    const existing = await this.usersService.findByEmail(adminUser);
    if (!existing) {
      await this.usersService.create('Administrator', adminUser, adminPass);
      // eslint-disable-next-line no-console
      console.log('Created default admin:', adminUser);
    }
  }
}

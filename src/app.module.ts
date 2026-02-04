import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { UsersService } from './users/users.service';
import { UsersController } from './users/users.controller';
import { NamesService } from './names/names.service';
import { NamesController } from './names/names.controller';
import { AuthController } from './auth/auth.controller';
import { UserEntity } from './users/user.entity';
import { NameEntity } from './names/name.entity';
import { BootstrapService } from './bootstrap.service';

@Module({
  imports: [
    TypeOrmModule.forRoot({
      type: 'postgres',
      host: process.env.PG_HOST || 'localhost',
      port: Number(process.env.PG_PORT || 5432),
      username: process.env.PG_USER || 'docker_user',
      password: process.env.PG_PASSWORD || 'docker_password',
      database: process.env.PG_DB || 'docker_db',
      entities: [UserEntity, NameEntity],
      synchronize: true,
    }),
    TypeOrmModule.forFeature([UserEntity, NameEntity]),
  ],
  controllers: [AppController, UsersController, NamesController, AuthController],
  providers: [AppService, UsersService, NamesService, BootstrapService],
})
export class AppModule {}

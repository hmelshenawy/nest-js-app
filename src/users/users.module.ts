import { Module } from '@nestjs/common';
import { UsersService } from './users.service';
import { UsersController } from './users.controller';
import { userProvider } from './users.schema';
import { MongoosedbModule } from 'src/mongoosedb/mongoosedb.module';
import { JwtModule } from '@nestjs/jwt';
import { ConfigModule, ConfigService } from '@nestjs/config';

@Module({
  imports: [MongoosedbModule, ConfigModule, JwtModule.registerAsync({
    imports: [ConfigModule],

    inject: [ConfigService],

    useFactory: (configService: ConfigService) => ({
      secret: configService.get<string>('JWT_SECRET'),

      signOptions: {
        expiresIn: '1h',
      },
    }),
  }),
  ],
  controllers: [UsersController],
  providers: [UsersService, ...userProvider, ConfigService],
  exports: [...userProvider, UsersService]
})
export class UsersModule { }

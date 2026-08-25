
import * as mongoose from 'mongoose';
import { ConfigService } from '@nestjs/config';


export const databaseProviders = [
  {
  provide: 'DATABASE_CONNECTION',

  inject: [ConfigService],

  useFactory: async (configService: ConfigService) => {
    const uri = await configService.get<string>('DB_URI');
    console.log("connected",uri)
    return mongoose.connect(uri!);
  },
}
];

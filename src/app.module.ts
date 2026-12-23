import { Module } from '@nestjs/common';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { RoomsModule } from './rooms/rooms.module';
import { TypeOrmModule } from '@nestjs/typeorm'

@Module({
  imports: [RoomsModule, TypeOrmModule.forRoot({
    type: 'better-sqlite3',
    database: 'room_booking.sqlite',
    entities: [],
    synchronize: true
  })],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule {}

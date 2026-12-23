import { Module } from '@nestjs/common';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { RoomsModule } from './rooms/rooms.module';
import { TypeOrmModule } from '@nestjs/typeorm'
import { Room } from './rooms/entities/room.entity';

@Module({
  imports: [RoomsModule, TypeOrmModule.forRoot({
    type: 'better-sqlite3',
    database: 'room_booking.sqlite',
    entities: [Room],
    synchronize: true
  })],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule {}

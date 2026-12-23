import { Module } from '@nestjs/common';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { RoomsModule } from './rooms/rooms.module';
import { TypeOrmModule } from '@nestjs/typeorm'
import { Room } from './rooms/entities/room.entity';
import { UsersModule } from './users/users.module';
import { User } from './users/entities/user.entity';
import { BookingModule } from './booking/booking.module';
import { Booking } from './booking/entities/booking.entity';

@Module({
  imports: [RoomsModule, TypeOrmModule.forRoot({
    type: 'better-sqlite3',
    database: 'room_booking.sqlite',
    entities: [Room, User, Booking],
    synchronize: true
  }), UsersModule, BookingModule],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule {}

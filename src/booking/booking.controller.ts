import { Controller, Post, Body } from '@nestjs/common';
import { BookingService } from './booking.service';
import { CreateBookingDTO } from './dto/create-booking.dto';

@Controller('booking')
export class BookingController {
    constructor(
        private bookingService: BookingService
    ){}

    @Post('')
    async createBooking(@Body() body: CreateBookingDTO){
        return this.bookingService.createBooking(body.roomId, body.userId, body.startAt, body.endAt, body.attendeeCount)
    }
}

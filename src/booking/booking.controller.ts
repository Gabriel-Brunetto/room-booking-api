import { Controller, Post, Body, Get, Param, Delete, Patch } from '@nestjs/common';
import { BookingService } from './booking.service';
import { CreateBookingDTO } from './dto/create-booking.dto';
import { UpdateBookingDTO } from './dto/update-booking-dto';

@Controller('booking')
export class BookingController {
    constructor(
        private bookingService: BookingService
    ){}

    @Post('')
    async createBooking(@Body() body: CreateBookingDTO){
        return this.bookingService.createBooking(body.roomId, body.userId, body.startAt, body.endAt, body.attendeeCount)
    }

    @Get('/:id')
    async findBookingById(@Param('id') id:string){
        return this.bookingService.listBookingById(id)
    }

    @Get()
    async getBookings(){
        return this.bookingService.getBookings()
    }

    @Delete('/:id')
    async delete(@Param('id') id:string){
        return this.bookingService.delete(id)
    }

    @Patch('/:id')
    async update(@Param('id') id:string, @Body() body: UpdateBookingDTO){
        this.bookingService.update(id, body)
        return `Reserva ${id} alterado com sucesso`
    }
}

import { Injectable, NotFoundException, BadRequestException, ConflictException  } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { UsersService } from '../users/users.service';
import { RoomsService } from '../rooms/rooms.service';
import { Booking } from './entities/booking.entity';
import { MoreThan, LessThan } from 'typeorm';

@Injectable()
export class BookingService {
    constructor(
        @InjectRepository(Booking)
        private repo: Repository<Booking>,
        private userService: UsersService,
        private roomService: RoomsService
    ){}

    async createBooking(
        roomId: string, 
        userId: string, 
        startAt:string, 
        endAt: string, 
        attendeeCount: number
    ){
        const room = await this.roomService.findById(roomId)
        const user = await this.userService.findById(userId)

        const conflito = await this.repo.findOne({where:{
            roomId,
            startAt: LessThan(endAt),
            endAt: MoreThan(startAt)
        }})

        if(!room){
            throw new NotFoundException('Sala Nao Encontrada')
        }

        if(!user){
            throw new NotFoundException('Usuario Nao encontrado')
        }

        if(startAt >= endAt){
            throw new BadRequestException('Horario Invalido')
        }

        if(attendeeCount > room.capacity){
            throw new BadRequestException('Capacidade excedida')
        }

        if(attendeeCount <= 0){
            throw new BadRequestException('Quantidade de usuarios invalidos')
        }

        if(conflito){
            throw new ConflictException("Horario ja reservado")
        }

        const booking = this.repo.create({roomId, userId, startAt, endAt, attendeeCount})
        return this.repo.save(booking)
    }

    async listBookingById( id:string ){
        const booking = await this.repo.findOne({where:{id}})
        if(!booking){
            throw new NotFoundException('Reserva nao encontrada')
        }

        return booking;
    }

    async getBookings(){
        const booking = await this.repo.find()
        if(!booking.length){
            throw new NotFoundException('Nenhuma reserva encontrada nesse estabelecimento')
        }

        return booking;
    }

    async delete( id:string ){
        const booking = await this.repo.findOne({where:{id}})
        if(!booking){
            throw new NotFoundException('Reserva nao encontrada')
        }

        this.repo.delete(booking);
        return `Reserva ${id} deletada com sucesso`
    }

    async update( id:string, attrs: Partial<Booking>){
        const booking = await this.listBookingById(id)
        Object.assign(booking, attrs)
        return this.repo.save(booking)
    }
}

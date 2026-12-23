import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm'
import { Room } from './entities/room.entity';

@Injectable()
export class RoomsService {
    constructor(
        @InjectRepository(Room)
        private repo: Repository<Room>
    ){}

    async create( name:string, capacity: number){
        const room = await this.repo.create({name, capacity})
        return this.repo.save(room)
    }

    async findById( id:string ){
        const room = await this.repo.findOne({where:{id}})
        if(!room){
            throw new NotFoundException("Sala nao encontrada")
        }

        return room;
    }   

    async findByCapacity( capacity: number){
        return this.repo.find({where:{capacity}})
    }

    async update( id:string, attrs: Partial<Room>){
        const room = await this.repo.findOne({where:{id}})
        if(!room){
            throw new NotFoundException("Sala nao encontrada")
        }

        Object.assign(room, attrs)
        this.repo.save(room)
    }

    async delete( id:string ){
        const room = await this.repo.delete(id)
        if(!room){
            throw new NotFoundException("Sala nao encontrada")
        }
        
        return `Sala com id: ${id} deletado com sucesso`
    }
}

import { Injectable, NotFoundException } from '@nestjs/common';
import { Not, Repository } from 'typeorm'
import { InjectRepository } from '@nestjs/typeorm';
import { User } from './entities/user.entity';

@Injectable()
export class UsersService {
    constructor(
        @InjectRepository(User)
        private repo: Repository<User>
    ){}

    async create( name: string, email: string){
        const user = await this.repo.create({name, email})
        this.repo.save(user)
        return `Usuario com nome de ${name} criado com sucesso`
    }

    async findById( id:string){
        const user = await this.repo.findOne({where:{id}})
        if(!user){
            throw new NotFoundException("usuario Nao Encontrado")
        }
        return user;
    }

    async findByEmail( email:string ){
        const user = await this.repo.findOne({where:{email}})
        if(!user){
            throw new NotFoundException("usuario Nao Encontrado")
        }

        return user;
    }

    async update( id:string, attrs: Partial<User>){
        const user = await this.findById(id)
        if(!user){
            throw new NotFoundException("usuario Nao Encontrado")
        }

        Object.assign(user, attrs)
        this.repo.save(user)
        
        return `Usuario ${id} alterado com sucesso`
    }

    async delete( id:string){
        return this.repo.delete(id)
    }
}

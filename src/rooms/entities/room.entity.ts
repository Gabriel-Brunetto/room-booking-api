import { AfterInsert, AfterUpdate, AfterRemove, Entity, Column, PrimaryGeneratedColumn } from 'typeorm'

@Entity()
export class Room{

    @PrimaryGeneratedColumn()
    id: string

    @Column()
    name: string

    @Column()
    capacity: number

    @AfterInsert()
    logInsert(){
        console.log('Sala ', this.id,' criada com sucesso')
    }

    @AfterUpdate()
    logUpdate(){
        console.log('Sala ', this.id,' atualizada com sucesso')
    }

    @AfterRemove()
    logRemove(){
        console.log('Sala ', this.id,' deletada com sucesso')
    }
}
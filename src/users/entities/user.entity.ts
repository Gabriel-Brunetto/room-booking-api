import { Entity, Column, PrimaryGeneratedColumn } from 'typeorm'

@Entity()
export class User{

    @PrimaryGeneratedColumn()
    id: string

    @Column({unique: true})
    name: string

    @Column()
    email: string

}
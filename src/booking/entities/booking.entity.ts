import { Entity, Column, PrimaryGeneratedColumn } from "typeorm";

@Entity()
export class Booking{

    @PrimaryGeneratedColumn()
    id: string

    @Column()
    roomId: string

    @Column()
    userId: string

    @Column()
    startAt: string

    @Column()
    endAt: string

    @Column()
    attendeeCount: number
}
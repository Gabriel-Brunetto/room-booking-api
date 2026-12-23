import { IsString, IsNumber } from 'class-validator'

export class CreateRoomDTO{

    @IsString()
    name: string

    @IsNumber()
    capacity: number

}
import { IsString, IsNumber } from "class-validator"

export class CreateBookingDTO{

    @IsString()
    roomId: string

    @IsString()
    userId: string

    @IsString()
    startAt: string

    @IsString()
    endAt: string

    @IsNumber()
    attendeeCount: number
}
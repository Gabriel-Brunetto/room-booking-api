import { IsString, IsNumber, IsOptional} from "class-validator"

export class UpdateBookingDTO{

    @IsOptional()
    @IsString()
    roomId: string

    @IsOptional()
    @IsString()
    userId: string

    @IsOptional()
    @IsString()
    startAt: string

    @IsOptional()
    @IsString()
    endAt: string

    @IsOptional()
    @IsNumber()
    attendeeCount: number
}
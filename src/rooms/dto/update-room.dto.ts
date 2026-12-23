import { IsString, IsNumber, IsOptional} from 'class-validator'

export class UpdateRoomDTO{

    @IsOptional()
    @IsString()
    name: string

    @IsOptional()
    @IsNumber()
    capacity: number

}
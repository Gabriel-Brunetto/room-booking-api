import { 
    Controller, 
    Post, 
    Body, 
    Get, 
    Param, 
    Query, 
    Patch,
    Delete
} from '@nestjs/common';
import { RoomsService } from './rooms.service';
import { CreateRoomDTO } from './dtos/create-room.dto';
import { UpdateRoomDTO } from './dtos/update-room.dto';

@Controller('rooms')
export class RoomsController {
    constructor(
        private roomService: RoomsService
    ){}

    @Post()
    async create(@Body() body: CreateRoomDTO){
        return this.roomService.create(body.name, body.capacity)
    }

    @Get('/:id')
    async findById(@Param('id') id:string){
        return this.roomService.findById(id)
    }

    @Get()
    async findByCapacity(@Query('capacity') capacity:number ){
        return this.roomService.findByCapacity(capacity)
    }

    @Patch('/:id')
    async update(@Param('id') id:string, @Body() body: UpdateRoomDTO){
        return this.roomService.update(id, body)
    }

    @Delete('/:id')
    async delete(@Param('id') id:string){
        return this.roomService.delete(id)
    }

}

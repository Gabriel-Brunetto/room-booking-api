import { Controller, Post, Body, Get, Param, Query, Delete, Patch } from '@nestjs/common';
import { UsersService } from './users.service';
import { CreateUserDTO } from './dto/create-user.dto';
import { UpdateUserDTO } from './dto/update-user.dto';

@Controller('users')
export class UsersController {

    constructor(
        private userService: UsersService
    ){}

    @Post()
    async create(@Body() body: CreateUserDTO){
        return this.userService.create(body.name, body.email)
    }   

    @Get('/:id')
    async findById(@Param('id') id:string){
        return this.userService.findById(id)
    }

    @Get()
    async findByEmail(@Query('email') email:string){
        return this.userService.findByEmail(email)
    }

    @Delete('/:id')
    async delete(@Param('id') id:string ){
        return this.userService.delete(id)
    }

    @Patch('/:id')
    async update(@Param('id') id:string, @Body() body: UpdateUserDTO){
        return this.userService.update(id, body)
    }
}

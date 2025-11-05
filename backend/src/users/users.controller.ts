import { Controller, Get ,Post, Body} from '@nestjs/common';
import { UsersService } from './users.service';

export interface CreateUserDto {
    name: string;
    email: string;
    password: string;
}

@Controller('users')
export class UsersController {

    constructor(private readonly usersService: UsersService) {}

    @Get()
    getUsers(): string {
        return this.usersService.getUsers();
    }

    @Post()
    createUser(@Body() createUserDto: CreateUserDto): string {
        return this.usersService.createUser(createUserDto);
    }

}

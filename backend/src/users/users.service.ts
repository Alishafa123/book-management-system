import { Injectable } from '@nestjs/common';
import { CreateUserDto } from './users.controller';

@Injectable()
export class UsersService {
    getUsers(): string {
        return 'Users fetched successfully!';
    }

    createUser(createUserDto: CreateUserDto): string {
        return `User created successfully! ${createUserDto.name} ${createUserDto.email} ${createUserDto.password}`;
    }
}

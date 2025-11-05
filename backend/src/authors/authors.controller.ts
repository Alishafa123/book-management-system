import { Controller, Get, Post, Body, Query } from '@nestjs/common';
import { AuthorsService } from './authors.service';
import { Author } from './author.model';

export interface CreateAuthorDto {
    name: string;
    country: string;
}

@Controller('authors')
export class AuthorsController {
    constructor(private readonly authorsService: AuthorsService) {}

    @Get()
    async getAuthors(@Query('id') id?: string): Promise<Author[] | Author> {
        return id ? this.authorsService.getAuthorById(id) : this.authorsService.getAuthors();
    }

    @Post()
    createAuthor(@Body() createAuthorDto: CreateAuthorDto): Promise<Author> {
        return this.authorsService.createAuthor(createAuthorDto);
    }

}

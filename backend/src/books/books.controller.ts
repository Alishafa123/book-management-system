import { Controller, Get, Post, Body, Query  } from '@nestjs/common';
import { BooksService } from './books.service';
import { Book } from './book.model';

export interface CreateBookDto {
    title: string;
    year: number;
    authorId: number;
}

@Controller('books')
export class BooksController {
    constructor(private readonly booksService: BooksService) {}

    @Get()
    async getBooks(@Query('id') id?: string): Promise<Book[] | Book> {
        return id ? this.booksService.getBookById(id) : this.booksService.getBooks();
    }

    @Post()
    createBook(@Body() createBookDto: CreateBookDto): Promise<Book> {
        return this.booksService.createBook(createBookDto);
    }
}
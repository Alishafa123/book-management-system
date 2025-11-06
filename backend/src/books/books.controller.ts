import { Controller, Get, Post, Body, Query, Delete, Param ,Put } from '@nestjs/common';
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

    @Delete(':id')
    deleteBook(@Param('id') id: string): Promise<void> {
        return this.booksService.deleteBook(id);
    }

    @Put(':id')
    updateBook(@Param('id') id: string, @Body() updateBookDto: CreateBookDto): Promise<Book> {
        return this.booksService.updateBook(id, updateBookDto);
    }
}
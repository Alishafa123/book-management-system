import { Injectable, NotFoundException } from '@nestjs/common';
import { Book } from './book.model';
import { CreateBookDto } from './books.controller';

@Injectable()
export class BooksService {
    async getBooks(): Promise<Book[]> {
        return await Book.findAll<Book>();
    }

    async getBookById(id: string): Promise<Book> {
        const book = await Book.findByPk<Book>(id, { include: { all: true } });
        if (!book) {
            throw new NotFoundException('Book not found');
        }
        return book;
    }

    async createBook(createBookDto: CreateBookDto): Promise<Book> {
        return await Book.create<Book>({
            title: createBookDto.title,
            year: createBookDto.year,
            authorId: createBookDto.authorId,
        } as Book);
    }

    async deleteBook(id: string): Promise<void> {
        await Book.destroy<Book>({ where: { id } });
    }

    async updateBook(id: string, updateBookDto: CreateBookDto): Promise<Book> {
        const book = await Book.findByPk<Book>(id);
        if (!book) {
            throw new NotFoundException('Book not found');
        }
        return await book.update({
            title: updateBookDto.title,
            year: updateBookDto.year,   
            authorId: updateBookDto.authorId,
        }, { where: { id } });
    }
}

import { Injectable, NotFoundException } from '@nestjs/common';
import { CreateAuthorDto } from './authors.controller';
import { Author } from './author.model';

@Injectable()
export class AuthorsService {



    async getAuthors(): Promise<Author[]> {
        return await Author.findAll();
    }

    async createAuthor(createAuthorDto: CreateAuthorDto): Promise<Author> {
        return await Author.create<Author>({
            name: createAuthorDto.name,
            country: createAuthorDto.country,
        } as Author);
    }

    async getAuthorById(id: string): Promise<Author> {
        const author = await Author.findByPk(id, { include: { all: true } });
        if (!author) {
          throw new NotFoundException('Author not found');
        }
        return author;
      }
}

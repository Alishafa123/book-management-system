import { Module } from '@nestjs/common';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { SequelizeModule } from '@nestjs/sequelize';
import { Book } from './books/book.model';
import { Author } from './authors/author.model';
import { UsersModule } from './users/users.module';
import { BooksController } from './books/books.controller';
import { BooksService } from './books/books.service';
import { AuthorsService } from './authors/authors.service';
import { AuthorsController } from './authors/authors.controller';

@Module({
  imports: [
    SequelizeModule.forRoot({
      dialect: 'postgres',
      host: 'localhost',
      port: 5432,
      username: 'postgres',
      password: '1122',   
      database: 'BOOK_MANAGMENTS',
      autoLoadModels: true,
      synchronize: true,
      models: [Book, Author],
    }),
  ],
  controllers: [AppController, BooksController, AuthorsController],
  providers: [AppService, BooksService, AuthorsService],
})
export class AppModule {}

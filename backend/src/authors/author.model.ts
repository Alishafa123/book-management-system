import { Table, Column, Model, DataType, HasMany } from 'sequelize-typescript';
import { Book } from '../books/book.model';

@Table
export class Author extends Model<Author> {
  @Column({
    type: DataType.STRING,
    allowNull: false,
  })
  name: string;

  @Column({
    type: DataType.STRING,
  })
  country: string;

  @HasMany(() => Book)
  books: Book[];
}

import { ApiProperty } from '@nestjs/swagger';

export class CreateProductDto {
  @ApiProperty({ example: 'Clavier' })
  name!: string;

  @ApiProperty({ example: 80 })
  price!: number;
}
import { ApiProperty } from '@nestjs/swagger';

export class UserResponseDto {
  @ApiProperty({ example: '555e0000-e22b-4c1a-9b2f-2222222222' })
  id: string;

  @ApiProperty({ example: 'Kristina' })
  name: string;

  @ApiProperty({ example: 'user@gmail.com' })
  email: string;

  @ApiProperty({ example: '2026-12-07T10:00:00.000Z' })
  createdAt: Date;
}

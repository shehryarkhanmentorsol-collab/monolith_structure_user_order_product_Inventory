import { Controller, Get, UseGuards } from '@nestjs/common';
import { UserService } from './user.service';
import { JwtAuthGuard } from '../auth/guards/jwt-auth.guard';
import { CurrentUser } from '../common/decorators/current-user.decorators';
import { UserProfileResponseDto } from './dto/response/update-profile-response.dto';
import { UserListResponseDto } from './dto/response/user-list-response.dto';

@UseGuards(JwtAuthGuard)
@Controller('users')
export class UserController {
  constructor(private readonly userService: UserService) {}

  @Get()
  async findAll(): Promise<UserListResponseDto[]> {
    const users = await this.userService.findAll();
    return users.map(UserListResponseDto.fromModel);
  }

  @Get('profile')
  async getProfile(
    @CurrentUser() currentUser: { id: string },
  ): Promise<UserProfileResponseDto> {
    const user = await this.userService.findById(currentUser.id);
    return UserProfileResponseDto.fromModel(user);
  }
}
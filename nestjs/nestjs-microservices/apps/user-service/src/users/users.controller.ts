import { Controller } from '@nestjs/common';
import { MessagePattern } from '@nestjs/microservices';

@Controller('users')
export class UsersController {
    @MessagePattern(`get_user_by_id`)
    getUserById(id: number) {
        return {id, name: `Jhon Doe`}
    }
}

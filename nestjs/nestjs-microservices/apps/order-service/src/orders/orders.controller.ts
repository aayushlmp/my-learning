import { Controller } from '@nestjs/common';
import { MessagePattern } from '@nestjs/microservices';

@Controller('orders')
export class OrdersController {
    @MessagePattern(`create_order`)
    createOrder(order: any) {
        console.log(`Order Created`)
        return {message: `Order created`, order}
    }
}

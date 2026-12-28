import { Controller } from '@nestjs/common';
import { MessagePattern } from '@nestjs/microservices';

@Controller('products')
export class ProductsController {
    @MessagePattern(`get_product_by_id`)
    getProductById(id: number) {
        return {id, name: 'Laptop', price: 40000}
    }
}

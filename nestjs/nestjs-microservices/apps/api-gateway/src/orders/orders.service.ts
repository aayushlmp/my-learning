import { Inject, Injectable } from '@nestjs/common';
import { CreateOrderDto } from './dto/create-order.dto';
import { UpdateOrderDto } from './dto/update-order.dto';
import { MICROSERVICES_CLIENTS } from 'src/constants/microservices.constant';
import { ClientProxy } from '@nestjs/microservices';

@Injectable()
export class OrdersService {
  constructor(@Inject(MICROSERVICES_CLIENTS.ORDER_SERVICE) 
  private orderClient: ClientProxy) {}
  create(createOrderDto: CreateOrderDto) {
    return this.orderClient.send(`create_order`, createOrderDto)
  }

  findAll() {
    return `This action returns all orders`;
  }

  findOne(id: number) {
    return `This action returns a #${id} order`;
  }

  update(id: number, updateOrderDto: UpdateOrderDto) {
    return `This action updates a #${id} order`;
  }

  remove(id: number) {
    return `This action removes a #${id} order`;
  }
}

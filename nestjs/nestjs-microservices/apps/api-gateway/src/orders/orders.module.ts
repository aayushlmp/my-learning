import { Module } from '@nestjs/common';
import { OrdersService } from './orders.service';
import { OrdersController } from './orders.controller';
import { ClientsModule, Transport } from '@nestjs/microservices';
import { MICROSERVICES_CLIENTS } from 'src/constants/microservices.constant';

@Module({
  imports:[
    ClientsModule.register([{
        name: MICROSERVICES_CLIENTS.ORDER_SERVICE,
        transport: Transport.TCP,
        options: {
          port: 3001
        }
      }])
  ],
  controllers: [OrdersController],
  providers: [OrdersService],
})
export class OrdersModule {}

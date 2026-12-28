import { Module } from '@nestjs/common';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { ClientsModule, Transport } from '@nestjs/microservices';
import { MICROSERVICES_CLIENTS } from './constants/microservices.constant';
import { OrdersModule } from './orders/orders.module';

@Module({
  imports: [
    ClientsModule.register([
      {
        name: MICROSERVICES_CLIENTS.PRODUCT_SERVICE,
        transport: Transport.TCP,
        options: {
          port: 3002
        }
      },
      {
        name: MICROSERVICES_CLIENTS.USER_SERVICE,
        transport: Transport.TCP,
        options: {
          port: 3003
        }
      },
      // {
      //   name: MICROSERVICES_CLIENTS.ORDER_SERVICE,
      //   transport: Transport.TCP,
      //   options: {
      //     port: 3001
      //   }
      // },
    ]),
    OrdersModule
  ],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule {}

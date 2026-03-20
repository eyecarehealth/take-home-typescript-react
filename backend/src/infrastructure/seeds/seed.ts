import { AppDataSource } from "../database/data-source";
import { User } from "@/modules/users/user.entity";
import { Product } from "@/modules/product/product.entity";
import { DeliveryPerson } from "@/modules/deliveryPerson/deliveryPerson.entity";
import { Order } from "@/modules/order/order.entity";
import { OrderItem } from "@/modules/orderItem/orderItem.entity";
import bcrypt from "bcrypt";
import * as path from 'path';
import { readFileSync } from 'fs';
import { Repository } from "typeorm";

const dataPath = path.join(__dirname, './data.json');
const rawData = readFileSync(dataPath, 'utf-8');
const seedData = JSON.parse(rawData);

async function seed() {
  await AppDataSource.initialize();

  console.log("[log]: seed process started");

  await AppDataSource.transaction(async (manager) => {
    await resolveSeedUserAsync(manager.getRepository(User));
    const products = await resolveSeedProductsAsync(
      manager.getRepository(Product),
    );
    const deliveryPersons = await resolveSeedDeliveryPersonsAsync(
      manager.getRepository(DeliveryPerson),
    );
    await resolveSeedOrderAndOrderItem(
      manager.getRepository(Order),
      manager.getRepository(OrderItem),
      products,
      deliveryPersons,
    );
  });

  console.log("[log]: seed process finished");

  await AppDataSource.destroy();
  process.exit(0);
}

async function resolveSeedUserAsync(repo: Repository<User>) {
  console.log("[log]: resolve user started");

  for (const user of seedData.users) {
    const existingUser = await repo.findOne({ where: { email: user.email } });
    if (existingUser) continue;

    const hashedPassword = await bcrypt.hash(user.password, 10);
    const entity = repo.create({
      email: user.email,
      password: hashedPassword,
      role: user.role,
    } as Partial<User>);

    await repo.save(entity);
  }

  console.log("[log]: resolve user finished");
}

async function resolveSeedProductsAsync(repo: Repository<Product>) {
  console.log("[log]: resolve product started");

  const savedProducts: Product[] = [];

  for (const productData of seedData.products) {
    const existingProduct = await repo.findOne({ where: { name: productData.name } });
    if (existingProduct) {
      savedProducts.push(existingProduct);
      continue;
    }

    const product = repo.create(productData as Product);
    const saved = await repo.save(product);
    savedProducts.push(saved);
  }

  console.log("[log]: resolve product finished");
  return savedProducts;
}

async function resolveSeedDeliveryPersonsAsync(
  repo: Repository<DeliveryPerson>,
) {
  console.log("[log]: resolve DeliveryPersons started");

  const savedDeliveryPersons: DeliveryPerson[] = [];

  for (const dpData of seedData.deliveryPersons) {
    const existingDP = await repo.findOne({ where: { name: dpData.name } });
    if (existingDP) {
      savedDeliveryPersons.push(existingDP);
      continue;
    }

    const dp = repo.create(dpData as DeliveryPerson);
    const saved = await repo.save(dp);
    savedDeliveryPersons.push(saved);
  }

  console.log("[log]: resolve DeliveryPersons finished");
  return savedDeliveryPersons;
}

async function resolveSeedOrderAndOrderItem(
  orderRepo: Repository<Order>,
  orderItemRepo: Repository<OrderItem>,
  products: Product[],
  deliveryPersons: DeliveryPerson[],
) {
  console.log("[log]: resolve OrderAndOrderItem started");

  for (const orderData of seedData.orders) {
    const existingOrder = await orderRepo.findOne({
      where: { customerPhone: orderData.customerPhone, deliveryAddress: orderData.deliveryAddress },
    });
    if (existingOrder) continue;

    const total = orderData.items.reduce((total: number, item: { productIndex: number; quantity: number; }) => {
      const product = products[item.productIndex];
      return total + product.price * item.quantity;
    }, 0);

    const order = orderRepo.create({
      customerName: orderData.customerName,
      customerPhone: orderData.customerPhone,
      deliveryAddress: orderData.deliveryAddress,
      latitude: orderData.latitude,
      longitude: orderData.longitude,
      status: orderData.status,
      totalAmount: total,
      deliveryPerson:
        orderData.deliveryPersonIndex !== undefined
          ? deliveryPersons[orderData.deliveryPersonIndex]
          : null,
    } as Partial<Order>);

    const savedOrder = await orderRepo.save(order);

    const orderItems: OrderItem[] = [];

    for (const item of orderData.items) {
      const product = products[item.productIndex];
      const orderItem = orderItemRepo.create({
        order: savedOrder,
        product,
        quantity: item.quantity,
        unitPrice: product.price,
      });
      orderItems.push(orderItem);
    }

    await orderItemRepo.save(orderItems);
  }

  console.log("[log]: resolve OrderAndOrderItem finished");
}

seed();
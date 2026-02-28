import type { Paginated } from "../types/drf";
import type { Order } from "../types/order";
import { http } from "./http";

export async function listOrderApi(): Promise<Paginated<Order> | Order[]> {
  const { data } = await http.get<Paginated<Order> | Order[]>("/api/orders/");
  return data;
}
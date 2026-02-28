import type { Paginated } from "../types/drf";
import type { OrderEvent } from "../types/orderEvent";
import { http } from "./http";

export type orderEventCreatePayload = {
  order_id: number;
  event_type?: string;
  source?: string;
  note?: string;
  created_at?: string;
};

export async function listOrderEventApi(): Promise<Paginated<OrderEvent> | OrderEvent[]> {
  const { data } = await http.get<Paginated<OrderEvent> | OrderEvent[]>("/api/order-event/");
  return data;
}

export async function createOrderEventApi(payload: orderEventCreatePayload): Promise<OrderEvent> {
  const { data } = await http.post<OrderEvent>("/api/order-event/", payload);
  return data;
}

export async function deleteOrderEventApi(id: string): Promise<void> {
  await http.delete(`/api/order-event/${id}/`);
}
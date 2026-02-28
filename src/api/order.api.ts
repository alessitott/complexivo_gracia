import { http } from "./http";
    
export type Paginated<T> = {
  count: number;
  next: string | null;
  previous: string | null;
  results: T[];
};

export type Order = {
  id: number;
  test_id: number;
  testid_nombre?: string;
  patient_name: string;
  status: string;
  result_summary: string;
  created_at?: string;
};


export async function listOrderAdminApi() {
  const { data } = await http.get<Paginated<Order>>("/api/orders/");
  return data;
}

export async function createOrderApi(payload: Omit<Order, "id">) {
  const { data } = await http.post<Order>("/api/orders/", payload);
  return data;
}

export async function updateOrderApi(id: number, payload: Partial<Order>) {
  const { data } = await http.put<Order>(`/api/orders/${id}/`, payload);
  return data;
}

export async function deleteOrderApi(id: number) {
  await http.delete(`/api/orders/${id}/`);
}
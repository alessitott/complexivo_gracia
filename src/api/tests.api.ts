import { http } from "./http";
    
export type Paginated<T> = {
  count: number;
  next: string | null;
  previous: string | null;
  results: T[];
};

export type Test = {
     id: number;
     test_name: string,
     sample_type: string, 
     price:number, 
     is_available: Boolean 
    };

export async function listTestApi() {
  const { data } = await http.get<Paginated<Test>>("/api/tests/");
  return data; // { count, next, previous, results }
}

export async function createTestApi( payload: Omit<Test, "id">) {
  const { data } = await http.post<Test>("/api/tests/", payload);
  return data;
}

export async function updateTestApi(id: number, payload: Omit<Test, "id">) {
    const { data } = await http.put<Test>(`/api/tests/${id}/`, payload);
    return data;
  }
export async function deleteTestApi(id: number) {
  await http.delete(`/api/tests/${id}/`);
}
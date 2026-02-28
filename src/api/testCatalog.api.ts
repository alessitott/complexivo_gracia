import { http } from "./http";

import type { Paginated } from "../types/drf";
import type { TestCatalog } from "../types/testCatalog";

export async function listTestCatalogApi(): Promise<Paginated<TestCatalog> | TestCatalog[]> {
  const { data } = await http.get<Paginated<TestCatalog> | TestCatalog[]>("/api/test-catalog/");
  return data;
}

export async function createTestCatalogApi(payload: Pick<TestCatalog, "test_name"> & Partial<TestCatalog>): Promise<TestCatalog> {
  const { data } = await http.post<TestCatalog>("/api/test-catalog/", payload);
  return data;
}

export async function deleteTestCatalogApi(id: string): Promise<void> {
  await http.delete(`/api/test-catalog/${id}/`);
}
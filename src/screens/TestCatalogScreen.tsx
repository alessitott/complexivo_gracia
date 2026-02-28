import React from "react";
import { useEffect, useState } from "react";
import { FlatList, Pressable, StyleSheet, Switch, Text, TextInput, View } from "react-native";

import { createTestCatalogApi, deleteTestCatalogApi, listTestCatalogApi } from "../api/testCatalog.api";
import { toArray } from "../types/drf";
import type { TestCatalog } from "../types/testCatalog";

function normalizeText(input: string): string {
  return input.trim();
}

export default function TestCatalogScreen() {
  const [items, setItems] = useState<TestCatalog[]>([]);
  const [testName, setTestName] = useState("");
  const [category, setCategory] = useState("");
  const [normalRange, setNormalRange] = useState("");
  const [isActive, setIsActive] = useState(false);
  const [errorMessage, setErrorMessage] = useState("");

  const load = async (): Promise<void> => {
    try {
      setErrorMessage("");
      const data = await listTestCatalogApi();
      setItems(toArray(data));
    } catch {
      setErrorMessage("No se pudo cargar el catalogo de pruebas. ¿Login? ¿Token?");
    }
  };

  useEffect(() => {
    load();
  }, []);

  const createItem = async (): Promise<void> => {
    try {
      setErrorMessage("");

      const cleanName = normalizeText(testName);
      if (!cleanName) return setErrorMessage("Nombre de la prueba es requerido");

      const created = await createTestCatalogApi({
        test_name: cleanName,
        category: category ? normalizeText(category) : undefined,
        normal_range: normalRange ? normalizeText(normalRange) : undefined,
        is_active: isActive,
      });

      setItems((prev) => [created, ...prev]);
      setTestName("");
      setCategory("");
      setNormalRange("");
      setIsActive(true);
    } catch {
      setErrorMessage("No se pudo crear la prueba.");
    }
  };

  const removeItem = async (id: string): Promise<void> => {
    try {
      setErrorMessage("");
      await deleteTestCatalogApi(id);
      setItems((prev) => prev.filter((it) => it.id !== id));
    } catch {
      setErrorMessage("No se pudo eliminar la prueba.");
    }
  };

  return (
    <View style={styles.container}>
      <FlatList
        data={items}
        keyExtractor={(item) => item.id}
        ListHeaderComponent={
          <>
            <Text style={styles.title}>Catalogo de Pruebas</Text>
            {!!errorMessage && <Text style={styles.error}>{errorMessage}</Text>}

            <Text style={styles.label}>Nombre de la prueba</Text>
            <TextInput
              value={testName}
              onChangeText={setTestName}
              placeholder="Nombre de la prueba"
              placeholderTextColor="#8b949e"
              style={styles.input}
            />

            <Text style={styles.label}>Categoria (opcional)</Text>
            <TextInput
              value={category}
              onChangeText={setCategory}
              placeholder="Ej:...."
              placeholderTextColor="#8b949e"
              style={styles.input}
            />

            <Text style={styles.label}>Rango Normal </Text>
            <TextInput
              value={normalRange}
              onChangeText={setNormalRange}
              placeholder="PG-13"
              placeholderTextColor="#8b949e"
              style={styles.input}
            />

            <Text style={styles.label}>Activo</Text>
            <Switch
              value={isActive}
              onValueChange={setIsActive}
              style={styles.switch}
            />

            <Pressable onPress={createItem} style={styles.btn}>
              <Text style={styles.btnText}>Crear</Text>
            </Pressable>

            <Pressable onPress={load} style={[styles.btn, { marginBottom: 12 }]}>
              <Text style={styles.btnText}>Refrescar</Text>
            </Pressable>
          </>
        }
        renderItem={({ item }) => (
          <View style={styles.row}>
            <View style={{ flex: 1, marginRight: 10 }}>
              <Text style={styles.rowText} numberOfLines={1}>{item.test_name}</Text>
              {!!item.category && <Text style={styles.rowSub} numberOfLines={1}>{item.category}</Text>}
              {!!item.normal_range && <Text style={styles.rowSub} numberOfLines={1}>{item.normal_range}</Text>}
              {item.is_active !== undefined && <Text style={styles.rowSub} numberOfLines={1}>{item.is_active ? "Activo" : "Inactivo"}</Text>}
            </View>

            <Pressable onPress={() => removeItem(item.id)}>
              <Text style={styles.del}>Eliminar</Text>
            </Pressable>
          </View>
        )}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: "#0d1117", padding: 16 },
  title: { color: "#58a6ff", fontSize: 22, fontWeight: "800", marginBottom: 10 },
  error: { color: "#ff7b72", marginBottom: 10 },
  label: { color: "#8b949e", marginBottom: 6, marginTop: 6 },
  switch: { color: "#8b949e", marginBottom: 20, marginTop: 6 },
  input: {
    backgroundColor: "#161b22",
    color: "#c9d1d9",
    padding: 12,
    borderRadius: 8,
    marginBottom: 10,
    borderWidth: 1,
    borderColor: "#30363d",
  },
  btn: { backgroundColor: "#21262d", borderColor: "#58a6ff", borderWidth: 1, padding: 12, borderRadius: 8 },
  btnText: { color: "#58a6ff", textAlign: "center", fontWeight: "700" },
  row: {
    backgroundColor: "#161b22",
    padding: 12,
    borderRadius: 8,
    marginBottom: 10,
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    borderWidth: 1,
    borderColor: "#30363d",
  },
  rowText: { color: "#c9d1d9", fontWeight: "800" },
  rowSub: { color: "#8b949e", marginTop: 2 },
  del: { color: "#ff7b72", fontWeight: "700" },
});
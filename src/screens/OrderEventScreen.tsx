import { Picker } from "@react-native-picker/picker";
import { useEffect, useMemo, useState } from "react";
import { FlatList, Pressable, StyleSheet, Text, TextInput, View } from "react-native";

import { listOrderApi } from "../api/order.api";
import { createOrderEventApi, deleteOrderEventApi, listOrderEventApi } from "../api/orderEvent.api";

import { toArray } from "../types/drf";
import type { Order } from "../types/order";
import type { OrderEvent } from "../types/orderEvent";

export default function OrderEventScreen() {
  const [orderEvent, setOrderEvent] = useState<OrderEvent[]>([]);
  const [order, setOrder] = useState<Order[]>([]);
  const [selectedOrderId, setSelectedOrderId] = useState<number | null>(null);
  const [eventType, setEventType] = useState<string>("");
  const [source, setSource] = useState<string>("");
  const [note, setNote] = useState("");
  const [errorMessage, setErrorMessage] = useState("");

  const orderById = useMemo(() => {
    const map = new Map<number, Order>();
    order.forEach((v) => map.set(v.id, v));
    return map;
  }, [order]);

  const loadAll = async (): Promise<void> => {
    try {
      setErrorMessage("");

      const [orderEventData, orderData] = await Promise.all([
        listOrderEventApi(),
        listOrderApi(),
      ]);

      const orderEventList = toArray(orderEventData);
      const orderList = toArray(orderData);

      setOrderEvent(orderEventList);
      setOrder(orderList);

      if (selectedOrderId === null && orderList.length) setSelectedOrderId(orderList[0].id);
    } catch {
      setErrorMessage("No se pudo cargar info. ¿Token? ¿baseURL? ¿backend encendido?");
    }
  };

  useEffect(() => {
    loadAll();
  }, []);

  const createService = async (): Promise<void> => {
    try {
      setErrorMessage("");

      if (selectedOrderId === null) return setErrorMessage("Seleccione una orden");

      const trimmedNotes = note.trim() ? note.trim() : undefined;

      const created = await createOrderEventApi({
        order_id: selectedOrderId,
        event_type: eventType,
        source: source,
        note: trimmedNotes,
      });
      

      setOrderEvent((prev) => [created, ...prev]);
      setNote("");
      setEventType("");
      setSource("");
    } catch {
      setErrorMessage("No se pudo crear el evento de orden");
    }
  };

  const removeService = async (id: string): Promise<void> => {
    try {
      setErrorMessage("");
      await deleteOrderEventApi(id);
      setOrderEvent((prev) => prev.filter((s) => s.id !== id));
    } catch {
      setErrorMessage("No se pudo eliminar el evento de orden");
    }
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Estados de las ordenes</Text>
      {!!errorMessage && <Text style={styles.error}>{errorMessage}</Text>}

      <Text style={styles.label}>Nombre del paciente</Text>
      <View style={styles.pickerWrap}>
        <Picker
          selectedValue={selectedOrderId ?? ""}
          onValueChange={(value) => setSelectedOrderId(Number(value))}
          dropdownIconColor="#58a6ff"
          style={styles.picker}
        >
          {order.map((v) => (
            <Picker.Item
              key={v.id}
              label={v.patient_name?.trim() || "Paciente no disponible"}
              value={v.id}
            />
          ))}
        </Picker>
      </View>

      {/* Mostrar automáticamente el nombre de la prueba debajo del selector */}
      {selectedOrderId && (
        <Text style={styles.label}>
          Prueba: {orderById.get(selectedOrderId)?.testid_nombre ?? "Prueba no disponible"}
        </Text>
      )}

      <Text style={styles.label}>Estado evento</Text>
      <View style={styles.pickerWrap}>
        <Picker
          selectedValue={eventType}
          onValueChange={(value) => setEventType(String(value))}
          dropdownIconColor="#58a6ff"
          style={styles.picker}
        >
          <Picker.Item label="creado" value="creado" />
          <Picker.Item label="procesando" value="procesando" />
          <Picker.Item label="completado" value="completado" />
          <Picker.Item label="cancelado" value="cancelado" />
          <Picker.Item label="actualizacion_resultado" value="actualizacion_resultado" />
        </Picker>
      </View>

      <Text style={styles.label}>Dispositivo donde se realizó la reserva</Text>
      <Picker
        selectedValue={source}
        onValueChange={(value) => setSource(String(value))}
        dropdownIconColor="#58a6ff"
        style={styles.picker}
      >
        <Picker.Item label="web" value="web" />
        <Picker.Item label="movil" value="movil" />
        <Picker.Item label="system" value="system" />
      </Picker>

      <Text style={styles.label}>Escriba una nota </Text>
      <TextInput
        placeholder="Escriba una nota"
        placeholderTextColor="#8b949e"
        value={note}
        onChangeText={setNote}
        keyboardType="default"
        style={styles.input}
      />

      <Pressable onPress={createService} style={[styles.btn, { marginBottom: 12 }]}>
        <Text style={styles.btnText}>Crear (sin enviar fecha)</Text>
      </Pressable>

      <Pressable onPress={loadAll} style={[styles.btn, { marginBottom: 12 }]}>
        <Text style={styles.btnText}>Refrescar</Text>
      </Pressable>

      {/* Lista de eventos creados */}
      <FlatList
        data={orderEvent}
        keyExtractor={(item) => item.id.toString()}
        renderItem={({ item }) => {
          const v = orderById.get(item.order_id);

          const line1 = v ? v.patient_name : `Orden ID: ${item.order_id}`;

          const extras: string[] = [];
          if (v) extras.push(`Prueba: ${v.testid_nombre}`);
          if (item.note) extras.push(`Notas: ${item.note}`);
          if (item.source) extras.push(`Dispositivo: ${item.source}`);
          if (item.event_type) extras.push(`Tipo de evento: ${item.event_type}`);
          if (item.created_at) extras.push(`Fecha: ${item.created_at}`);

          return (
            <View style={styles.row}>
              <View style={{ flex: 1, marginRight: 10 }}>
                <Text style={styles.rowText} numberOfLines={1}>
                  {line1}
                </Text>
                {extras.map((t, idx) => (
                  <Text key={idx} style={styles.rowSub} numberOfLines={1}>
                    {t}
                  </Text>
                ))}
              </View>

              <Pressable onPress={() => removeService(item.id)}>
                <Text style={styles.del}>Eliminar</Text>
              </Pressable>
            </View>
          );
        }}
        nestedScrollEnabled={true} // Habilitar scroll anidado
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: "#0d1117", padding: 16 },
  title: { color: "#58a6ff", fontSize: 22, fontWeight: "800", marginBottom: 10 },
  error: { color: "#ff7b72", marginBottom: 10 },
  label: { color: "#8b949e", marginBottom: 6, marginTop: 6 },

  pickerWrap: {
    backgroundColor: "#161b22",
    borderRadius: 8,
    borderWidth: 1,
    borderColor: "#30363d",
    marginBottom: 10,
    overflow: "hidden",
  },
  picker: { color: "#c9d1d9" },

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
  del: { color: "#ff7b72", fontWeight: "800" },
});
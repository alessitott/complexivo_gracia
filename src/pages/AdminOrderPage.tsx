import { useEffect, useState } from "react";
import {
  Container, Paper, Typography, TextField, Button, Stack,
  Table, TableHead, TableRow, TableCell, TableBody, IconButton, Alert,
  FormControl, InputLabel, Select, MenuItem
} from "@mui/material";
import EditIcon from "@mui/icons-material/Edit";
import DeleteIcon from "@mui/icons-material/Delete";

import { type Test, listTestApi } from "../api/tests.api";
import { type Order, listOrderAdminApi, updateOrderApi, createOrderApi, deleteOrderApi } from "../api/order.api";

export default function AdminReservationPage() {
  const [items, setItems] = useState<Order[]>([]);
  const [Tests, setTests] = useState<Test[]>([]);
  const [error, setError] = useState("");

  const [editId, setEditId] = useState<number | null>(null);
  const [test, setTest] = useState<number>(0);
  const [patientName, setPatientName] = useState("");
  const [resultSummary, setResultSummary] = useState("");
  const [status, setStatus] = useState("creado");


  const load = async () => {
    try {
      setError("");
      const data = await listOrderAdminApi();
      setItems(data.results); // DRF paginado
    } catch {
      setError("No se pudo cargar pruebas. ¿Login? ¿Token admin?");
    }
  };

  const loadTests = async () => {
    try {
      const data = await listTestApi();
      setTests(data.results); // DRF paginado
      if (!test && data.results.length > 0) setTest(data.results[0].id);
    } catch {
      // si falla, no bloquea la pantalla
    }
  };

  useEffect(() => { load(); loadTests(); }, []);

  const save = async () => {
    try {
      setError("");
      if (!test) return setError("Seleccione una una prueba");
      if (!patientName.trim() || !status.trim()) return setError("Nombre de paciente y estado son requeridos");

      const payload = {
        test_id: Number(test),
        patient_name: patientName	.trim(),
        result_summary: resultSummary,
        status: status.trim(),

      };

      if (editId) await updateOrderApi(editId, payload);
      else await createOrderApi(payload as any);

      setEditId(null);
      setPatientName("");
      setStatus("creado");
      
      await load();
    } catch {
      setError("No se pudo guardar orden. ¿Token admin?");
    }
  };

  const startEdit = (v: Order) => {
    setEditId(v.id);
    setTest(v.test_id);
    setPatientName(v.patient_name);
    setResultSummary(v.result_summary);
    setStatus(v.status);
  };

  const remove = async (id: number) => {
    try {
      setError("");
      await deleteOrderApi(id);
      await load();
    } catch {
      setError("No se pudo eliminar Orden. ¿Token admin?");
    }
  };

  return (
    <Container sx={{ mt: 3 }}>
      <Paper sx={{ p: 3 }}>
        <Typography variant="h5" sx={{ mb: 2 }}>Admin Ordenes (Privado)</Typography>

        {error && <Alert severity="error" sx={{ mb: 2 }}>{error}</Alert>}

        <Stack spacing={2} sx={{ mb: 2 }}>
          <Stack direction={{ xs: "column", md: "row" }} spacing={2}>

            <FormControl sx={{ width: 260 }}>
              <InputLabel id="show-label">Prueba</InputLabel>
              <Select
                labelId="show-label"
                label="Prueba"
                value={test}
                onChange={(e) => setTest(Number(e.target.value))}
              >
                {Tests.map((m) => (
                  <MenuItem key={m.id} value={m.id}>
                    {m.test_name} (#{m.id})
                  </MenuItem>
                ))}
              </Select>
            </FormControl>

            <TextField label="Nombres del paciente" value={patientName} onChange={(e) => setPatientName(e.target.value)} fullWidth />
            <TextField label="Resultado"  value={resultSummary} onChange={(e) => setResultSummary(e.target.value)} sx={{ width: 1000 }} />
          </Stack>

          <Stack direction={{ xs: "column", md: "row" }} spacing={2}>
            <Select label=" status" value={ status} onChange={(e) => setStatus(e.target.value)} sx={{ width: 220 }} >
            <MenuItem value="creado">Creado</MenuItem>
               <MenuItem value="procesando">Procesando</MenuItem>
               <MenuItem value="completado">Completado</MenuItem>
                <MenuItem value="cancelado">Cancelado</MenuItem>
   
            </Select>

            <Button variant="contained" onClick={save}>{editId ? "Actualizar" : "Crear"}</Button>
            <Button variant="outlined" onClick={() => { setEditId(null); setPatientName(""); setStatus(""); setResultSummary(""); }}>Limpiar</Button>
            <Button variant="outlined" onClick={() => { load(); loadTests(); }}>Refrescar</Button>
          </Stack>
        </Stack>

        <Table size="small">
          <TableHead>
            <TableRow>
              <TableCell>ID</TableCell>
              <TableCell>Prueba</TableCell>
              <TableCell>Nombre del paciente</TableCell>
              <TableCell>Resultado Examen</TableCell>
              <TableCell>Estado</TableCell>
              <TableCell align="right">Acciones</TableCell>
            </TableRow>
          </TableHead>
          <TableBody>
            {items.map((v) => (
              <TableRow key={v.id}>
                <TableCell>{v.id}</TableCell>
                <TableCell>{v.testid_nombre ?? v.test_id}</TableCell>
                <TableCell>{v.patient_name}</TableCell>
                <TableCell>{v.result_summary}</TableCell>
                <TableCell>{v.status}</TableCell>
                <TableCell align="right">
                  <IconButton onClick={() => startEdit(v)}><EditIcon /></IconButton>
                  <IconButton onClick={() => remove(v.id)}><DeleteIcon /></IconButton>
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </Paper>
    </Container>
  );
}
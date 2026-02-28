import { useEffect, useState } from "react";
import {
  Container, Paper, Typography, TextField, Button, Stack,
  Table, TableHead, TableRow, TableCell, TableBody, IconButton, Alert, Switch, FormControlLabel
} from "@mui/material";
import EditIcon from "@mui/icons-material/Edit";
import DeleteIcon from "@mui/icons-material/Delete";

import { type Test, listTestApi, createTestApi, updateTestApi, deleteTestApi } from "../api/tests.api";

export default function AdminShowPage() {
  const [items, setItems] = useState<Test[]>([]);
  const [error, setError] = useState("");

  const [editId, setEditId] = useState<number | null>(null);
  const [testName, setTestName] = useState("");
  const [sampleType, setSampleType] = useState("");
  const [price, setPrice] = useState<number>(0);
  const [isAvailable, setIsAvailable] = useState(true);

  const load = async () => {
    try {
      setError("");
      const data = await listTestApi();
      setItems(data.results);
    } catch {
      setError("No se pudo cargar pruebas. ¿Login? ¿Token admin?");
    }
  };

  useEffect(() => { load(); }, []);

  const resetForm = () => {
    setEditId(null);
    setTestName("");
    setSampleType("");
    setPrice(0);
    setIsAvailable(true);
  };

  const save = async () => {
    try {
      setError("");
      if (!testName.trim()) return setError("El título de la película es requerido");
      if (!sampleType.trim()) return setError("La sala es requerida");

      const payload = {
        test_name: testName.trim(),
        sample_type: sampleType.trim(),
        price: Number(price),
        is_available: isAvailable,
      };

      if (editId) await updateTestApi(editId, payload);
      else await createTestApi(payload);

      resetForm();
      await load();
    } catch {
      setError("No se pudo guardar preuba. ¿Token admin?");
    }
  };

  const startEdit = (s: Test) => {
    setEditId(s.id);
    setTestName(s.test_name);
    setSampleType(s.sample_type);
    setPrice(s.price);
    setIsAvailable(s.is_available? true : false);  
  };

  const remove = async (id: number) => {
    try {
      setError("");
      await deleteTestApi(id);
      await load();
    } catch {
      setError("No se pudo eliminar prueba. ¿Token admin?");
    }
  };

  return (
    <Container sx={{ mt: 3 }}>
      <Paper sx={{ p: 3 }}>
        <Typography variant="h5" sx={{ mb: 2 }}>Admin Pruebas (Privado)</Typography>

        {error && <Alert severity="error" sx={{ mb: 2 }}>{error}</Alert>}

        <Stack spacing={2} sx={{ mb: 2 }}>
          <Stack direction={{ xs: "column", md: "row" }} spacing={2}>
            <TextField
              label="Nombre del examen"
              value={testName}
              onChange={(e) => setTestName(e.target.value)}
              fullWidth
              inputProps={{ maxLength: 120 }}
            />
            <TextField
              label="Tipo de muestra"
              value={sampleType}
              onChange={(e) => setSampleType(e.target.value)}
              sx={{ width: 200 }}
              inputProps={{ maxLength: 20 }}
            />
          </Stack>

          <Stack direction={{ xs: "column", md: "row" }} spacing={2}>
            <TextField
              label="Precio"
              value={price}
              onChange={(e) => {
                const val = e.target.value;
                if (/^\d*\.?\d{0,2}$/.test(val) || val === "") setPrice(val as any);
              }}
              sx={{ width: 180 }}
            />
            
            <FormControlLabel
              control={
                <Switch
                  checked={isAvailable}
                  onChange={(e) => setIsAvailable(e.target.checked)}
                  sx={{ width: 50 }}
                />
              }
              label="Disponibilidad"
            />

            <Button variant="contained" onClick={save}>{editId ? "Actualizar" : "Crear"}</Button>
            <Button variant="outlined" onClick={resetForm}>Limpiar</Button>
            <Button variant="outlined" onClick={load}>Refrescar</Button>
          </Stack>
        </Stack>

        <Table size="small">
          <TableHead>
            <TableRow>
              <TableCell>ID</TableCell>
              <TableCell>Nombre de la prueba</TableCell>
              <TableCell>Tipo de muestra</TableCell>
              <TableCell>Precio</TableCell>
              <TableCell>Disponibilidad</TableCell>
              <TableCell align="right">Acciones</TableCell>
            </TableRow>
          </TableHead>
          <TableBody>
            {items.map((s) => (
              <TableRow key={s.id}>
                <TableCell>{s.id}</TableCell>
                <TableCell>{s.test_name}</TableCell>
                <TableCell>{s.sample_type}</TableCell>
                <TableCell>${s.price}</TableCell>
                <TableCell>{s.is_available ? "Si": "No"}</TableCell>
                <TableCell align="right">
                  <IconButton onClick={() => startEdit(s)}><EditIcon /></IconButton>
                  <IconButton onClick={() => remove(s.id)}><DeleteIcon /></IconButton>
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </Paper>
    </Container>
  );
}

import express, { Request, Response } from "express";

const app = express();
const port: number = 3000;

app.use(express.json());

//Ruta 1 - Base
app.get("/", (req: Request, res: Response) => {
  res.json({
    mensaje: "Bienvenido a mi API RESTful con Node.js y TypeScript",
  });
});

//Ruta 2 - Params

app.get("/usuario/:id", (req: Request, res: Response) => {
  const id: string = req.params.id;

  res.json({
    mensaje: `Usuario con ID: ${id}`,
  });
});

//Ruta 3 - Query

app.get("/buscar", (req: Request, res: Response) => {
  const nombre: string = req.query.nombre as string;

  res.json({
    mensaje: "Resultado de busqueda",
    nombre: nombre,
  });
});

app.listen(port, () => {
  console.log(`Servidor corriendo en http://localhost:${port}`);
});

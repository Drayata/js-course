import express from "express";
const app = express();
const port = 3000;

app.use(express.json());

let mahasigma = [
  {
    id: 1,
    nama: "Drayata",
    hobby: "Mancing",
  },
  {
    id: 2,
    nama: "Drayatod",
    hobby: "Makan",
  },
  {
    id: 3,
    nama: "Drayatud",
    hobby: "Mandi",
  },
];

app.get("/", (req, res) => {
  res.send("Hello world");
});

app.get("/mahasigma", (req, res) => {
  res.json(mahasigma);
});

app.get("/mahasigma/:id", (req, res) => {
  const id = Number(req.params.id);
  const index = mahasigma.findIndex((m) => m.id === id);

  if (index === -1) {
    res.status(404).json({ message: "404 Not Found" });
  }

  res.status(201).json(mahasigma[index]);
});

app.post("/mahasigma", (req, res) => {
  const newId = mahasigma.length + 1;
  const newMahasigma = { id: newId, ...req.body };
  mahasigma.push(newMahasigma);
  res.status(201).json(newMahasigma);
});

app.put("/mahasigma/:id", (req, res) => {
  const id = Number(req.params.id);
  const index = mahasigma.findIndex((m) => m.id === id);

  if (index === -1) {
    res.status(404).json({ message: "404 Not Found" });
  }

  mahasigma[index] = { ...mahasigma[index], ...req.body };
  res.status(201).json(mahasigma[index]);
});

app.delete("/mahasigma/:id", (req, res) => {
  const id = Number(req.params.id);
  const index = mahasigma.findIndex((m) => m.id === id);

  if (index === -1) {
    res.status(404).json({ message: "404 Not Found" });
  }

  const dihapus = mahasigma.splice(index, 1);
  res.json(dihapus[0]);
});

app.listen(port, () => {
  console.log(`Listening on port: ${port}`);
});

import express from 'express';
import path from 'path';

const app = express();

app.use(express.json());
app.use(express.static(path.resolve("public")));

app.get("/", (req, res) => {
  return res.sendFile("index.html")
})

app.get("/order-status", (req,res) => {
  setTimeout(() => {
    const index = Math.floor(Math.random() * 3);
    return res.json({
      statusIndex: index
    })
  }, 30 * 1000)
})

const PORT = 9000;
app.listen(PORT, () => {
  console.log(`App listening on port ${PORT}`);
})
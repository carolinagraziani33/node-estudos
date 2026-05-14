const express = require("express")
const app = express()
app.use(express.json())
const users = []

app.get("/usuarios", (req, res) => {
    
  res.status(200).json(users)
})

app.post("/usuarios", (req, res) => {
    users.push(req.body)
  res.status(201).json({"message": "Usuario criado"})
})

app.listen(3000)

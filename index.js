const express = require("express");
const app = express();
const port = 3000;


app.get("/", (req, res) => {
  res.send("Hello World!");
});

app.get("/profile", (req,res) => {
  res.status(200).json({
     data: {
        name: "John Doe",
        age: 20,
        city: "New York"
     }
  })
})

app.listen(port, () => {
  console.log(`Example app listening on port ${port}`);
});
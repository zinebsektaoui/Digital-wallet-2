const express = require("express");
const app = express();
const userRoutes = require('./routes/userRoute') 
const walletRoutes = require('./routes/walletRoute')
app.use(express.json())// to convert to json
app.use('/', userRoutes)
app.use('/', walletRoutes)


app.listen(3000, () => {
  console.log("Server running on port : 3000");
});












  // const users = []
  // // HTTP METHODS
  // // GET
  // app.get("/home", (req, res) => {
  //   res.send("Welcome to home");
  // });
  
  // app.get("/welcome", (req, res) => {
  //   res.send("Welcome");
  // });
  
  // app.get("/users", (req, res) => {
  //   if(users.length == 0){
  //     res.send("No users found !")
  //     return;
  //   }
  //   console.log(users);
  //   res.send(users)
  // })
  
  // app.post("/users", (req, res) => {
  //   const user = req.body
  //   const userFind = users.find((el) => el.id === user.id)
  //   if(userFind){
  //     res.status(400).send("user already exist")
  //     return
  //   }
  //   users.push(user)
  //   res.send("Created")
  // })
  
  // app.delete('/users/:id', (req, res) => {
  //   const {id} = req.params
  //   const findUSerIndex = users.findIndex((el) => el.id === id)
  //   if(findUSerIndex == -1){é
  //     res.send("user not found")
  //     return
  //   }
  //   users.splice(findUSerIndex, 1)
  //   res.status(200).send("user deleted")
  // })
  
  // app.put("/users/:id", (req, res) => {
  //   const {id} = req.params
  //   const findUSerIndex = users.findIndex((el) => el.id == id)
  //   if(findUSerIndex == -1){
  //     res.status(404).send("user not found")
  //     return
  //   }
  
  //   const {name,email} = req.body
  //   users[findUSerIndex] = {
  //     ...users[findUSerIndex], // garder les anciens champs
  //     name,
  //     email
  //   };
  //   res.send("updated !")
  // })
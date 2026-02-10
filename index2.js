const express = require("express");
const data = require("./MOCK_DATA.json");
const mongoose=require("mongoose");
const app = express();
const PORT = 8000;

mongoose
  .connect("mongodb://127.0.0.1:27017/ram-tut")
  .then(()=> console.log("mongodb connected"))
  .catch((err)=> console.log("mongoose error",err));

//schema 
const userschema=new mongoose.Schema({
  firstName:{
    type :String,
    required:true,
  },
  lastName:{
    type:String,
  },
  email:{
    type:String,
    required:true,
    unique:true,
  },
  jobTitle:{
    type:String,
  },
  gender:{
    type:String,
  }
})

const user=mongoose.model("user",userschema);

//middleware-plugin

app.use(express.urlencoded({extended: false}));

app.use(express.json());
app.get("/users", (req, res) => {
  return res.json(data);
});

app
  .route("/users/:id")

  .get((req, res) => {
    const id = Number(req.params.id);
    const user = data.find((user) => user.id === id);
    return res.json(user);
  })

  .patch((req, res) => {
    return res.json({status:"pending"});
  })

  .delete((req, res) => {
    return res.json({status:"pending"});
  });

app.post("/users", (req, res) => {
  const body=req.body;
  const { first_name, last_name, email, gender, job } = req.body;

  // basic validation
  if (!first_name || !last_name || !email || !gender || !job) {
    return res.status(400).json({ error: "All fields are required" });
  }

  const newUser = {
    id: data.length + 1,
    first_name,
    last_name,
    email,
    gender,
    job,
  };

  data.push(newUser);

  return res.status(201).json({
    status: "success",
    user: newUser,
  });
});


app.listen(PORT, () => {
  console.log(`Server started at port: ${PORT}`);
});

import express from "express";
import mongoose from "mongoose";
import dotenv from "dotenv";
import cors from "cors";
import jwt from "jsonwebtoken";

dotenv.config();
const app = express();

app.use(cors());
app.use(express.json());

// ------------------ DB CONNECTION ------------------
mongoose.connect(process.env.MONGO_URL)
.then(()=>console.log("Connected to MongoDB"))
.catch((err)=>console.log("DB Error:",err));


// ------------------ SCHEMAS ------------------
const UserSchema = new mongoose.Schema({
  name: String,
  email: { type: String, unique: true },
  password: String,
  portfolio:{ type: mongoose.Schema.Types.ObjectId, ref:"Portfolio" }
});
const User = mongoose.model("User", UserSchema);

const PortfolioSchema = new mongoose.Schema({
  user:{ type: mongoose.Schema.Types.ObjectId, ref:"User", unique:true },
  bio:String,
  jobTitle:String,
  projects:[{ type: mongoose.Schema.Types.ObjectId, ref:"Project" }]
});
const Portfolio = mongoose.model("Portfolio", PortfolioSchema);

const ProjectSchema = new mongoose.Schema({
  portfolio:{ type: mongoose.Schema.Types.ObjectId, ref:"Portfolio" },
  title:String,
  description:String,
  techStack:[String],
});
const Project = mongoose.model("Project", ProjectSchema);


// =================== AUTH MIDDLEWARE ===================
const verifyToken = (req,res,next)=>{
  const token = req.headers.authorization?.split(" ")[1];

  if(!token) return res.status(401).json("Unauthorized - No Token");

  jwt.verify(token,process.env.JWT_SECRET,(err,decoded)=>{
    if(err) return res.status(403).json("Invalid or Expired Token");

    req.userId = decoded.id;
    next();
  });
};


// ------------------ REGISTER (PUBLIC) ------------------
app.post("/register", async(req,res)=>{
  try{
    const {name,email,password} = req.body;

    if(await User.findOne({email}))
      return res.status(400).json("User already exists");

    const user = await User.create({name,email,password});
    res.status(200).json(user);
  }
  catch(err){ console.log(err); res.status(500).json("Server Error") }
});


// ------------------ LOGIN (PUBLIC) ------------------
app.post("/login", async(req,res)=>{
  try{
    const {email,password}=req.body;
    const user = await User.findOne({email});
    if(!user) return res.status(400).json("User not found");
    if(user.password!==password) return res.status(400).json("Invalid password");

    const token = jwt.sign({id:user._id},process.env.JWT_SECRET,{expiresIn:"1h"});
    res.status(200).json({user,token});
  }
  catch(err){ console.log(err); res.status(500).json("Server Error") }
});


// ------------------ CREATE PORTFOLIO ------------------
app.post("/createPortfolio", verifyToken, async(req,res)=>{
  try{
     const {user,bio,jobTitle} = req.body;
     const portfolio = await Portfolio.create({user,bio,jobTitle});

     // link user to portfolio
     await User.findByIdAndUpdate(user, { portfolio: portfolio._id });

     res.status(200).json(portfolio);

  }catch(err){ console.log(err); res.status(500).json("Server Error") }
});


// ------------------ GET PORTFOLIO ------------------
app.get("/getPortfolio/:id", verifyToken, async(req,res)=>{
  try{
    const portfolio = await Portfolio.findById(req.params.id).populate("user projects");
    res.status(200).json(portfolio);
  }
  catch(err){ console.log(err); res.status(500).json("Server Error") }
});


// ------------------ UPDATE PORTFOLIO ------------------
app.put("/updatePortfolio/:id", verifyToken, async(req,res)=>{
  try{
    const updated = await Portfolio.findByIdAndUpdate(req.params.id, req.body,{new:true});
    res.status(200).json(updated);
  }
  catch(err){ console.log(err); res.status(500).json("Server Error") }
});


// ------------------ DELETE PORTFOLIO + PROJECTS ------------------
app.delete("/deletePortfolio/:id", verifyToken, async (req,res)=>{
  try{
    await Project.deleteMany({ portfolio: req.params.id });
    await Portfolio.findByIdAndDelete(req.params.id);

    res.status(200).json("Portfolio & related projects deleted");
  }catch(err){
    console.log(err);
    res.status(500).json("Server Error");
  }
});


// ------------------ CREATE PROJECT ------------------
app.post("/createProject", verifyToken, async (req,res)=>{
  try{
    const { portfolio, title, description, techStack } = req.body;

    const project = await Project.create({ portfolio, title, description, techStack });

    // add reference inside portfolio
    await Portfolio.findByIdAndUpdate(portfolio, { $push:{ projects: project._id } });

    res.status(200).json(project);

  }catch(err){
    console.log(err);
    res.status(500).json("Server Error");
  }
});


// ------------------ SERVER ------------------
app.listen(5004,()=>console.log("Server → http://localhost:5004"));

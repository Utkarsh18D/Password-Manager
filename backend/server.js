import mongoose from 'mongoose'
import schema from './models/schema.js'
import express from "express"
import schema2 from './models/schema2.js'
import cors from "cors"
const app = express()
const port = 3000
app.use(cors())
app.use(express.json())
let a = await mongoose.connect('mongodb://localhost:27017/Isecure');
let currentusername = ""
app.post('/add',async (req,res)=> {
  
 
    console.log(req.body)
    try {
       let b = new schema({
        email:req.body.email,
        username:req.body.username,
        password:req.body.password
       })
    currentusername = req.body.username
    let c = await b.save()
    res.status(200).send("Post req")
    } catch (error) {
      res.status(500).send("Not able to save")
    }
})

app.post('/rev',async (req,res)=> {
  try {
    let d = new schema2({
    review:req.body.review,
    username:currentusername
  })
  let c = await d.save()
  res.status(200).send("Saved review")
  } catch (error) {
    res.status(500).send("Not able to save")
  }
  
})
app.put("/usernamefetch",async (req,res)=> {
  console.log(currentusername)
  res.json({username:currentusername})
  res.status(200)

})

app.put("/reviewsfetch",async (req,res) => {
  let reviews = await schema2.find();
  res.json(reviews)
  res.status(200)
})

app.listen(port, () => {
  console.log(`Example app listening on port ${port}`)
})
const express = require('express')
const mongoose= require('mongoose')
const Product = require('./models/product')
const cors = require('cors')

const app = express()
const port = 3000

app.use(cors())
app.use(express.json())
a

require('dotenv').config()
console.log(process.env.MONGODBURL)

app.get('/', (req, res) => {
  res.send('Hello World!')
})

// localhost:3000/products - GET
app.get('/products',async(req,res)=>{

try {
  const products= await Product.find()
  res.status(200).json({data:products})

} catch (error) {
  console.log(error)
  res.status(500).json(error.message)
}

})

// localhost:3000/product:id - GET
// localhost:3000/product - POST
app.post('/product',async(req,res)=>{

try {
  if(!req.body){
    return res.status(400).json({error:"Product details are empty"})
  }

  const {name,price,image,description} = req.body
  
  const product = new Product({name,price,image,description})
  await product.save()
  res.status(201).json({message:"product added",data:product})

} catch (error) {
  console.log(error)
  res.status(500).json(error.message)
}

})

// localhost:3000/product - PUT/PATCH
// localhost:3000/product - DELETE




async function main(){
    await mongoose.connect(process.env.MONGODBURL)
}

main()
.then(()=>console.log("DB connected.."))
.catch(err=> console.log(err))

app.listen(port, () => {
  console.log(`Example app listening on port ${port}`)
})

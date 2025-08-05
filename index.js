
//console.log("shruti vitekar")
require('dotenv').config()

const express = require('express')
const app = express()
const port = 4000

app.get('/', (req, res) => {
  res.send('Hello World!')
})
app.get('/twitter',(req,res)=>{
    res.send('hiteshdotcom')

})
app.get('/login',(req,res)=>{
    res.send('welcome to chai aur code')

})
app.get('/youtube',(req,res)=>{
  res.send('wlcome to youtube channel')

})

app.listen(process.env.PORT, () => {
  console.log(`Example app listening on port ${port}`)
})

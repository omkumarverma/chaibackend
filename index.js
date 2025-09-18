
require('dotenv').config()

const express = require('express')
const app = express()
const port = 4000

app.get('/', (req, res) => {
    res.send('Hello World!')
})

app.get('/twitter',(req,res) =>{
    res.send('omkumar.com')
})
app.get ('/login',(req,res)=> {
    res.send('<h1> pleas login in chai or code </h1>')
})

app.get ('/youtube',(req,res)=>{
    res.send('<h1>kaaaa be youtube </h1>'
    )
})

app.listen(process.env.port, () => {
    console.log(`Example app listening on port ${port}`)
})

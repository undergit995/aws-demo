require('dotenv').config()
const cors = require('cors')
const express = require('express');
const app = express()


app.use(cors())

app.get('/', (req, res) => {
  res.status(200).json({message: 'EC2 !'})
})

let port = process.env.PORT || 5000
app.listen(port,"0.0.0.0",  () => {
  console.log('Example app listening on port 3000!')
})
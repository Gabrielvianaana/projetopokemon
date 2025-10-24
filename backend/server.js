const express = require("express");
const axios = require("axios");
const cors = require("cors")

//instancia
const app=express();
//porta
const port=5001
//url da api do pokemon
const API_URL="https://pokeapi.com/api/v2";

//Middleware
app.use(cors());
app.use(express.json());



app.listen(port,()=>{
    console.log('servirdor rodando em https://localhost:${')

})
import express from "express";
import axios from "axios";

const app = express();
const port = 3000;
const base_url = "https://v6.exchangerate-api.com/v6/YOUR-API-KEY/pair/EUR/GBP/AMOUNT";
const API_KEY = "865b5bae5e03f3bfb178380b"


// getting all suported currency codes from api

app.get("/", async (req,res) =>{
    try {
        const response = await axios.get(`https://v6.exchangerate-api.com/v6/${API_KEY}/codes`);
        console.log(response.data);
        res.render("index.ejs",{
            currencyList : response.data.supported_codes, 
        });
    } catch (error) {
        console.error("Failed to make requests!",error.message);
        res.status(404).send("Failed to fetch Activity");
    }
});

app.get("/",(req,res)=>{
    res.render("index.ejs");
});

app.listen(port,()=>{
    console.log(`Server is running at port ${port}.`);
});




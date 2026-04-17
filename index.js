import express from "express";
import axios from "axios";

const app = express();
const port = 3000;
const base_url = "https://v6.exchangerate-api.com/v6/YOUR-API-KEY/pair/EUR/GBP/AMOUNT";
const API_KEY = "865b5bae5e03f3bfb178380b"

//middlewares
app.use(express.urlencoded({ extended: true }));
app.use(express.static("public"));

let currencyList = [];

// getting all suported currency codes from api
app.get("/", async (req,res) =>{
    try {
        const response = await axios.get(`https://v6.exchangerate-api.com/v6/${API_KEY}/codes`);
        currencyList = response.data.supported_codes;
        res.render("index.ejs",{
            currencyList : currencyList, 
        });
    } catch (error) {
        console.error("Failed to make requests!",error.message);
        res.status(404).send("Failed to fetch Activity");
    }
});

//getting conveted answer from api
app.post("/convert", async (req,res)=>{

    const details = {
        baseCurrCode : req.body.base,
        tarCurrCode : req.body.target,
        amount : req.body.amount
    }

    console.log(details);

    try{
        const response = await axios.get(`https://v6.exchangerate-api.com/v6/${API_KEY}/pair/${details.baseCurrCode}/${details.tarCurrCode}/${details.amount}`);
        res.render("index.ejs",{
            result : response.data.conversion_result,
            currencyList : currencyList
        });
    }catch(error){
        console.error(error.response?.data || error.message,error.message);
        res.status(404).send("coversion failed");
    }

});

app.listen(port,()=>{
    console.log(`Server is running at port ${port}.`);
});




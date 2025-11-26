const express = require("express");
const path = require("path");
const fs = require("fs");
const { error } = require("console");

const app = express();
app.use(express.json());

const filePath = path.join(__dirname,"../data/recipies.json");

const readFile = () => {
    try{
        const data = fs.readFileSync(filePath, "utf-8");
        return JSON.parse(data);
    }catch(error){
        return [];
    }
};

const writeFile = (data) => {
    try{
        fs.writeFileSync(filePath, JSON.stringify(data, null, 2), "utf-8");
        return true;
    }catch(error){
        return false;
    }
};

app.post("/", (req, res)=>{
    const {title, ingredients, instructions}=req.body;
    if(!title || !ingredients || !instructions){
        return res.status(400).json({message: "All fields are required"});
    }
    const newRecipie = {
        id: Date.now().toString(),
        title,
        ingredients,
        instructions
    };
    const recipies = readFile();
    recipies.push(newRecipie);
    const isWritten = writeFile(recipies);
    if(isWritten){
        res.status(201).json(newRecipie);
    }else{
        res.status(500).json({message: "Failed to save the recipe"});
    }
});
    

app .get("/", (req, res)=>{
    const recipies = readFile();
    res.json(recipies);
});

module.exports = app;
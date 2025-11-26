const express = require('express');
const cors = require('cors');
const recipieRoutes = require('./routes/recipeRoutes');

const app = express();
const PORT = 30000;
app.use(cors());
app.use(express.json());
app.use('/api/recipies',recipieRoutes);

app.listen(PORT, ()=>{
    console.log(`Server is running on port ${PORT}`);
});



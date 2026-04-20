const express = require('express');
const cors = require('cors');
require('dotenv').config();

const sequelize = require('./config/db');
const userRoutes = require('./routes/userRoutes');

const app = express();

app.use(cors());
app.use(express.json());

app.use('/api/users', userRoutes);

// Connect DB
sequelize.sync().then(() => {
    console.log("Database connected");
});

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`Server running on ${PORT}`));
const express = require('express');
const cors = require('cors');   
const dotenv = require('dotenv');
const { connectDB } = require('./config/db');
const notesRouter = require('./routes/notes');

dotenv.config();
const app = express();  

connectDB();

app.use(cors({
    origin: "http://localhost:5173",
    credentials: true,
    methods: ["GET", "POST", "PUT", "DELETE"],
    allowedHeaders: ["Content-Type", "Authorization"]
}));

app.use(express.json());

app.get('/', (req, res) => res.send("API Ok"));
app.use('/api/notes', notesRouter);

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
    console.log(`Server is running on port ${PORT}`);
});
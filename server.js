const express = require('express');
const cors = require('cors');


const dotenv = require('dotenv');
const connectDB = require('./Utils/db');

dotenv.config();
connectDB();

const app = express();

// parse JSON
app.use(express.json());
app.use(cors());

app.use(cors({
  origin: 'http://localhost:5173',
  methods: ['GET','POST','PUT','DELETE','OPTIONS'],
  credentials: true
}));



app.use('/auth', require('./Routes/authRoutes'));
app.use('/budget', require('./Routes/budgetRoutes'));
app.use('/expense', require('./Routes/expenseRoutes'));

app.get('/', (req, res) => res.send('Expense Tracker API is running'));

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`Server running on port ${PORT}`));
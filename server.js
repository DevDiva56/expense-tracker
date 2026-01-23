const express = require('express');
const cors = require('cors');
const dotenv = require('dotenv');
const path = require('path');          
const connectDB = require('./Utils/db');

dotenv.config();
connectDB();

const app = express();
app.use(express.json());


if (process.env.NODE_ENV === 'development') {
  const corsOptions = {
    origin: "http://localhost:5173",
    credentials: true,
    methods: ["GET","POST","PUT","DELETE","OPTIONS"],
    allowedHeaders: ["Content-Type","Authorization"]
  };
  app.use(cors(corsOptions));
}


app.use('/auth', require('./Routes/authRoutes'));
app.use('/budget', require('./Routes/budgetRoutes'));
app.use('/expense', require('./Routes/expenseRoutes'));

app.get('/api/health', (req, res) => res.send('Expense Tracker API is running'));


if (process.env.NODE_ENV === 'production') {
  app.use(express.static(path.join(__dirname, '../client/build')));

  app.get('*', (req, res) => {
    res.sendFile(path.join(__dirname, '../client/build', 'index.html'));
  });
}

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`Server running on port ${PORT}`));


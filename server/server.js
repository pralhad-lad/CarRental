//Main file of backend server

import express from 'express';
import "dotenv/config";
import cors from 'cors';
import connectDB from './configs/db.js';
import userRouter from './routes/userRoutes.js';
import ownerRouter from './routes/ownerRoutes.js';
import bookingRouter from './routes/bookingRoutes.js';

// initalize express app
const app = express()

// Connect database
;(async () => {
    await connectDB()
})()

// Middleware
app.use(cors());
app.use(express.json());

app.get("/", (req, res)=>{
    res.send('Server is running')
})

app.use('/api/user', userRouter)
app.use('/api/owner', ownerRouter)
app.use('/api/bookings', bookingRouter)

const PORT = process.env.PORT || 3000;  
// If this port No is available in .env file then here used & if not preent then server will run on 3000 port no

app.listen(PORT, ()=> console.log(`Server running on port ${PORT}`))

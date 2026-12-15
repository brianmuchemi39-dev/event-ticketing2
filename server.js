import express from 'express'
import database from './Db/data.js';
import userRoutes from './routes/userRoutes.js'
import eventsRoutes from './routes/eventsRoute.js'


const app = express()
// middle ware it helps us to receive and understand json data sent through postman
app.use(express.json());

app.use('/users', userRoutes);
app.use('/events', eventsRoutes);

const PORT = 3001

app.get('/', (req, res) => {
    res.send('Event ticketing system API is running');
})

app.listen(PORT, () => {
    console.log(`server is running on http://localhost:${PORT}`)
})
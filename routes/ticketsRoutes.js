import express from 'express'

import { getAllTickets, getOneTicket, createTicket, updateTicket, deleteTicket } from '../controllers/ticketController.js'
const route = express.Router();

route.get('/', getAllTickets);
route.get('/:id', getOneTicket);
route.post('/', createTicket);
route.put('/:id', updateTicket);
route.delete('/:id', deleteTicket);

export default route;
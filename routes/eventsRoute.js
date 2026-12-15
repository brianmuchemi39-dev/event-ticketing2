import express from 'express'
// import the database
import database from "../Db/data.js";
 
// import our controller 
import { getAllEvents, getOneEvent, createEvent, updateEvent, deleteEvent } from '../controllers/eventsController.js'

// create a route
const route = express.Router();

// get all events
route.get('/', getAllEvents)

// getting event by id

route.get('/:id', getOneEvent)

// add event
route.post('/', createEvent)

// update event
route.put ('/:id', updateEvent);

// delete event
route.delete ('/:id', deleteEvent)

//Export the route
export default route;
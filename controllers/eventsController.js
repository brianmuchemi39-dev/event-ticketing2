// import the datbase
import database from "../Db/data.js";


// get all the events
export const getAllEvents = (req, res) => {
    res.status(200).json(database.events)
};

// getting one event

export const getOneEvent = (req, res) =>{
    const eventId = req.params.id;
    const event = database.events.find(event => event.id === Number(eventId));
    if(!event){
        return res.status(404).json({
            message: "event not found"
        })
       
    }
     res.status(200).json(event);
}

export const createEvent = (req, res) =>{
    const {title, venue, date, price, capacity} = req.body
    if(!title || !venue || !date || price === undefined || capacity === undefined){
        return res.status(400).json({
            message: "All events fields are required"
        })
    }
    const newId = database.events.length +1;
    const newEvent ={
        id: newId,
        title: title,
        venue: venue,
        date: date,
        price: price,
        capacity: capacity
    };
    database.events.push(newEvent);
    return res.status(201).json({
        message: "Event created successfully",
        event: newEvent
    })
}

// updating an event
export const updateEvent = (req, res) => {
const eventId = req.params.id;
const {title, venue, date, price, capacity} = req.body;
const event = database.events.find(event => event.id === Number(eventId))

if(!event){
    return res.status(404).json({
        message: "Event not found"
    })
}
event.title = title || event.title;
event.venue = venue || event.venue;
event.date = date || event.date;
event.price = price ?? event.price;
event.capacity = capacity ?? event.capacity;

return res.status(200).json({
    message: "Event updated successfully",
    event: event
});
};

// deleting an event

export const deleteEvent = (req, res) => {
const eventId = req.params.id;
const eventIndex = database.events.findIndex(event => event.id === Number(eventId)
)
if (eventIndex === -1){
    return res.status(404).json({
        message: "Event not found"
    })
;}
database.events.splice(eventIndex, 1);
return res.status(200).json({
    message: "Event deleted successfully"
})
};


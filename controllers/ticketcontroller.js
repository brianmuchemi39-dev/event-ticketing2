// import the database
import database from "../Db/data.js"

//get all the tickets
export const getAllTickets = (req, res) =>{
    res.status(200).json(database.tickets)
}

// get ticket by id
export const getOneTicket = (req, res) => {
const ticketId = req.params.id;

const ticket = database.tickets.find(ticket => ticket.id === Number(ticketId));
if(!ticket){
    return res.status(404).json({
        message: "Ticket not found"
    })
}
res.status(200).json(ticket)
}

// create a ticket
 export const createTicket = (req, res) => {
    const {userId, eventId, quantity, status} = req.body;
    if(!userId || !eventId || !quantity || !status){
      return res.status(400).json({
            message : "All ticket fields are required"
        })
    }
    //check if the user exists
    const user = database.users.find(user => user.id === Number(userId));
    if(!user){
        return res.status(404).json({
            message: "user not found"
        })
    }
    // check if the event exists
    const event = database.events.find( event => event.id === Number(eventId));
    if(!event){
        return res.status(404).json({
            message: "Event not found"
        });
    }
    // create a new ticket
    const newTicket = {
        id: database.tickets.length + 1,
        userId: Number(userId),
        eventId: Number(eventId),
        quantity: Number (quantity),
        status: status
    };
    database.tickets.push(newTicket);
    res.status(201).json({
        message: "Ticket created successfully",
        ticket: newTicket
    })
 }
 // update a ticket
export const updateTicket = (req, res) => {

    const ticketId = req.params.id;

    const { userId, eventId, quantity, status } = req.body;

    // find the ticket
    const ticket = database.tickets.find(
        ticket => ticket.id === Number(ticketId)
    );

    // check if ticket exists
    if (!ticket) {
        return res.status(404).json({
            message: "Ticket not found"
        });
    }

    // update ticket details
    ticket.userId = userId ?? ticket.userId;
    ticket.eventId = eventId ?? ticket.eventId;
    ticket.quantity = quantity ?? ticket.quantity;
    ticket.status = status ?? ticket.status;

    return res.status(200).json({
        message: "Ticket updated successfully",
        ticket: ticket
    });
};

// delete a ticket
export const deleteTicket = (req, res) => {

    const ticketId = req.params.id;

    // find the ticket position
    const ticketIndex = database.tickets.findIndex(
        ticket => ticket.id === Number(ticketId)
    );

    // check if ticket exists
    if (ticketIndex === -1) {
        return res.status(404).json({
            message: "Ticket not found"
        });
    }

    // remove the ticket
    database.tickets.splice(ticketIndex, 1);

    return res.status(200).json({
        message: "Ticket deleted successfully"
    });
};
import express from 'express';

// import our controllers
import { getAllUsers, getOneUser, createUser, updateUser, deleteUser} from '../controllers/userController.js';

// create a router
 const route = express.Router();

 //get all users
 route.get('/', getAllUsers)

 //get use by id

 route.get('/:id', getOneUser)

 //create a user

 route.post ('/', createUser)

 // update a user
 route.put('/:id', updateUser);

 // delete user
 route.delete("/:id", deleteUser);


//export route
export default route
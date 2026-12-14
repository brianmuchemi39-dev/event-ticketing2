//import our database
import database from "../Db/data.js";

// get all the users
export const getAllUsers = (req, res) => {
    res.status(200).json(database.users);
}

// get user by id

export const getOneUser = (req, res) => {
const userId = req.params.id
const user = database.users.find(user => user.id === Number(userId));
if(!user){
    return res.status(404).json({message: "User not found"});
}
res.status(200).json(user);
}

// create a new user

export const createUser = (req, res) =>{
    const { name, email} = req.body
    if(!name || !email){
        return res.status(400).json({message : "name and email required"});
    }
    const newId = database.users.length + 1;
    const newUser = {
        id: newId,
        name: name,
        email: email
    };
    database.users.push(newUser);
    res.status(201).json({
        message: "User created successfully"
    });
};

// update user by id
export const updateUser = (req, res) => {
    const userId = req.params.id;
    const {name, email} = req.body;
    const user = database.users.find(user => user.id === Number(userId));
    if (!user){
        return res.status(404).json({
            message: "User not found"
        })
    }

    user.name = name || user.name;
    user.email = email || user.email;

    res.status(200).json({
        message: "user updated successfully",
        user: user
    })

}

// deleting a user
export const deleteUser = (req, res) => {
    const userId = req.params.id;
    const userIndex = database.users.findIndex(user => user.id === Number(userId));
    if(userIndex === -1){
        return res.status(404).json({
            message: "user not found"
        });
    }

    database.users.splice(userIndex, 1);
    res.status(200).json({
        message: "user deleted successfully"
    })

}
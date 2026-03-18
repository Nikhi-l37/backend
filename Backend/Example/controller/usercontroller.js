const express = require('express');

let users = [];

const createuser = (req,res)=>{
    const user = req.body;
    users.push(user);
    res.json({
        message : "user is created",
        data : user
    });
    console.log("user is created", user);
}

const getuser = (req,res)=>{
    res.json(users);
}

const updateuser = (req,res)=>{

    const id = parseInt(req.params.id);
    users[id]=req.body;
    const updateduser = users[id];

    res.json({
        message:"user is updated",
        data:updateduser
    });
}

const deleteuser = (req,res)=>{
    const id = parseInt(req.params.id);
    const delteduser = users[id];

    users.splice(id,1);
    res.json({
        message:"user is deleted",
        data : delteduser
    });

        console.log("user is deleted", delteduser.name);
}

module.exports = {
    createuser,
    getuser,
    updateuser,
    deleteuser
};
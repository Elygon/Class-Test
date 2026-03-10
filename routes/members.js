const express = require('express')
const route = express.Router()

const members = require('../Members')
const uuid = require('uuid')


// View all members
route.get('/all_members', (req, res) => {
    let msg = 'success'
    let count = members.length
    if(count === 0)
        msg = 'No members found'
    res.status(200).send({ msg, count, members})
})

// Add a member
route.post('/add', (req, res) => {
    // object destructuring
    const { name, occupation, age} = req.body

    if(!name || !occupation || !age)
        return res.status(400).send({status: 'error', msg: 'All fields must be entered'})
    const count = members.push({
        id: uuid.v1(),
        name,
        occupation,
        age,
        is_online: false
    })
    
    res.status(200).send({ status: 'ok', msg: 'success', count, members})
})

// Update a member
route.put('/edit', (req, res) => {
    const { name, occupation, age, is_online, id} = req.body

    // check if there was any id sent by the client
    if(!id)
        return res.status(400).send({status: 'error', msg: 'Please enter id'})
    
    // check if user exists
    let index = -1
    const found = members.some((member)=> {
        index++
        return member.id === id
    })

    // check if the user with that id exists
    if(!found)
        return res.status(404).send({status: 'error', msg: `No user with id${id} exists`})
    const [member] = members.filter((member) => {
        return member.id === id
    })

    member.name = name ? name : member.name
    member.age = age ? age : member.age
    member.occupation = occupation ? occupation : member.occupation
    member.is_online = is_online ? is_online : member.is_online

    members[index]= member
    
    return res.status(200).send({ status: 'ok', msg: 'success', members})
})

// Delete a member
route.delete('/delete', (req, res) => {
    const {id} = req.body

    // check if there was any id sent by the client
    if(!id)
        return res.status(400).send({status: 'error', msg: 'Please enter id'})
    
    // check if user exists
    let index = -1
    const found = members.some((member)=> {
        index++
        return member.id === id
    })

    if(!found)
        return res.status(404).send({status: 'error', msg: `No user with id ${id} exists`})
    
    // delete user
    members.splice(index, 1)
    res.status(200).send({ status: 'ok', msg: 'success', members})
})


// Get a single member by id
route.delete('/single', (req, res) => {
    const {id} = req.body

    // check if there was any id sent by the client
    if(!id)
        return res.status(400).send({status: 'error', msg: 'Please enter id'})
    
    const nMembers = members.filter((member)=> member.id === id)
    if(nMembers.length === 0)
        return res.status(404).send({status: 'error', msg: `No user with id ${id}`})

    res.status(200).send({ status: 'ok', msg: 'success', member: nMembers[0]})
})

module.exports = route
const Contact = require("../Models/Contact")

exports.AddContact = async(req,res)=>{
    
    try {      

        if(req.body.age <18){
            return res.status(400).send('Ya Far5')
        }

        const found = await Contact.findOne({email : req.body.email})

        if(found){
           return res.status(400).send('Email already exists')
        }

        const newUser = new Contact(req.body)

        await newUser.save()

        res.status(200).send({msg : "User Added", newUser})
    } catch (error) {
        res.status(500).send('Could not add contact')
    }
}

exports.GetAllContacts = async(req,res)=>{
    try {
        const contacts = await Contact.find()

        res.status(200).send({msg : "List of contacts", contacts})
    } catch (error) {
        res.status(500).send('Could not get contacts')
    }
}

exports.GetOneContact=  async(req,res)=>{
    try {

        const {id} = req.params

        const contact = await Contact.findById(id)

        res.status(200).send({msg : "Contact found", contact})
        
    } catch (error) {
        res.status(500).send('Could not get this contact')
    }
}

exports.UpdateContact = async(req,res)=>{
    try {
        const {id} = req.params

        await Contact.findByIdAndUpdate(id,{$set : req.body})

        res.status(200).send('Contact Updated')
    } catch (error) {
        res.status(500).send('Could not update this contact')
    }
}

exports.DeleteContact = async(req,res)=>{
    try {
        const {id} = req.params

        await Contact.findByIdAndDelete(id)

        res.status(200).send("Contact deleted")
    } catch (error) {
        res.status(500).send('Could not delete this contact')
    }
}
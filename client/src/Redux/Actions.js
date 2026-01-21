import { GETALLCONTACTS, GETONECONTACT } from "./ActionsTypes"
import axios from "axios"
export const getAllContacts=()=>async(dispatch)=>{
    try {
        const res = await axios.get('/api/Contact/getAllContact')

        dispatch(
            {
                type : GETALLCONTACTS,
                payload : res.data.contacts
            }
        )
    } catch (error) {
        console.log(error)
    }
}

export const addContact=(newContact, navigate)=>async(dispatch)=>{
    try {
        await axios.post('/api/Contact/addContact', newContact)

        dispatch(getAllContacts())

        navigate('/ContactsList')
    } catch (error) {
        console.log(error)
    }
}


export const getOneContact=(id)=>async(dispatch)=>{
    try {
        const res = await axios.get(`/api/Contact/getOneContact/${id}`)

        dispatch(
            {
                type : GETONECONTACT,
                payload : res.data.contact
            }
        )
    } catch (error) {
        console.log(error)
    }
}

export const updateContact=(id, newCord, navigate)=>async(dispatch)=>{
    try {
        await axios.put(`/api/Contact/updateContact/${id}`, newCord)

        dispatch(getAllContacts())

        navigate('/ContactsList')
    } catch (error) {
        console.log(error)
    }
}

export const deleteContact=(id)=>async(dispatch)=>{
    try {
        await axios.delete(`/api/Contact/deleteContact/${id}`)

        dispatch(getAllContacts())

    } catch (error) {
        console.log(error)
    }
}
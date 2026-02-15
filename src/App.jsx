import React, { useEffect, useState } from 'react'
import Header from './Header'
import AddContacts from './AddContacts'
import ContactList from './ContactList'
import { v4 as uuidv4 } from 'uuid';

const App = () => {
    const localStorageKey = "contact"

  const [contact, setContact] = useState(()=>{
   return JSON.parse (localStorage.getItem(localStorageKey))

  || []})


  useEffect(()=>{
    localStorage.setItem(localStorageKey, JSON.stringify(contact))
  }, [contact])

  const addContact = (data)=>{
    setContact([...contact,{id: uuidv4(), data}])
  }

  const removeContact = (id)=>{
    const updatedList = contact.filter((val)=>{
      return val.id !== id;
    })

    setContact(updatedList)

  }

  return (
    <div>
      <Header/>
      <AddContacts addContact ={addContact}/>
      <ContactList contact={contact} removeContact ={removeContact}/>
    </div>
  )
}

export default App
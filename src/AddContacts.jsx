import React, { useState } from 'react'

const AddContacts = ({addContact}) => {
    const [ contactData , setContactData] = useState({name: "", email: "", number: ""})


    const handleChange = (e)=>{
        if(e.target.name === "name"){
            setContactData({...contactData, name: e.target.value})
        }
         else if (e.target.name === "email") {
        setContactData({ ...contactData, email: e.target.value })
    } 
    else {
        setContactData({ ...contactData, number: e.target.value })
    }

    }

    const handleAdd =()=>{
        if(contactData.name === "" || contactData.email === "" ||contactData.number === ""){
            alert("please fill all the details");
            return
   }
    addContact(contactData)
    setContactData({name: "", email: "", number: ""})
    }

    

  return (
    <div>
        <div className='heading'>Add Contact</div>
        <form className='form'>
            <label className='label'>Name:</label><br />
            <input className='input' type="text" placeholder='Enter name' name="name" value={contactData.name}  onChange={handleChange}/>
             <label className='label'>Email:</label><br />
            <input className='input' type="email" placeholder='Enter email' name="email" value={contactData.email} onChange={handleChange}/>
           <label className='label'>Number:</label><br />
            <input className='input' type="number" placeholder='Enter number' name="number" value={contactData.number} onChange={handleChange}/>

        </form>
        <button onClick={handleAdd} className='button'>Add Contact</button>
    </div>
  )
}

export default AddContacts
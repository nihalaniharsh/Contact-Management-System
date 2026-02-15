import React from 'react'
import DeleteIcon from '@mui/icons-material/Delete';


const ContactList = (props) => {
  const {contact, removeContact} = props
  // console.log(contact, "from contactList")
  const contactList = contact.map((val)=>{
    return(
         <div className='contacts' key={val.id}>
          <div style={{marginLeft: "2px"}}>{val.data.name}</div>
          <div className='email'>{val.data.email}</div>
          <div className='number'>{val.data.number} </div>

          <span onClick={()=>removeContact(val.id)}><DeleteIcon/></span>
         </div>
    )
  })
  return (
    <>
    <div className='contactList'>ContactList</div>
    <div>{contactList}</div>
    </>
  )
}

export default ContactList
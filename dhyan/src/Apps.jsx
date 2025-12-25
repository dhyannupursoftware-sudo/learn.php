import { useState } from "react";
import Chat from "./Chat";
import ContactList from "./ContactList";

export default function Apps() {
    const [to,setTo] = useState(contacts[0]);
    return (
        <div style={{border:"none",
            borderRadius:"10px",
            width:"600px",
            height:"auto",
            margin:"15px",
            padding:"20px"
            ,textAlign:"center",
            backgroundColor:"whitesmoke",
            textAlign:"center"    
            
        }}>
            <ContactList 
            contacts={contacts}
            selectedContact={to}
            onSelect={contact => setTo(contact)}
            />
            <Chat key={to.id} contact={to} />
        </div>
    )
}
const contacts = [
  { id: 0, name: 'dhyan', email: 'dhyan@mail.com' },
  { id: 1, name: 'prashuk', email: 'prashuk@mail.com' },
  { id: 2, name: 'pranshu', email: 'pranshu@mail.com' }
];

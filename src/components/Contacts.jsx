import React, { useState } from "react";
import inputs from "../const/input";
import { v4 as uuidv4 } from "uuid";

import styles from "./Contacts.module.css";
import ContactsList from "./ContactsList";

const localContacts = () => {
  const stored = localStorage.getItem("contacts");
  return stored ? JSON.parse(stored) : [];
};

const saveContacts = (contacts) => {
  localStorage.setItem("contacts", JSON.stringify(contacts));
};
function Contacts() {
  const [contacts, setContacts] = useState(localContacts);
  const [alert, setAlert] = useState("");
  const [contact, setContact] = useState({
    id: "",
    name: "",
    lastName: "",
    email: "",
    phone: "",
  });
  const changeHandler = (e) => {
    const name = e.target.name;
    const value = e.target.value;
    setContact((contact) => ({ ...contact, [name]: value }));
  };
  const addHandler = () => {
    if (
      !contact.name ||
      !contact.lastName ||
      !contact.email ||
      !contact.phone
    ) {
      setAlert(`alet`);
      return;
    }
    setAlert("");
    const newContact = { ...contact, id: uuidv4() };
    const updateContacts = [...contacts, newContact];
    setContacts(updateContacts);
    saveContacts(updateContacts);
    setContact({
      name: "",
      lastName: "",
      email: "",
      phone: "",
    });
  };
  const deleteHandler = (id) => {
    const newContacts = contacts.filter((contact) => contact.id !== id);
    setContacts(newContacts);
    saveContacts(newContacts);
  };
  const editHandler = (updateContact) => {
    const newContact = contacts.map((contact) =>
      contact.id === updateContact.id ? updateContact : contact,
    );
    setContacts(newContact);
    saveContacts(newContact);
  };

  return (
    <div className={styles.container}>
      <div className={styles.form}>
        {inputs.map((input, index) => (
          <>
            <input
              key={index}
              type={input.type}
              placeholder={input.placeholder}
              name={input.name}
              value={contact[input.name]}
              onChange={changeHandler}
            />
          </>
        ))}
        <button onClick={addHandler}>Add Contact</button>
      </div>
      <div>
        <p>{alert}</p>
      </div>
      <ContactsList
        contacts={contacts}
        setContacts={setContacts}
        deleteHandler={deleteHandler}
        editHandler={editHandler}
      />
    </div>
  );
}

export default Contacts;

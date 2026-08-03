import React, { useState } from "react";
import ContactItem from "./ContactItem";

import styles from "./ContactsList.module.css";
import SearchBox from "./SearchBox";

function ContactsList({
  contacts,
  setContacts,
  deleteHandler,
  editHandler,
  selected,
  selecteHandler,
  deleteSelectedHandler,
}) {
  const [search, setSearch] = useState([]);
  const [newContacts, setNewContact] = useState(contacts);

  const searchHandler = () => {
    if (search) {
      const lowerSearch = search.toLowerCase();
      const newContact = contacts.filter(
        (contact) =>
          contact.name.toLowerCase().includes(lowerSearch) ||
          contact.lastName.toLowerCase().includes(lowerSearch) ||
          contact.email.toLowerCase().includes(lowerSearch) ||
          contact.phone.includes(lowerSearch),
      );
      setContacts(newContact);
    } else {
      setContacts(newContacts);
    }
  };
  return (
    <div className={styles.container}>
      <div className={styles.header}>
        <h3>Contacts List</h3>
        <SearchBox
          search={search}
          setSearch={setSearch}
          searchHandler={searchHandler}
        />
      </div>
      <div>
        <button
          onClick={deleteSelectedHandler}
          disabled={selected.length === 0}
          className={styles.deleteBtn}
        >
          delete Selected ({selected.length})
        </button>
      </div>
      {contacts.length ? (
        <ul className={styles.contact}>
          {contacts.map((contact) => (
            <ContactItem
              key={contact.id}
              data={contact}
              deleteHandler={deleteHandler}
              editHandler={editHandler}
              selected={selected}
              selecteHandler={selecteHandler}
            />
          ))}
        </ul>
      ) : (
        <p className={styles.message}>No Contacts Yet</p>
      )}
    </div>
  );
}

export default ContactsList;

import React, { useState } from "react";
import ContactItem from "./ContactItem";
import Modal from "./Modal";

import styles from "./ContactsList.module.css";
import SearchBox from "./SearchBox";

function ContactsList({
  contacts,
  deleteHandler,
  editHandler,
  selected,
  selecteHandler,
  deleteSelectedHandler,
}) {
  const [search, setSearch] = useState([]);
  const [newContacts, setNewContacts] = useState(contacts);
  const [selectedModal, setSelectedModal] = useState(false);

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
      setNewContacts(newContact);
    } else {
      setNewContacts(contacts);
    }
  };
  return (
    <>
      {selectedModal && (
        <Modal
          setModalOpen={setSelectedModal}
          onConfirm={deleteSelectedHandler}
        >
          <h1>Delete selected contacts?</h1>
          <p>You are about to delete {selected.length} contacts.</p>
        </Modal>
      )}
      <div className={styles.container}>
        <div className={styles.header}>
          <h3>Contacts List</h3>
          <div>
            <SearchBox
              search={search}
              setSearch={setSearch}
              searchHandler={searchHandler}
            />
            <div className={styles.selected}>
              <button
                onClick={() => {
                  setSelectedModal(true);
                }}
                disabled={selected.length === 0}
              >
                delete Selected ({selected.length})
              </button>
            </div>
          </div>
        </div>
        {newContacts.length ? (
          <ul className={styles.contact}>
            {newContacts.map((contact) => (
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
          <p className={styles.message}>No Contacts Found</p>
        )}
      </div>
    </>
  );
}

export default ContactsList;

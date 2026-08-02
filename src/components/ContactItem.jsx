import React from "react";

import styles from "./ContactItem.module.css";

function ContactItem({
  data: { id, name, lastName, email, phone },
  deleteHandler,
}) {
  return (
    <li className={styles.item}>
      <p>
        {name} {lastName}
      </p>
      <p>
        <span></span> {email}
      </p>
      <p>
        <span></span> {phone}
      </p>
      <p>
        <button
          onClick={() => {
            deleteHandler(id);
          }}
        ></button>
      </p>
    </li>
  );
}

export default ContactItem;

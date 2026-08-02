import React from "react";

import styles from "./ContactItem.module.css";

import { FaRegUserCircle } from "react-icons/fa";
import { MdOutlineMailOutline } from "react-icons/md";
import { MdOutlineLocalPhone } from "react-icons/md";
import { FaRegTrashAlt } from "react-icons/fa";
import { FaRegEdit } from "react-icons/fa";

function ContactItem({
  data: { id, name, lastName, email, phone },
  deleteHandler,
  editHandler,
}) {
  return (
    <li className={styles.item}>
      <p>
        <span>
          <FaRegUserCircle />
        </span>
        {name} {lastName}
      </p>
      <p>
        <span>
          <MdOutlineMailOutline />
        </span>
        {email}
      </p>
      <p>
        <span>
          <MdOutlineLocalPhone />
        </span>
        {phone}
      </p>
      <p>
        <button
          onClick={() => {
            deleteHandler(id);
          }}
        >
          <FaRegTrashAlt />
        </button>
      </p>
      <p>
        <button>
          <FaRegEdit />
        </button>
      </p>
    </li>
  );
}

export default ContactItem;

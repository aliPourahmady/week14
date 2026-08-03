import React from "react";

import styles from "./ContactItem.module.css";

import { FaRegUserCircle } from "react-icons/fa";
import { MdOutlineMailOutline } from "react-icons/md";
import { MdOutlineLocalPhone } from "react-icons/md";
import { FaRegTrashAlt } from "react-icons/fa";
import { FaRegEdit } from "react-icons/fa";

function ContactItem({
  data,
  deleteHandler,
  editHandler,
  selected,
  selecteHandler,
}) {
  const { id, name, lastName, email, phone } = data;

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
        <button
          onClick={() => {
            editHandler(data);
          }}
        >
          <FaRegEdit />
        </button>
      </p>
      <input
        type="checkbox"
        checked={selected.includes(id)}
        onChange={() => selecteHandler(id)}
      />
    </li>
  );
}

export default ContactItem;

import css from "./Contact.module.css";
import { LuUser } from "react-icons/lu";
import { FiPhone } from "react-icons/fi";
import { RiDeleteBin6Line } from "react-icons/ri";
import { useDispatch } from "react-redux";
import { deleteContact } from "../../redux/contactsOps";

export default function Contact({ contact }) {
  const dispatch = useDispatch();
  const handleDelete = () => {
    dispatch(deleteContact(contact.id));
  };
  return (
    <div className={css.contactWrapper}>
      <div className={css.innerContent}>
        <p className={css.contentInfo}>
          <LuUser />
          {contact.name}
        </p>
        <p className={css.contentInfo}>
          <FiPhone />
          {contact.number}
        </p>
      </div>

      <button className={css.deleteBtn} onClick={handleDelete}>
        <RiDeleteBin6Line />
        Delete
      </button>
    </div>
  );
}

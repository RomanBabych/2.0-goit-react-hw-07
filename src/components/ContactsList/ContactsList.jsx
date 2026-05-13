import css from "./ContactsList.module.css";
import { selectVisibleContacts } from "../../redux/contactsSlice";
import Contact from "../Contact/Contact";
import { useSelector } from "react-redux";

export default function ContactsList() {
  const visibleContacts = useSelector(selectVisibleContacts);
  return (
    <ul className={css.contactsList}>
      {visibleContacts.map((contact) => {
        return (
          <li key={contact.id}>
            <Contact contact={contact} />
          </li>
        );
      })}
    </ul>
  );
}

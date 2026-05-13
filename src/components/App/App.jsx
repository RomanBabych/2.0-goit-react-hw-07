import ContactForm from "../ContactForm/ContactForm";
import css from "./App.module.css";
import { useEffect } from "react";
import { useDispatch } from "react-redux";
import { fetchContacts } from "../../redux/contactsOps";
import ContactsList from "../ContactsList/ContactsList";
import Loader from "../Loader/Loader";
import { useSelector } from "react-redux";
import { selectError, selectLoading } from "../../redux/contactsSlice";
import ContactsFilter from "../ContactsFilter/ContactsFilter";
import ErrorMessage from "../ErrorMessage/ErrorMessage";

export default function App() {
  const dispatch = useDispatch();
  const isLoading = useSelector(selectLoading);
  const error = useSelector(selectError);

  useEffect(() => {
    dispatch(fetchContacts());
  }, [dispatch]);

  return (
    <div className={css.container}>
      <ContactForm />
      <ContactsFilter />
      <ContactsList />
      {isLoading && <Loader />}
      {error && <ErrorMessage error={error} />}
    </div>
  );
}

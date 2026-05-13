import css from "./ContactForm.module.css";
import { Formik, Form, Field } from "formik";
import { useId } from "react";
import { LuUserPlus } from "react-icons/lu";
import { useDispatch } from "react-redux";
import { addContact } from "../../redux/contactsOps";

export default function ContactForm() {
  const nameId = useId();
  const numberId = useId();
  const dispatch = useDispatch();

  const handleSubmit = (values, actions) => {
    dispatch(addContact(values));
    actions.resetForm();
  };
  return (
    <Formik
      initialValues={{
        name: "",
        number: "",
      }}
      onSubmit={handleSubmit}
    >
      <Form className={css.form}>
        <label htmlFor="">
          <b>Full name</b>
          <Field
            type="text"
            id={nameId}
            name="name"
            placeholder="type full name..."
            autocomplete="off"
            required
          />
        </label>
        <label htmlFor="">
          <b>Phone number</b>
          <Field
            type="number"
            id={numberId}
            name="number"
            placeholder="type phone number..."
            autocomplete="off"
            required
          />
        </label>
        <button type="submit">
          <LuUserPlus />
          Add contact
        </button>
      </Form>
    </Formik>
  );
}

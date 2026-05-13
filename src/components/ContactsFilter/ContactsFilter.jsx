import css from "./ContactsFilter.module.css";
import { useId } from "react";
import { useDispatch, useSelector } from "react-redux";
import { changeTextFilter, selectTextFilter } from "../../redux/filtersSlice";

export default function ContactsFilter() {
  const dispatch = useDispatch();
  const filterId = useId();
  const textFilterValue = useSelector(selectTextFilter);

  const handleChange = (e) => {
    dispatch(changeTextFilter(e.target.value));
  };
  return (
    <form className={css.form}>
      <label htmlFor={filterId}>
        <b>Filter contacts by name</b>
        <input
          type="text"
          id={filterId}
          autocomplete="off"
          value={textFilterValue}
          onChange={handleChange}
        />
      </label>
    </form>
  );
}

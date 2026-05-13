import css from "./ErrorMessage.module.css";
import { MdError } from "react-icons/md";

export default function ErrorMessage({ error }) {
  return (
    <div className={css.errorWrapper}>
      <p>
        <MdError />
        {`Something went wrong: ${error}. Please, reload page or try again later.`}
      </p>
    </div>
  );
}

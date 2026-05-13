import css from "./Loader.module.css";

import { RotatingLines } from "react-loader-spinner";

export default function Loader() {
  return (
    <div className={css.loaderWrapper}>
      <RotatingLines width={30} height={30} color="orange" />
    </div>
  );
}

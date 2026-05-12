import { Infromation } from "../Information/Information";
import { Field } from "../Field/Field";
import { ResetGameButton } from "../ResetGameButton/ResetGameButton";
import styles from "./GameLayout.module.scss";

export const GameLayout = ({ currentPlayer, isGameEnded, isDraw, field, winInd }) => {
  return (
    <>
      <div className={styles["game-contaner"]}>
        <Infromation currentPlayer={currentPlayer} isDraw={isDraw} isGameEnded={isGameEnded} />
        <Field field={field} isGameEnded={isGameEnded} winInd={winInd} />
        {isGameEnded || isDraw ? <ResetGameButton /> : null}
      </div>
    </>
  );
};

import { ResetGameButtonLayout } from "./ResetGameButtonLayout";
import { store } from "../../../store/store";
import { resetGame } from "../../../store/actions";

export const ResetGameButton = () => {
  const handleResetGame = () => {
    store.dispatch(resetGame());
  };

  return <ResetGameButtonLayout handleResetGame={handleResetGame} />;
};

import { GameLayout } from "./GameLayout";

export const Game = ({ state }) => {
  return (
    <GameLayout
      currentPlayer={state.currentPlayer}
      isGameEnded={state.isGameEnded}
      isDraw={state.isDraw}
      field={state.field}
      winInd={state.winInd}
    />
  );
};

import { FieldLayout } from "./FieldLayout";
import { store } from "../../../store/store";
import { makeMove } from "../../../store/actions";

export const Field = ({ field, isGameEnded, winInd }) => {
  const handleGameClick = (ind) => {
    store.dispatch(makeMove(ind));
  };

  return <FieldLayout field={field} handleGameClick={handleGameClick} isGameEnded={isGameEnded} winInd={winInd} />;
};

import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "./index.css";
import { Game } from "./features/tic-tac-toe/Game/Game.jsx";
import { store } from "./store/store.js";

const root = createRoot(document.getElementById("root"));

const render = () => {
  const state = store.getState();
  root.render(
    <StrictMode>
      <Game state={state} />
    </StrictMode>,
  );
};

store.subscribe(render);
render();

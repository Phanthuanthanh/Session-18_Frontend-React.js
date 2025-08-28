import { useReducer } from "react";
type State = {
  value: string;
};

type Action = { type: "change"; payload: string };

function reducer(state: State, action: Action): State {
  switch (action.type) {
    case "change":
      return { value: action.payload };
        default:
      return state;
  }
}

export default function InputText() {
  const [state, dispatch] = useReducer(reducer, { value: "Phan Thuận Thành" });

  return (
    <div>
      <h1>{state.value}</h1>
      <input
        type="text"
        value={state.value}
        onChange={(e) =>
          dispatch({ type: "change", payload: e.target.value })
        }
        style={{ padding: "6px", border: "1px solid #000" }}
      />
    </div>
  );
}

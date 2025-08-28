import { useReducer } from "react";

type Action = { type: "change"; payload: string };
type State = { gender: string };

function reducer(state: State, action: Action): State {
  switch (action.type) {
    case "change":
      return { ...state, gender: action.payload };
    default:
      return state;
  }
}

export default function InputRadio() {
  const [state, dispatch] = useReducer(reducer, { gender: "" });
  const genders = ["Nam", "Nữ", "Khác"];

  return (
    <div>
      <div>
        {genders.map((g) => (
          <label key={g}>
            <input
              type="radio"
              name="gender"
              value={g}
              checked={state.gender === g}
              onChange={(e) =>
                dispatch({ type: "change", payload: e.target.value })
              }
            />
            {g}
          </label>
        ))}
      </div>
      <div>
        <strong>Giới tính đang chọn: </strong>
        {state.gender || "Chưa chọn"}
      </div>
    </div>
  );
}

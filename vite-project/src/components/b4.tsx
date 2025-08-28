import{ useState, useCallback } from "react";

export default function ColorPicker() {
  const [color, setColor] = useState("while"); 
  const handleChangeColor = useCallback((e: React.ChangeEvent<HTMLInputElement>) => {
    setColor(e.target.value);
  }, []);

  return (
    <div>
      <input
        type="color"
        value={color}
        onChange={handleChangeColor}
      />
      <p>Màu hiển thị:</p>
      <div
        style={{
          width: "150px",
          height: "60px",
          backgroundColor: color,
          border: "1px solid black",
        }}
      ></div>
    </div>
  );
}

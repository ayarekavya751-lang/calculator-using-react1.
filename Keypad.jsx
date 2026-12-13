import Button from "./Button.jsx";
import "./Keypad.css";

function Keypad({ onNumber, onDecimal, onOperator, onEquals, onClear, onDelete }) {
  return (
    <div className="keypad">
      <Button label="C" extraClass="control wide" onClick={onClear} />
      <Button label="DEL" extraClass="control" onClick={onDelete} />
      <Button label="÷" extraClass="operator" onClick={() => onOperator("÷")} />

      <Button label="7" extraClass="" onClick={() => onNumber("7")} />
      <Button label="8" extraClass="" onClick={() => onNumber("8")} />
      <Button label="9" extraClass="" onClick={() => onNumber("9")} />
      <Button label="×" extraClass="operator" onClick={() => onOperator("×")} />

      <Button label="4" extraClass="" onClick={() => onNumber("4")} />
      <Button label="5" extraClass="" onClick={() => onNumber("5")} />
      <Button label="6" extraClass="" onClick={() => onNumber("6")} />
      <Button label="-" extraClass="operator" onClick={() => onOperator("-")} />

      <Button label="1" extraClass="" onClick={() => onNumber("1")} />
      <Button label="2" extraClass="" onClick={() => onNumber("2")} />
      <Button label="3" extraClass="" onClick={() => onNumber("3")} />
      <Button label="+" extraClass="operator" onClick={() => onOperator("+")} />

      <Button label="0" extraClass="wide" onClick={() => onNumber("0")} />
      <Button label="." extraClass="" onClick={onDecimal} />
      <Button label="=" extraClass="equals" onClick={onEquals} />
    </div>
  );
}

export default Keypad;

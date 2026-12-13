import { useState } from "react";
import Display from "./components/Display.jsx";
import Keypad from "./components/Keypad.jsx";
import { computeResult, DIVIDE_ERROR } from "./utils/calculator.js";
import "./App.css";

function App() {
  const [current, setCurrent] = useState("0"); // number on the main display
  const [previous, setPrevious] = useState(""); // first number of the calculation
  const [operator, setOperator] = useState(""); // + - × ÷
  const [history, setHistory] = useState(""); // top line, e.g. "45 + 5 ="
  const [waitingForNext, setWaitingForNext] = useState(false); // true right after an operator is pressed
  const [justCalculated, setJustCalculated] = useState(false); // true right after = is pressed

  // Start everything again (used by C and after an error)
  function resetAll() {
    setCurrent("0");
    setPrevious("");
    setOperator("");
    setHistory("");
    setWaitingForNext(false);
    setJustCalculated(false);
  }

  function handleNumber(digit) {
    // After an error or after "=", a new number overwrites everything
    if (current === DIVIDE_ERROR || justCalculated) {
      setCurrent(digit);
      setPrevious("");
      setOperator("");
      setHistory("");
      setJustCalculated(false);
      setWaitingForNext(false);
      return;
    }
    // After an operator, start typing the second number
    if (waitingForNext) {
      setCurrent(digit);
      setWaitingForNext(false);
      return;
    }
    // Replace the starting 0, otherwise add the digit at the end
    if (current === "0") {
      setCurrent(digit);
    } else {
      setCurrent(current + digit);
    }
  }

  function handleDecimal() {
    if (current === DIVIDE_ERROR || justCalculated) {
      setCurrent("0.");
      setPrevious("");
      setOperator("");
      setHistory("");
      setJustCalculated(false);
      setWaitingForNext(false);
      return;
    }
    if (waitingForNext) {
      setCurrent("0.");
      setWaitingForNext(false);
      return;
    }
    // Prevent two decimal points in one number
    if (current.includes(".")) {
      return;
    }
    setCurrent(current + ".");
  }

  function handleOperator(op) {
    if (current === DIVIDE_ERROR) {
      return;
    }

    // User pressed an operator twice: just change the operator
    if (waitingForNext && operator !== "") {
      setOperator(op);
      setHistory(previous + " " + op);
      return;
    }

    // Chained operation: 45 + 5 + -> calculate 50 right away
    if (operator !== "" && !justCalculated) {
      const result = computeResult(previous, current, operator);
      if (result === DIVIDE_ERROR) {
        setCurrent(DIVIDE_ERROR);
        setPrevious("");
        setOperator("");
        setHistory("");
        setWaitingForNext(false);
        return;
      }
      setCurrent(result);
      setPrevious(result);
      setOperator(op);
      setHistory(result + " " + op);
      setWaitingForNext(true);
      return;
    }

    // First operator, or continuing from a result after "="
    setPrevious(current);
    setOperator(op);
    setHistory(current + " " + op);
    setWaitingForNext(true);
    setJustCalculated(false);
  }

  function handleEquals() {
    // Nothing to calculate yet
    if (operator === "" || waitingForNext) {
      return;
    }
    const result = computeResult(previous, current, operator);
    if (result === DIVIDE_ERROR) {
      setCurrent(DIVIDE_ERROR);
      setPrevious("");
      setOperator("");
      setHistory("");
      return;
    }
    setHistory(previous + " " + operator + " " + current + " =");
    setCurrent(result);
    setPrevious("");
    setOperator("");
    setJustCalculated(true);
  }

  function handleDelete() {
    if (current === DIVIDE_ERROR) {
      resetAll();
      return;
    }
    // Do nothing on a finished result
    if (justCalculated) {
      return;
    }
    // Right after an operator: delete the operator
    if (waitingForNext && operator !== "") {
      setOperator("");
      setPrevious("");
      setHistory("");
      setWaitingForNext(false);
      return;
    }
    // Otherwise delete the last digit
    const shorter = current.slice(0, -1);
    if (shorter === "" || shorter === "-") {
      setCurrent("0");
    } else {
      setCurrent(shorter);
    }
  }

  return (
    <div className="calculator">
      <h1 className="title">Calculator</h1>
      <Display history={history} value={current} />
      <Keypad
        onNumber={handleNumber}
        onDecimal={handleDecimal}
        onOperator={handleOperator}
        onEquals={handleEquals}
        onClear={resetAll}
        onDelete={handleDelete}
      />
    </div>
  );
}

export default App;

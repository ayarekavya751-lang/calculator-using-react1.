import "./Button.css";

function Button({ label, extraClass, onClick }) {
  return (
    <button className={"button " + extraClass} onClick={onClick}>
      {label}
    </button>
  );
}

export default Button;

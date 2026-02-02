function CustomButton({label, clickHandler}) {

  
  return <button onClick={clickHandler}>{label}</button>;
}

export default CustomButton;
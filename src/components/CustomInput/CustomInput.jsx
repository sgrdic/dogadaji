import CustomButton from "../CustomButton";

function CustomInput({
  value,
  label,
  handleChange,
  handleClick,
  buttonLabel,
  hasButton = false,
  type = "text",
}) {
  return (
    <>
      <label>{label}</label>
      <input
        value={value}
        onChange={(e) => handleChange(e)}
        type={type}
      ></input>

      {hasButton && (
        <CustomButton
          label={buttonLabel}
          clickHandler={handleClick}
        ></CustomButton>
      )}
    </>
  );
}

export default CustomInput;
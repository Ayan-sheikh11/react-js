import React from "react";

const Button = ({ text, color, bgColor }) => {
  console.log(color, bgColor);

  return (
    <div className="text-center mt-12">
      <button
        className={`
          ${color ? color : "text-white"}
          ${bgColor ? bgColor : "bg-blue-700"} 
          active:scale-95  font-semibold py-2.5 px-5 rounded-md transition`}
      >
        {text}
      </button>
    </div>
  );
};

export default Button;

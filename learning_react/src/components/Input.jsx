import React, { useEffect, useState } from "react";

const Input = () => {
  const [name, setName] = useState("");

 useEffect(()=>{
  console.log("Function Run hoa !");
  
 })
 useEffect(()=>{
  console.log("Dosra Function Run hoa !");
  
 })

  return (
    <>
      <div className="m-auto w-100">
        <input
          className="pl-10 m-auto w-100 border border-dark-300 mt-50"
          value={name}
          onChange={(dfhdsbh)=> setName(dfhdsbh.target.value)}
          placeholder="Enter Your Name"
        />
      <h2>{name}</h2>


      </div>

    </>
  );
};

export default Input;








// UseEffect  me (()=>{})    Har Martaba Run hoga kuch bhi click karo.
// UseEffect  me (()=>{},[]) First Time jab page load hoga to lye run hoga.
// UseEffect  me (()=>{},[dependencies])  Jab use State update hoga tab ye run hoga.

// Search Engine Optimization
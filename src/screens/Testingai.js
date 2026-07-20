import axios from "axios";
import React, { useContext, useEffect } from "react";
import AppContext from "../context/AppContext";

const Testingai = () => {
    const {baseUrl} = useContext(AppContext);
  
    const textGeneratingCall = () => {
    axios.post(`https://milkyway.btsportfolio2026.com/backend/public/api/customer/chat/textGenerate`).then((response)=>{
        console.log(response.data)
    }).catch((error)=>{
        console.log(error);
    });
    
  };

  useEffect(() => {
    textGeneratingCall();
  }, []);

  return <h1>HELLO</h1>;
};

export default Testingai;

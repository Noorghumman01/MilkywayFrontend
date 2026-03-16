import React, { useContext, useState } from 'react';
import AppContext from '../context/AppContext';
import axios from 'axios';

const SliderApis = () => {
    const {baseUrl} = useContext(AppContext);
    const fetchAllSliderImages = () => {
        axios.get(`${baseUrl}/slider`).then (response => {}).catch((error)=>{console.error(error)});
    };
    return (
        <>
        </>
    );
};

export default SliderApis;
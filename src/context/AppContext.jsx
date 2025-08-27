<<<<<<< HEAD
import { createContext } from "react";

export const AppContext=createContext()
const AppContextProvider=(props)=>{
    const currency='$'
    const calculateAge=(dob)=>{
const today=new Date()
const birthDate=new Date(dob)
let age=today.getFullYear() -birthDate.getFullYear()
return age
    }
     const month=['','Jan','Feb','March','Apr','May','jun','jul','Aug','Sep','Oct','Nov','Dec']
      
      const slotDateFormat=(slotDate)=>{
        const  dateArray=slotDate.split('_')
        return dateArray[0]+''+months[Number(dateArray[1])]+''+dateArray[2]
    
      }
    const value={
        calculateAge,slotDateFormat,
        currency

    }
    return  (
=======
import { createContext, useEffect } from "react";
import {doctors} from "../assets/assets"
import axios from 'axios'
import { useState } from "react";
import {toast} from 'react-toastify'
export const AppContext=createContext()
const AppContextProvider=(props)=>{
    const currencySymbol="$"
    const backendUrl=import.meta.env.VITE_BACKEND_URL
    const [doctors,setDoctors]=useState([])
    const [token,setToken]=useState(localStorage.getItem('token')?localStorage.getItem('token'):false)
    const [userData,setUserData]=useState(false)

    const getDoctorsData=async () => {
        try {
            const {data}=await axios.get(backendUrl +'/api/doctor/list')
            if(data.success){
setDoctors(data.doctors)
            } else {
                toast.error(data.message)
            }
            
        } catch (error) {
            console.log(error)
            toast.error(error.message)
        }
    } 
    const loadUserProfileDta=async ()=>{
        try {
            const {data}=await axios.get(backendUrl+'/api/user/get-profile',{headers:{token}})
            if(data.success){
                setUserData(data.userData)
            } else {
                toast.error(data.message)
            }
        } catch (error) {
           console.log(error)
            toast.error(error.message)
        } 
        }
    
    const value={
        doctors,getDoctorsData,currencySymbol,token,setToken,backendUrl,userData,setUserData,
        loadUserProfileDta
    }
    useEffect(()=>{
        getDoctorsData()
    },[])
    useEffect(()=>{
        if(token){
            loadUserProfileDta()
        } else{
            setUserData(false)
        }
    },[token])
    return (
>>>>>>> bd5e746 (add fronted)
        <AppContext.Provider value={value}>
            {props.children}
        </AppContext.Provider>
    )
}
<<<<<<< HEAD
export default AppContextProvider
=======

export default AppContextProvider;
>>>>>>> bd5e746 (add fronted)

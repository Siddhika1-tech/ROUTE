import React from 'react'
import { useNavigate } from 'react-router-dom';

export default function Navbar() {
 const navigate=useNavigate();
 function navigateTo(path){
    navigate(`${path}`)
 } 
 const navStyles={
        background:'navy',
        padding:'15px 20px',
        display:'flex',
        alignItems:'center',
        gap:'30px',
        boxshadow:'0 2px 4px aqua'
    };
    const logoStyles={
        color:'white',
        fontSize:'1.5em',
        fontWeight:'bolder',
        marginRight:'auto',
    };
    return (
    <div className="nav" style={navStyles}>
        <h1 style={logoStyles}>WAYFARIS</h1>
        <ul>
        <li  onClick={()=>{navigateTo('/home')}}>HOME</li>
        <li  onClick={()=>{navigateTo('/about')}}>ABOUT</li>
        <li  onClick={()=>{navigateTo('/explore')}}>EXPLORE</li>
        <li  onClick={()=>{navigateTo('/contact')}}>CONTACT</li>
        <li  onClick={()=>{navigateTo('/book')}}>BOOK</li>
      </ul>
    </div>
  )
}

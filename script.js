"use strict";

{
function showHeader(){
    console.log("Header");
}

// Function Expressions
const showUsers=async()=>{
    try{
    const res= await fetch("https://jsonplaceholder.typicode.com/users");
    const users = await res.json();
    console.log(users);
} catch (err){
        console.log("Something went wrong");
        console.log("Error log " + err);
    }
}

// Function declarations

// async function showUsers(){
//     try{
//     const res= await fetch("https://jsonplaceholder.typicode.com/users");
//     const users = await res.json();
//     console.log(users);
// } catch (err){
//         console.log("Something went wrong");
//         console.log("Error log " + err);
//     }
// }

function showFooter(){
    console.log("Footer");
}

    showHeader();
    showUsers();
    showFooter();
}
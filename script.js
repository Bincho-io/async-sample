"use strict";

{
function showHeader(){
    console.log("Header");
}

async function showUsers(){
    const res= await fetch("https://jsonplaceholder.typicode.com/users");
    const users = await res.json();
    console.log(users);
}

function showFooter(){
    console.log("Footer");
}

    showHeader();
    showUsers();
    showFooter();
}
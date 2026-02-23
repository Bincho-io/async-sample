"use strict";

{
function showHeader(){
    console.log("Header");
}

async function showUsers(){
    const res= await fetch("https://jsonplaceholder.typicode.com/users");
    console.log(res);
}

function showFooter(){
    console.log("Footer");
}

    showHeader();
    showUsers();
    showFooter();
}
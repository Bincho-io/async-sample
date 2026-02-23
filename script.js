"use strict";

{
function showHeader(){
    console.log("Header");
}

function showUsers(){
    const res= fetch("https://jsonplaceholder.typicode.com/users");
    console.log(res);
}

function showFooter(){
    console.log("Footer");
}

    showHeader();
    showUsers();
    showFooter();
}
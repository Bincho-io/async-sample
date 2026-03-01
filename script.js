"use strict";

{
    function showHeader() {
        console.log("Header");
    }

    // Function Expressions
    // 関数式

    const showUsers = async () => {
        try {
            const res = await fetch("https://jsonplaceholder.typicode.com/users");

            if (res.status !== 200) {
                throw new Error("Cannot fetch the data");
            }

            const users = await res.json();

        // HTML display
        const userList = document.querySelector("#userList");
        for (const user of users) {
            userList.innerHTML += `<li>${user.name}<br>${user.username}<br>${user.email}</li>`;
        }

        } catch (err) {
            console.log("Something went wrong");
            console.log("Error log ", err);
        }
    }

    // Function declarations
    // 関数宣言

    // async function showUsers(){
    //     try{
    //     const res= await fetch("https://jsonplaceholder.typicode.com/users");

    //         if (res.status !== 200) {
    //             throw new Error("Cannot fetch the data");
    //         }

    //     const users = await res.json();

    //     // HTML display
    //     const userList = document.querySelector("#userList");
    //     for (const user of users) {
    //         userList.innerHTML += `<li>${user.name}<br>${user.username}<br>${user.email}</li>`;
    //     }

    // } catch (err){
    //         console.log("Something went wrong");
    //         console.log("Error log " + err);
    //     }
    // }

    function showFooter() {
        console.log("Footer");
    }

    showHeader();
    showUsers();
    showFooter();
}
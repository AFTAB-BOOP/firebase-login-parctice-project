import { auth } from "./firebase.js";

 import { createUserWithEmailAndPassword } from "https://www.gstatic.com/firebasejs/12.7.0/firebase-auth.js";


let email = document.getElementById("email");
let pass = document.getElementById("pass");
let btn = document.getElementById("btn");


btn.addEventListener("click", async ()=> {

try{
    let myuser = await createUserWithEmailAndPassword(
        auth,
        email.value,
        pass.value

    );
    // console.log(myuser.user)
    
} catch(e) {
    // console.log(e.message)
    alert(e.message)
}

    
});


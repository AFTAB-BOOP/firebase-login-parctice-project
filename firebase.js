




  import { initializeApp } from "https://www.gstatic.com/firebasejs/12.7.0/firebase-app.js";

  import { getAuth } from "https://www.gstatic.com/firebasejs/12.7.0/firebase-auth.js";

  
  



  const firebaseConfig = {
    apiKey: "AIzaSyDEgDjNXbQK1FE0ZiGTpIHLJzZOsZNZNgo",
    authDomain: "my-first-web-project-parctice.firebaseapp.com",
    projectId: "my-first-web-project-parctice",
    storageBucket: "my-first-web-project-parctice.firebasestorage.app",
    messagingSenderId: "677582360128",
    appId: "1:677582360128:web:d15ccd38df14d1c83159a5",
    measurementId: "G-B2SD57DMPP"
  };

  const app = initializeApp(firebaseConfig);

  export const auth = getAuth(app)




  





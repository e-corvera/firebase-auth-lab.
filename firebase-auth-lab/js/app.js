import { initializeApp } from "https://www.gstatic.com/firebasejs/12.14.0/firebase-app.js";

import {
    getAuth,
    createUserWithEmailAndPassword,
    signInWithEmailAndPassword,
    onAuthStateChanged,
    signOut
} from "https://www.gstatic.com/firebasejs/12.14.0/firebase-auth.js";   

const firebaseConfig = {
    apiKey: "AIzaSyCa86RIUsr7hxATSMoPZhnw4edIkgADyDY",
    authDomain: "lab-auth-web.firebaseapp.com",
    projectId: "lab-auth-web",
    storageBucket: "lab-auth-web.firebasestorage.app",
    messagingSenderId: "605093194804",
    appId: "1:605093194804:web:2a89ab8849495beac3ae61",
    measurementId: "G-MK7LF6KWZL"
  };
  // Inicializar Firebase
const app = initializeApp(firebaseConfig);
const auth = getAuth(app);

// Verificar conexión
console.log("Firebase conectado correctamente");
console.log(app);

// Formulario de registro
const formRegistro = document.getElementById("form-registro");

if (formRegistro) {
    formRegistro.addEventListener("submit", async (event) => {
        event.preventDefault();

        const email = document.getElementById("email-registro").value;
        const password = document.getElementById("password-registro").value;

        try {
            const userCredential = await createUserWithEmailAndPassword(auth, email, password);

            alert("Usuario registrado correctamente");

            console.log("Usuario creado:", userCredential.user);

            window.location.href = "index.html";

        } catch (error) {
            console.error("Error al registrar usuario:", error.message);
            alert("Error al registrar usuario: " + error.message);
        }
    });
}
// Conexion Form Login
const formLogin = document.getElementById("form-login");

if (formLogin) {
    formLogin.addEventListener("submit", async (event) => {
        event.preventDefault();

        const email = document.getElementById("email-login").value;

        const password = document.getElementById("password-login").value;

        try {
            const userCredential =
                await signInWithEmailAndPassword(
                    auth,
                    email,
                    password
                );

            console.log(
                "Usuario autenticado:",
                userCredential.user
            );

            alert("Inicio de sesión exitoso");

            window.location.href = "dashboard.html";

        } catch (error) {

            console.error(error);

            alert(
                "Correo electrónico o contraseña incorrectos"
            );
        }
    });
}
// Private
const usuarioInfo = document.getElementById("usuario-info");

if (usuarioInfo) {
    onAuthStateChanged(auth, (user) => {
        if (user) {
            usuarioInfo.textContent =
                "Bienvenido: " + user.email;
        } else {
            window.location.href = "index.html";
        }
    });
}
// Logout
const btnLogout = document.getElementById("btn-logout");

if (btnLogout) {
    btnLogout.addEventListener("click", async () => {
        try {
            await signOut(auth);
            alert("Sesión cerrada correctamente");
            window.location.href = "index.html";
        } catch (error) {
            console.error(error);
            alert("Error al cerrar sesión");
        }
    });
}
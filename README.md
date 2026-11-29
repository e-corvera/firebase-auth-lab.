Laboratorio 1: Autenticación con Firebase

Información del proyecto

Nombre del proyecto: Firebase Auth Lab
Práctica: Laboratorio 1 - Autenticación con Firebase
Estudiante: Estefanny Abigail Corvera Lopez
Institución: Escuela Superior de Innovacion y Tecnologia

Descripción del proyecto

Este proyecto consiste en desarrollar un sistema de autenticación de usuarios utilizando Firebase Authentication, HTML, CSS y JavaScript.

La aplicación permite registrar usuarios mediante correo electrónico y contraseña, iniciar sesión, mantener sesiones activas, proteger páginas privadas y cerrar sesión de forma segura.

Objetivos

- Implementar el registro de usuarios con correo electrónico y contraseña.
- Desarrollar un formulario de inicio de sesión.
- Gestionar el estado de autenticación mediante Firebase.
- Proteger el acceso al panel privado.
- Implementar el cierre de sesión.

Tecnologías utilizadas

- HTML5
- CSS3
- JavaScript ES Modules
- Firebase Authentication
- Visual Studio Code
- Live Server

Funcionalidades implementadas

- [x] Registro de usuarios.
- [x] Inicio de sesión.
- [x] Gestión de sesiones.
- [x] Protección de páginas privadas.
- [x] Visualización del correo electrónico del usuario.
- [x] Cierre de sesión.

Estructura del proyecto

firebase-auth-lab/

├── capturas/

│   ├── 01-registro.png

│   ├── 02-usuario-firebase.png

│   ├── 03-inicio-sesion.png

│   ├── 04-panel-privado.png

│   ├── 05-cierre-sesion.png

│   └── 06-proteccion-panel.png

├── css/

│   └── styles.css

├── js/

│   └── app.js

├── dashboard.html

├── index.html

├── registro.html

└── README.md

Evidencias del funcionamiento

1. Registro de usuario

![Registro de usuario](./capturas/01%20resistro%20usuario.png)

2. Usuario registrado en Firebase

![Usuario registrado en Firebase](./capturas/02%20usuario%20firebase.png)

3. Inicio de sesión

![Inicio de sesión](./capturas/03%20inicio%20sesion.png)

4. Inicio de sesión exitoso

![Inicio de sesión exitoso](./capturas/04%20inicio%20de%20sesion%20exitosa.png)

5. Panel privado

![Panel privado](./capturas/05%20panel%20privado.png)

6. Cierre de sesión

![Cierre de sesión](./capturas/06%20cierre%20sesion.png)

Aprendizajes obtenidos

Durante el desarrollo de este laboratorio se aprendió a integrar Firebase Authentication con JavaScript, registrar usuarios, validar credenciales, gestionar sesiones mediante "onAuthStateChanged" y proteger páginas privadas.

También se practicó la organización de archivos de un proyecto web y el uso de GitHub para publicar y documentar el código fuente.

Observaciones

Las funcionalidades fueron probadas en el navegador mediante Live Server. Se verificó el registro de usuarios, el inicio de sesión, la visualización del panel privado, el cierre de sesión y la redirección al intentar acceder al panel sin una sesión activa.

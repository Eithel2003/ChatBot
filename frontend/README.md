# Chat Bot 
## Autor
    Eithel Nuñez Alvarado
## Tecnologías: 
    React, Vite, Node.js, Express 

### Descripción general
Este proyecto consiste en el desarrollo de una Chat Bot conversacional web, tiene que ser capaz de como mínimo responder 10 consultas realizadas por el usuario en este caso, se tienen 12 consultas del cual el chat bot se tiene entrenado para una especie de servicio al cliente. Todo esto es de manera web.
La solución fue diseñada bajo una arquitectura cliente-servidor, separando claramente el frontend (React-Vite) del backend (Node.js - Express), siguiendo las buenas prácticas de desarrollo web moderno. Sus conjuntos de intent (Intentos de palabras que son accionadores de texto), estás palabras se encuentran almacenados en archivos JSON, donde se puede escalar de una mejor manera o entrenarlo con mucho más vocabulario por medio de ese archivo JSON, solo es de seguir la estructura que se ve acabo en dicho archivo. 

### Objetivos del proyecto
-Desarrollar un chatbot funcional accesible desde un navegador web.
-Permitir al bot responder al menos 10 consultas diferentes.
-Implementar persistencia de las consultas en un repositorio externo.
-Utilizar servicios web REST para la comunicación entre componentes.
-Aplicar principios de seguridad y buenas prácticas HTTP.
-Presentar una interfaz visual moderna, ligera y profesional.

### Arquitectura
Se divide en tres capas principales
Navegador Web

Frontend - React
    HTTP (REST)
Backend - Node.js / Express 

Repositorio de datos (JSON) 

### Entrenamiento del Chat Bot
La estructura es la siguiente: 
[
  {
    "intent": "saludo",
    "keywords": ["hola", "buenas", "hey"],
    "response": "¡Hola! ¿En qué puedo ayudarte?"
  }
]
-Tenemos el intent donde colocaremos lo que significara este intento por así decirlo en este caso esta parte de intent sera saludo
-Los keywords son todas aquellas palabra o frases que queremos que nuestro chat bot reconozca y sean claves para que active la respuesta
-El response son es esa respuesta apenas capte esa palabra clave que nosotros le asignamos


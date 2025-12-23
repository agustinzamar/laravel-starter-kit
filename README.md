# 📊 FeedLot - Data Processing & Visualization

FeedLot is a modern web application built with **Laravel 12**, **PHP 8.3**, **React**, **Inertia.js**, and **Tailwind CSS**. It is designed to process, manage, and visualize data related to feedlot operations. The app enables users to upload, analyze, and view feedlot data, providing insights and tools for efficient management.

---

## 🛠️ Requisitos

- PHP ^8.3
- Node.js ^22
- MySQL 8+ (o SQLite para desarrollo)
- Composer ^2.5.5

---

## ⚙️ Stack Tecnológico

| Capa            | Tecnología                          |
|-----------------|-------------------------------------|
| Backend         | Laravel 12, PHP 8.4                 |
| Frontend        | React 19, Inertia.js                |
| Estilos         | Tailwind CSS 4                      |
| Gestión de Roles| Laratrust                           |
| Gestor de Paquetes | Composer, NPM                    |
| Base de Datos   | MySQL / SQLite (desarrollo)         |

---

### 🚀 Instalación

1. Copia el archivo .env.example a un nuevo archivo llamado .env
2. Ejecuta el comando `composer install`
3. Ejecuta el comando `npm install`
4. Ejecuta el comando `php artisan key:generate`
5. Ejecuta el comando `php artisan storage:link`
6. Configura los datos del usuario Administrador en el archivo .env usando las variables `ADMIN_EMAIL` y `ADMIN_PASSWORD`
7. Los siguientes 2 pasos nos permiten conectarnos a una base de datos SQLite local. Para usar una base de datos diferente, modifica
   las siguientes variables en el archivo .env con los datos correspondientes:
    - DB_CONNECTION
    - DB_HOST
    - DB_PORT
    - DB_DATABASE
    - DB_USERNAME
    - DB_PASSWORD
8. Ejecuta el comando `php artisan migrate --seed`. Este comando preguntará si queremos crear una nueva base de datos; debemos
   responder que sí.
9. Aparecerá un nuevo archivo `database/database.sqlite` en la carpeta raíz del proyecto. La base de datos del proyecto estará
   contenida allí.
10. Ejecuta el comando `composer run dev` para iniciar el servidor y el compilador de assets simultáneamente
11. Abre el navegador en la URL `http://localhost:8000`.

---

### ✉️ Configuración de Email

Por defecto, los correos se enviarán utilizando el mailer `log`, lo que significa que cuando se envía un correo, su contenido plano se puede
ver en el archivo `laravel.log` o en el archivo de registro configurado si se ha modificado la configuración.

Para probar los diseños de correo, puedes usar un servicio como Mailtrap. Para usar este servicio, necesitas crear una cuenta en
su sitio web y configurar los siguientes datos en el archivo .env:

- MAIL_MAILER=
- MAIL_HOST=
- MAIL_PORT=
- MAIL_USERNAME=
- MAIL_PASSWORD=

Puedes encontrar toda esta información en el sitio web de Mailtrap, en "My Inbox" y luego "Integrations". En el menú desplegable,
selecciona Laravel 9+ y copia los datos en el archivo .env.

Además de Mailtrap, existen otras alternativas para enviar correos, como Mailgun, Sendgrid, etc. Cualquiera de estas opciones
puede ser utilizada.

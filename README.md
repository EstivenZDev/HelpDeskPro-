# 🎫 Ticket Management and Support System
## https://helpdeskpro.nevzi.tech/

A complete incident tracking system (Help Desk) built with **Next.js**. This application enables seamless interaction between customers and support agents, facilitating the creation, management and resolution of tickets through a role-based workflow and real-time email notifications.

## 🚀 General Description

The system is designed to manage the entire lifecycle of a support ticket. It has secure authentication and intelligent role-based redirection (Client vs. Agent).

### Main Features

* **Authentication & Roles:**
    * **Secure Login:** Access via credentials.
    * **Role-Based Redirection:** Agents are directed to the management Dashboard, while clients access their ticket creation and viewing panel.
* **Ticket Management (Agents):**
    * View of all existing tickets.
    * Status changes: `Open` 🟢, `In Progress` 🟡, `Closed` 🔴.
    * Ability to reply directly within the ticket thread.
* **Interaction (Clients):**
    * Creation of new tickets.
    * Interaction via comments in the ticket thread.
    * *Restriction:* Comments cannot be added if the ticket is `Closed`.
* **Notification System (Nodemailer):**
    * 📩 **New Ticket:** Agents are notified when a client creates a ticket.
    * 📩 **New Reply:** The client is notified when an agent comments on their ticket.
    * 📩 **Ticket Closed:** The client is notified when an agent changes the ticket status to closed.
* **Component Architecture:**
    * Use of reusable components such as `Card` (main container), `Button`, `BadgeStatus`, `Modal`, and `BadgePriority` for a consistent UI.

## 🛠️ Tech Stack

* **Core:** [Next.js](https://nextjs.org/) (React)
* **Database:** [MongoDB](https://www.mongodb.com/) con [Mongoose](https://mongoosejs.com/)
* **Authentication:** [NextAuth.js](https://next-auth.js.org/)
* **Notification:** [Nodemailer](https://nodemailer.com/)
* **HTTP Client:** [Axios](https://axios-http.com/)
* **Icons:** [Lucide-react](https://lucide.dev/)
* **Styles:** CSS Modules / Tailwind (según tu configuración).

---

## 📋 Prerequisites

Before starting, make sure you have the following installed:

1.  [Node.js](https://nodejs.org/) (v16 or higher).
2.  An active account and database on [MongoDB Atlas](https://www.mongodb.com/cloud/atlas) (or a local instance).
3.  Credentials for an SMTP service (e.g., Gmail).

---

## ⚙️ Installation and Configuration

Follow these steps to run the project locally:

### 1. Clone the repository

```bash
git clone https://github.com/EstivenZDev/HelpDeskPro-.git
cd nombre-del-proyecto
npm install
```

### 2. Create a .env file in the root of the project and add the following keys. It is crucial for the connection to the database and the operation of the mail.


### 3. Run the following command to install dependencies
```bash
npm run dev
```
---

---
### System operation

```bash
Agent:
estivenzapata20986@gmail.com
pepito123

Client:
exmyn7375@gmail.com
estiven123
```

### Dashboard for Agent
![Agent dashboard](public/dashboardagent.png)


### Managment ticket
![Ticket managment](public/gestionticket.png)


### Comments
![Comments](public/ejemplocomentarios.png)


---

## 👨‍💻 Coder data

* **Name:** Estiven Zapata Muñoz
* **Clan:** Gosling
* **Email:** estivenzapata20986@gmail.com
* **Document:** 1011396325




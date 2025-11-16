TaskLink – TypeScript Full-Stack Application
Overview

This project is a full-stack task management application built to strengthen my skills in TypeScript, REST API development, and front-end engineering. My goal was to design software that demonstrates strong typing, modular organization, API routing, DOM manipulation, and client–server communication — all core skills for a modern software engineer.

TaskLink includes a TypeScript-powered API for creating, updating, and organizing tasks, along with a polished front-end that interacts with the server in real time. Building this project helped me understand how TypeScript improves reliability, how REST endpoints communicate, and how to structure scalable full-stack applications.

Software Demo Video

[(I will add the link after the video is recorded.)]https://youtu.be/6TLLQB17dY4
Software Demo Video

Added Features

TaskLink includes several enhancements beyond a basic CRUD task manager to demonstrate deeper TypeScript usage and richer full-stack interaction.

1. Real-Time Server Status Panel

The client can request live server information using a dedicated endpoint.
Displayed values include:

Server uptime

Total number of tasks

Number of completed tasks

This status panel dynamically updates using TypeScript fetch logic.

2. Task Completion with Dynamic UI Updating

Each task includes a checkbox that:

Sends a PUT request to update completion status

Crosses out completed tasks

Applies dimmed styling

Updates instantly without page refresh

This highlights strong DOM manipulation through TypeScript.

3. Polished User Interface and Styling

The interface uses:

Clean layout

Soft shadows

Modern typography

Clear status section formatting

A consistent color palette

Everything was built using HTML, CSS, and TypeScript.

4. Organized TypeScript Server Architecture

The server is structured into separate modules for clarity and scalability:

models/ – Task interface

data/ – In-memory data storage

controllers/ – Logic for each endpoint

routes/ – API structure

app.ts – Server initialization

This follows professional backend structuring practices.

5. Recursion Demonstration

The server uses a recursive function to calculate the number of completed tasks.
This demonstrates algorithmic design using TypeScript functions.

6. Fully Typed REST API

All endpoints use strict TypeScript typing for:

Requests

Responses

Route parameters

Task objects

This ensures consistency and reliability throughout the API.

Development Environment

I used the following tools and technologies to build this application:

TypeScript for both client and server logic

Node.js and Express to build the REST API

ts-node-dev for automatic server reloading

Live Server for running the front-end interface

Visual Studio Code as the primary development environment

npm for managing dependencies

On the client side, TypeScript controls DOM behavior and performs fetch calls to the server.
On the backend, Express manages routing and TypeScript ensures strong typing and safer code.
# Integrative Weather Lab

**Name:** Ronjan Carl B. Enriquez
**Section:** E019

A browser-based weather dashboard that fetches live data from the Open-Meteo REST API.

## Post-Lab Analysis

### 1. Control Flow Analysis

- **fetch()** is an API (a Web API built into the browser). My code decides when to call it.
- **CSS styling:** I used plain CSS, which is a stylesheet language, so it is neither a library nor a framework.
- **Open-Meteo** is a web API (a REST service). My code sends the request, and the server only responds.

My code controls the execution flow in all these cases. A library is also called by my code. A framework is different because it calls my code (inversion of control).

### 2. Statelessness in REST

The GET request is stateless because the server does not need to remember any earlier request to answer it. Each request must carry everything needed: the endpoint URL, latitude, longitude, and the current_weather=true parameter.

### 3. Version Control Hygiene

A feature branch keeps unfinished or broken code away from main, so main stays stable for everyone. A Pull Request lets teammates review the changes and catch bugs or conflicts before merging. It also leaves a record of what changed and why.

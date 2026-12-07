
first web app (mySite)
Hosted in github
Deployed in Render

+ Portfolio website.
+ Express server that stores visitor messages in a PostgreSQL database.

Cards info: title description, engine, platform published in, time it took, language, genres

# Todo
- [ ] Add sound for git commit js animation

---

## Walkthrough
Visitor open site -> 
Express serve index.html -> 
browser load style.css, script.js, fonts and images -> 
message submited, script.js send message to server.js, that saves it into the  PostgreSQL `messages` table through the connection pool in db.js.

Server.js import db.js


## Commands  to write:
+ INSERT: add a new row
==INSERT INTO public.messages (message) VALUES ('Hello from DBeaver!');

+ UPDATE: change an existing row
==UPDATE public.messages SET message = 'edited text' WHERE id = 5;

+ DELETE: remove a row
==DELETE FROM public.messages WHERE id = 5;


## Command to read:
==🟡SELECT * FROM public.messages ORDER BY created_at DESC;
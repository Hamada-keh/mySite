
first web app (mySite)
Deployed in Render

+ Portfolio website.
+ Express server that stores visitor messages in a PostgreSQL database.

Cards info: title description, engine, platform published in, time it took, language, genres



---
## How it works
server.js -> loads settings from .env, sets up Express, and imports config/db.js.
db.js -> creates a PostgreSQL connection pool(imported from the pg library), which server.js uses to run database queries.
Express -> serve index.html.
browser -> load style.css, script.js(handles the form), fonts and images.
message submited -> script.js send message to server.js.
server.js -> checks the message, then uses the pool from db.js to insert it into PostgreSQL.
Server responds -> script.js shows whether sending succeeded and clears the text box on success.
schema.sql -> creates the messages table. it isn’t automatically run when the server starts.


---
## Commands  to write:
+ INSERT: add a new row
==INSERT INTO public.messages (message) VALUES ('newMessage');

+ UPDATE: change an existing row
==UPDATE public.messages SET message = 'edited text' WHERE id = 5;

+ DELETE: remove a row
==DELETE FROM public.messages WHERE id = 5;

## Command to read:
==SELECT * FROM public.messages ORDER BY created_at DESC;


---
# Todo
- [ ] Add sound for (git commit js animation)
- [ ] check if there is sesnsitive info in repo, then make it public

# Student Management Dashboard

## Steps to install dependencies and run the project

1. Open a terminal in the project folder.

2. Go to the backend folder and install Express and CORS:

   ```bash
   cd backend
   npm install
   ```

3. Start the backend server:

   ```bash
   npm start
   ```

   The backend runs at `http://localhost:3000`. Keep this terminal open.

4. Open a second terminal in the project folder and start the frontend:

   ```bash
   cd frontend
   python -m http.server 5500
   ```

5. Open `http://localhost:5500` in your browser. `http://127.0.0.1:5500` also works.

6. To stop the project, press `Ctrl + C` in both terminals.

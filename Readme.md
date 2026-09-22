# TODO

A full-stack TODO application with a React frontend and backend API.

## Project Structure

```text
TODO/
├── FrontEnd/    # React frontend
├── backend/     # Backend API
└── README.md
```

## Requirements

- Node.js 18 or later
- npm
- Git

## Installation

Clone the repository:

```bash
git clone https://github.com/vallarasu-s/TODO.git
cd TODO
```

### Backend

```bash
cd backend
npm install
```

Create a `.env` file in the `backend` folder and add the required environment variables.

Start the backend:

```bash
npm start
```

### Frontend

Open another terminal:

```bash
cd FrontEnd
npm install
npm run dev
```

Open the URL shown in the terminal.

## Environment Variables

Do not commit `.env` files. Use `.env.example` to document required variables.

Example:

```env
PORT=5000
DATABASE_URL=your_database_url
```

## Git

The project ignores:

- Environment files
- `node_modules`
- Logs
- Build output
- Temporary files

## License

This project is for learning and personal use.
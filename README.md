# MindSummarizer

A modern, minimalist note-taking application built with React (Vite), Tailwind CSS, and Node.js/Express.

## Features

- **Sleek Sidebar**: Collapsible side menu with search functionality
- **Note Management**: Create, read, update, and delete notes
- **Modern UI**: Clean, minimalist design using Tailwind CSS
- **Responsive**: Works on desktop and mobile devices
- **Real-time Updates**: Instant synchronization between client and server

## Tech Stack

### Client
- React 18
- Vite
- Tailwind CSS
- Lucide React Icons

### Server
- Node.js
- Express.js
- CORS support

## Project Structure

```
MindSummarizer/
├── client/                 # React frontend
│   ├── src/
│   │   ├── components/
│   │   │   ├── Sidebar.jsx
│   │   │   └── NoteEditor.jsx
│   │   ├── App.jsx
│   │   ├── main.jsx
│   │   └── index.css
│   ├── package.json
│   ├── tailwind.config.js
│   └── postcss.config.js
├── server/                 # Express backend
│   ├── server.js
│   └── package.json
└── README.md
```

## Getting Started

### Prerequisites
- Node.js (v14 or higher)
- npm

### Installation

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd MindSummarizer
   ```

2. **Install server dependencies**
   ```bash
   cd server
   npm install
   ```

3. **Install client dependencies**
   ```bash
   cd ../client
   npm install
   ```

### Running the Application

1. **Start the server** (in the `server` directory)
   ```bash
   npm start
   ```
   The server will run on `http://localhost:3001`

2. **Start the client** (in the `client` directory)
   ```bash
   npm run dev
   ```
   The client will run on `http://localhost:5173`

## API Endpoints

### Notes
- `GET /api/notes` - Get all notes
- `GET /api/notes/:id` - Get a specific note
- `POST /api/notes` - Create a new note
- `PUT /api/notes/:id` - Update a note
- `DELETE /api/notes/:id` - Delete a note

## Usage

1. Open the application in your browser
2. Use the sidebar to navigate through notes
3. Click "New Note" to create a note
4. Click on any note to view and edit it
5. Use the search bar to filter notes
6. Collapse the sidebar for more writing space

## Development

### Client Development
```bash
cd client
npm run dev
```

### Server Development
```bash
cd server
npm run dev  # Uses nodemon for auto-restart
```

## Future Enhancements

- [ ] User authentication
- [ ] Note categories/tags
- [ ] Rich text editor
- [ ] Dark mode toggle
- [ ] Export notes (PDF, Markdown)
- [ ] Real-time collaboration
- [ ] Cloud storage integration
- [ ] Mobile app

## Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Add tests if applicable
5. Submit a pull request

## License

This project is licensed under the MIT License.

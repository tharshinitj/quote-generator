# Quote Generator with History

A modern web application that fetches random inspirational quotes from an external API and maintains a searchable history of all quotes saved to a local SQLite database.

## 🎯 Features

- **Random Quote Fetching**: Retrieves quotes from the [Quotable API](https://api.quotable.io/)
- **Database History**: Automatically saves all fetched quotes to SQLite
- **Search Functionality**: Search through your quote history
- **Share Quotes**: Share quotes on Twitter/X
- **Copy to Clipboard**: Easily copy quotes for sharing
- **Statistics**: Track total quotes in your collection
- **Responsive Design**: Works on desktop, tablet, and mobile devices
- **Beautiful UI**: Modern gradient design with smooth animations

## 🏗️ Project Structure

```
quote-generator/
├── server.js              # Express backend server
├── package.json           # Node.js dependencies
├── quotes.db             # SQLite database (auto-created)
├── public/
│   ├── index.html        # Main HTML file
│   ├── styles.css        # Styling
│   └── script.js         # Client-side JavaScript
└── README.md             # This file
```

## 🛠️ Tech Stack

**Backend:**
- Node.js
- Express.js
- SQLite3
- Axios (for HTTP requests)
- CORS

**Frontend:**
- HTML5
- CSS3 (with Flexbox & Grid)
- Vanilla JavaScript (ES6+)

**External API:**
- [Quotable API](https://api.quotable.io/) - Free quotes API, no authentication required

## 📦 Installation

### Prerequisites
- Node.js (v14 or higher)
- npm (comes with Node.js)

### Setup Steps

1. **Clone or navigate to the project directory:**
   ```bash
   cd quote-generator
   ```

2. **Install dependencies:**
   ```bash
   npm install
   ```

3. **Start the server:**
   ```bash
   npm start
   ```

   For development with auto-reload:
   ```bash
   npm run dev
   ```

4. **Open your browser:**
   Navigate to `http://localhost:5000`

## 🚀 Usage

1. **Get a Quote**: Click the "Get New Quote" button to fetch a random quote
2. **View History**: Go to the "History" tab to see all previously fetched quotes
3. **Search Quotes**: Use the search box to filter quotes by text or author
4. **Share**: Click "Share Quote" to tweet the current quote
5. **Copy**: Click "Copy Quote" to copy to your clipboard
6. **Delete**: Remove individual quotes from history
7. **Clear All**: Clear entire quote history (with confirmation)

## 📡 API Endpoints

### Get Random Quote
```
GET /api/quote
```
Fetches a random quote from the external API and saves it to the database.

**Response:**
```json
{
  "success": true,
  "quote": {
    "id": 1,
    "text": "The only way to do great work is to love what you do.",
    "author": "Steve Jobs"
  }
}
```

### Get Quote History
```
GET /api/history?limit=50
```
Retrieves saved quotes from the database.

**Response:**
```json
{
  "success": true,
  "history": [
    {
      "id": 1,
      "text": "The only way to do great work is to love what you do.",
      "author": "Steve Jobs",
      "category": "random",
      "fetched_at": "2026-05-29T10:30:00.000Z"
    }
  ]
}
```

### Get Statistics
```
GET /api/stats
```
Returns statistics about the quote collection.

**Response:**
```json
{
  "success": true,
  "stats": {
    "totalQuotes": 42
  }
}
```

### Delete a Quote
```
DELETE /api/quote/:id
```
Removes a specific quote from the database.

**Response:**
```json
{
  "success": true,
  "message": "Quote deleted successfully",
  "changes": 1
}
```

### Clear All History
```
POST /api/clear-history
```
Removes all quotes from the database.

**Response:**
```json
{
  "success": true,
  "message": "History cleared successfully",
  "deletedCount": 42
}
```

## 🗄️ Database Schema

### Quotes Table
```sql
CREATE TABLE quotes (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  text TEXT NOT NULL,
  author TEXT,
  category TEXT,
  fetched_at DATETIME DEFAULT CURRENT_TIMESTAMP
);
```

**Fields:**
- `id`: Unique identifier
- `text`: Full quote text
- `author`: Quote author
- `category`: Category of the quote (default: "random")
- `fetched_at`: Timestamp of when the quote was fetched

## 🎨 UI Components

### Quote Display Section
- Central quote box with gradient background
- Author attribution
- Action buttons (Get Quote, Share, Copy)
- Statistics display

### History Section
- Search functionality
- Filterable quote list
- Individual delete buttons
- Clear all history option
- Relative time display (e.g., "5 minutes ago")

### About Section
- Feature overview
- API endpoint documentation
- Technology stack information

## 🔄 Data Flow

```
1. User clicks "Get Quote" button
   ↓
2. Frontend sends GET request to /api/quote
   ↓
3. Backend fetches from Quotable API
   ↓
4. Backend saves quote to SQLite database
   ↓
5. Response sent back to frontend
   ↓
6. Frontend displays quote and updates history
```

## 🎯 Learning Outcomes

This project demonstrates:

1. **API Integration**: 
   - Making HTTP requests to external APIs
   - Handling async operations
   - Error handling and retries

2. **Database Management**:
   - SQLite database setup and queries
   - Data persistence
   - CRUD operations

3. **Backend Development**:
   - Express.js server setup
   - RESTful API design
   - CORS and middleware configuration

4. **Frontend Development**:
   - DOM manipulation
   - Event handling
   - Asynchronous JavaScript (Fetch API)
   - CSS animations and styling

5. **Full-Stack Integration**:
   - Client-server communication
   - JSON data exchange
   - Error handling across layers

## 🐛 Troubleshooting

### Port Already in Use
If port 5000 is already in use:
```bash
# Change the port in server.js or use environment variable
PORT=3001 npm start
```

### Database Lock Errors
SQLite may lock if multiple instances are running. Stop the server and delete `quotes.db` to reset:
```bash
rm quotes.db
npm start
```

### API Not Responding
Check if the Quotable API is accessible:
```bash
curl https://api.quotable.io/random
```

### CORS Issues
Ensure the frontend is accessing `http://localhost:5000` (not a different domain)

## 📝 Future Enhancements

- [ ] User authentication
- [ ] Export quotes to CSV/PDF
- [ ] Quote categories/filtering
- [ ] Favorite quotes feature
- [ ] Dark mode toggle
- [ ] Multi-language support
- [ ] Advanced search with filters
- [ ] Quote rating system
- [ ] Daily quote email digest
- [ ] Mobile app (React Native)

## 📄 License

This project is open source and available for educational purposes.

## 🤝 Contributing

Feel free to fork, modify, and improve this project!

## 📞 Support

For issues or questions:
1. Check the troubleshooting section
2. Review the API documentation
3. Examine browser console for errors

---

**Happy Quote Hunting!** ✨📚

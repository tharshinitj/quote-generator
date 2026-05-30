# Quick Start Guide

## 🚀 Get Started in 3 Steps

### Step 1: Install Dependencies
```bash
npm install
```

### Step 2: Start the Server
```bash
npm start
```

You'll see output like:
```
Quote Generator API running on http://localhost:5000
Connected to SQLite database
Quotes table ready
```

### Step 3: Open in Browser
Navigate to: `http://localhost:5000`

---

## ✅ What You'll See

1. **Quote Display Section** - Shows the current quote with author
2. **Action Buttons** - Get Quote, Share, Copy options
3. **Statistics** - Total quotes fetched
4. **History Tab** - View all previously fetched quotes
5. **Search** - Filter quotes by text or author
6. **About Tab** - Learn about the application

---

## 🎮 Try These Actions

1. Click **"Get New Quote"** to fetch a random quote
2. Click **"Copy Quote"** to copy it to your clipboard
3. Click **"Share Quote"** to tweet it
4. Go to **History tab** to see all fetched quotes
5. Use the **search box** to find quotes
6. Click **Delete** on any quote to remove it
7. Click **Clear All History** to start fresh

---

## 📊 Understanding the Database

The app automatically creates a `quotes.db` file in the root directory. This SQLite database stores:
- Quote text
- Author name
- Fetch timestamp
- Category

To inspect the database:
```bash
sqlite3 quotes.db
> SELECT * FROM quotes;
```

---

## 🔧 Customization

### Change Port
Edit `server.js` line where `PORT` is defined, or use:
```bash
PORT=3001 npm start
```

### Change Quote Source
Edit the `QUOTE_API_URL` in `server.js` to use a different quotes API

### Add More Database Fields
Edit the `CREATE TABLE` statement in `initializeDatabase()` function

---

## 📱 API Usage Examples

### Fetch a Quote
```javascript
fetch('http://localhost:5000/api/quote')
  .then(res => res.json())
  .then(data => console.log(data.quote.text))
```

### Get History
```javascript
fetch('http://localhost:5000/api/history')
  .then(res => res.json())
  .then(data => console.log(data.history))
```

### Get Statistics
```javascript
fetch('http://localhost:5000/api/stats')
  .then(res => res.json())
  .then(data => console.log(data.stats.totalQuotes))
```

---

## 🆘 Troubleshooting

### "Cannot find module 'express'"
Solution: Run `npm install`

### "Port 5000 is already in use"
Solution: Use different port: `PORT=3001 npm start`

### "Blank page appears"
- Open browser console (F12)
- Check for errors
- Ensure server is running (you should see the startup message)

### No quotes showing up
- Check server terminal for errors
- Verify internet connection (API call is needed)
- Check browser console for network errors

---

## 📚 Learning Resources

- [Express.js Guide](https://expressjs.com/)
- [SQLite3 Node.js](https://github.com/mapbox/node-sqlite3)
- [Quotable API Documentation](https://github.com/lukePeavey/quotable)
- [Fetch API MDN](https://developer.mozilla.org/en-US/docs/Web/API/Fetch_API)

---

## ✨ What You'll Learn

By exploring this project, you'll understand:
- How to build REST APIs with Express
- Database operations with SQLite
- API integration and data fetching
- Frontend-backend communication
- Full-stack development workflow

Happy coding! 🎉

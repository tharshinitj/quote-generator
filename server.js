const express = require('express');
const sqlite3 = require('sqlite3').verbose();
const cors = require('cors');
const axios = require('axios');
const path = require('path');

const app = express();
const PORT = process.env.PORT || 5000;

// Middleware
app.use(cors());
app.use(express.json());
app.use(express.static('public'));

// Database setup
const db = new sqlite3.Database('./quotes.db', (err) => {
  if (err) {
    console.error('Error opening database:', err);
  } else {
    console.log('Connected to SQLite database');
    initializeDatabase();
  }
});

// Initialize database tables
function initializeDatabase() {
  db.run(`
    CREATE TABLE IF NOT EXISTS quotes (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      text TEXT NOT NULL,
      author TEXT,
      category TEXT,
      fetched_at DATETIME DEFAULT CURRENT_TIMESTAMP
    )
  `, (err) => {
    if (err) {
      console.error('Error creating quotes table:', err);
    } else {
      console.log('Quotes table ready');
    }
  });
}

// External API - Using quotable.io API (free, no auth required)
const QUOTE_API_URL = 'https://api.quotable.io/random';

// Routes

// Get a random quote from external API and save to history
app.get('/api/quote', async (req, res) => {
  try {
    // Fetch from external API
    const response = await axios.get(QUOTE_API_URL);
    const { content: text, author } = response.data;

    // Save to database
    db.run(
      'INSERT INTO quotes (text, author, category) VALUES (?, ?, ?)',
      [text, author, 'random'],
      function(err) {
        if (err) {
          console.error('Error saving quote to database:', err);
          // Still return the quote even if database save fails
          return res.json({
            success: true,
            quote: { text, author, id: null },
            message: 'Quote fetched but database save failed'
          });
        }
        res.json({
          success: true,
          quote: { text, author, id: this.lastID }
        });
      }
    );
  } catch (error) {
    console.error('Error fetching quote:', error.message);
    res.status(500).json({
      success: false,
      error: 'Failed to fetch quote',
      message: error.message
    });
  }
});

// Get quote history
app.get('/api/history', (req, res) => {
  const limit = req.query.limit || 50;
  db.all(
    'SELECT id, text, author, category, fetched_at FROM quotes ORDER BY id DESC LIMIT ?',
    [limit],
    (err, rows) => {
      if (err) {
        console.error('Error fetching history:', err);
        return res.status(500).json({
          success: false,
          error: 'Failed to fetch history'
        });
      }
      res.json({
        success: true,
        history: rows || []
      });
    }
  );
});

// Get quote statistics
app.get('/api/stats', (req, res) => {
  db.get(
    'SELECT COUNT(*) as total FROM quotes',
    (err, row) => {
      if (err) {
        console.error('Error fetching stats:', err);
        return res.status(500).json({
          success: false,
          error: 'Failed to fetch statistics'
        });
      }
      res.json({
        success: true,
        stats: {
          totalQuotes: row.total
        }
      });
    }
  );
});

// Delete a quote from history
app.delete('/api/quote/:id', (req, res) => {
  const { id } = req.params;
  db.run(
    'DELETE FROM quotes WHERE id = ?',
    [id],
    function(err) {
      if (err) {
        console.error('Error deleting quote:', err);
        return res.status(500).json({
          success: false,
          error: 'Failed to delete quote'
        });
      }
      res.json({
        success: true,
        message: 'Quote deleted successfully',
        changes: this.changes
      });
    }
  );
});

// Clear all history
app.post('/api/clear-history', (req, res) => {
  db.run(
    'DELETE FROM quotes',
    function(err) {
      if (err) {
        console.error('Error clearing history:', err);
        return res.status(500).json({
          success: false,
          error: 'Failed to clear history'
        });
      }
      res.json({
        success: true,
        message: 'History cleared successfully',
        deletedCount: this.changes
      });
    }
  );
});

// Health check
app.get('/api/health', (req, res) => {
  res.json({ status: 'Server is running' });
});

// Start server
app.listen(PORT, () => {
  console.log(`Quote Generator API running on http://localhost:${PORT}`);
});

import sqlite3

# Database file name
DB_NAME = "parcels.db"

def create_database():
    # Connect to SQLite database (creates file if it doesn't exist)
    conn = sqlite3.connect(DB_NAME)
    cursor = conn.cursor()

    # Create parcels table
    cursor.execute("""
    CREATE TABLE IF NOT EXISTS parcels (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        tracking_number TEXT UNIQUE NOT NULL,
        sender TEXT NOT NULL,
        receiver TEXT NOT NULL,
        status TEXT NOT NULL,
        last_location TEXT,
        expected_delivery TEXT
    )
    """)

    conn.commit()
    conn.close()
    print(f"Database '{DB_NAME}' and table 'parcels' created successfully!")

if __name__ == "__main__":
    create_database()

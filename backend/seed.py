"""npm run seed: reset the database to the sample data."""

from app.db import db_path, make_engine, reset_db

if __name__ == "__main__":
    reset_db(make_engine())
    print(f"Database reset to the sample data: {db_path()}")

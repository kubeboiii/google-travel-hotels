from app.database import SessionLocal
from app.seed.run import seed_database


def main() -> None:
    db = SessionLocal()
    try:
        seed_database(db)
        print("Database seeded successfully.")
    finally:
        db.close()


if __name__ == "__main__":
    main()

import mysql.connector
from werkzeug.security import generate_password_hash

conn = mysql.connector.connect(
    host="localhost",
    user="root",
    password="",
    database="CAV"
)

cursor = conn.cursor()

password_hash = generate_password_hash("admin123")

cursor.execute(
    """
    INSERT INTO admins (full_name, email, password_hash, role)
    VALUES (%s, %s, %s, %s)
    """,
    ("CAV Admin", "admin@cav.com", password_hash, "admin")
)

conn.commit()
cursor.close()
conn.close()

print("Admin created successfully.")
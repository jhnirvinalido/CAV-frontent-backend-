from flask import Flask, request, jsonify
from flask_cors import CORS
import mysql.connector
from mysql.connector import Error, IntegrityError
from werkzeug.security import generate_password_hash, check_password_hash
from bookings import booking_bp

app = Flask(__name__)
CORS(app)

app.register_blueprint(booking_bp)

DB_CONFIG = {
    "host": "localhost",
    "user": "root",
    "password": "",
    "database": "CAV",
}


def get_db_connection():
    return mysql.connector.connect(**DB_CONFIG)


@app.route("/", methods=["GET"])
def home():
    return jsonify({
        "success": True,
        "message": "CAV Python backend is running"
    }), 200


@app.route("/signup", methods=["POST"])
def signup():
    conn = None
    cursor = None

    try:
        data = request.get_json()

        full_name = data.get("full_name", "").strip()
        email = data.get("email", "").strip()
        phone_number = data.get("phone_number", "").strip()
        date_of_birth = data.get("date_of_birth", "").strip()
        password = data.get("password", "")
        confirm_password = data.get("confirm_password", "")

        if not full_name or not email or not password or not confirm_password:
            return jsonify({
                "success": False,
                "message": "Full name, email, password, and confirm password are required."
            }), 400

        if password != confirm_password:
            return jsonify({
                "success": False,
                "message": "Passwords do not match."
            }), 400

        if len(password) < 6:
            return jsonify({
                "success": False,
                "message": "Password must be at least 6 characters."
            }), 400

        password_hash = generate_password_hash(password)

        conn = get_db_connection()
        cursor = conn.cursor()

        sql = """
            INSERT INTO customers 
            (full_name, email, phone_number, date_of_birth, password_hash)
            VALUES (%s, %s, %s, %s, %s)
        """

        cursor.execute(
            sql,
            (
                full_name,
                email,
                phone_number if phone_number else None,
                date_of_birth if date_of_birth else None,
                password_hash,
            )
        )

        conn.commit()

        return jsonify({
            "success": True,
            "message": "Signup successful. You can now login."
        }), 201

    except IntegrityError:
        return jsonify({
            "success": False,
            "message": "Email already exists."
        }), 409

    except Error as e:
        return jsonify({
            "success": False,
            "message": f"Database error: {str(e)}"
        }), 500

    finally:
        if cursor:
            cursor.close()

        if conn and conn.is_connected():
            conn.close()


@app.route("/login", methods=["POST"])
def login():
    conn = None
    cursor = None

    try:
        data = request.get_json()

        email = data.get("email", "").strip()
        password = data.get("password", "")

        if not email or not password:
            return jsonify({
                "success": False,
                "message": "Email and password are required."
            }), 400

        conn = get_db_connection()
        cursor = conn.cursor(dictionary=True)

        sql = """
            SELECT 
                user_id,
                full_name,
                email,
                phone_number,
                date_of_birth,
                password_hash
            FROM customers
            WHERE email = %s
            LIMIT 1
        """

        cursor.execute(sql, (email,))
        user = cursor.fetchone()

        if not user:
            return jsonify({
                "success": False,
                "message": "Account not found."
            }), 404

        if not check_password_hash(user["password_hash"], password):
            return jsonify({
                "success": False,
                "message": "Wrong password."
            }), 401

        return jsonify({
            "success": True,
            "message": "Login successful.",
            "user": {
                "user_id": user["user_id"],
                "full_name": user["full_name"],
                "email": user["email"],
                "phone_number": user["phone_number"],
                "date_of_birth": str(user["date_of_birth"]) if user["date_of_birth"] else None,
            }
        }), 200

    except Error as e:
        return jsonify({
            "success": False,
            "message": f"Database error: {str(e)}"
        }), 500

    finally:
        if cursor:
            cursor.close()

        if conn and conn.is_connected():
            conn.close()


@app.route("/customer/update-profile/<int:user_id>", methods=["PUT"])
def update_customer_profile(user_id):
    conn = None
    cursor = None

    try:
        data = request.get_json()

        full_name = data.get("full_name", "").strip()
        email = data.get("email", "").strip()
        phone_number = data.get("phone_number", "").strip()
        date_of_birth = data.get("date_of_birth", "").strip()

        if not full_name or not email:
            return jsonify({
                "success": False,
                "message": "Full name and email are required."
            }), 400

        conn = get_db_connection()
        cursor = conn.cursor(dictionary=True)

        cursor.execute(
            """
            SELECT user_id
            FROM customers
            WHERE email = %s AND user_id != %s
            LIMIT 1
            """,
            (email, user_id)
        )

        existing_email = cursor.fetchone()

        if existing_email:
            return jsonify({
                "success": False,
                "message": "Email address is already used by another account."
            }), 409

        cursor.execute(
            """
            UPDATE customers
            SET
                full_name = %s,
                email = %s,
                phone_number = %s,
                date_of_birth = %s
            WHERE user_id = %s
            """,
            (
                full_name,
                email,
                phone_number if phone_number else None,
                date_of_birth if date_of_birth else None,
                user_id,
            )
        )

        conn.commit()

        if cursor.rowcount == 0:
            return jsonify({
                "success": False,
                "message": "Customer not found or no changes made."
            }), 404

        cursor.execute(
            """
            SELECT
                user_id,
                full_name,
                email,
                phone_number,
                date_of_birth,
                created_at
            FROM customers
            WHERE user_id = %s
            LIMIT 1
            """,
            (user_id,)
        )

        updated_user = cursor.fetchone()

        return jsonify({
            "success": True,
            "message": "Profile updated successfully.",
            "user": {
                "user_id": updated_user["user_id"],
                "full_name": updated_user["full_name"],
                "email": updated_user["email"],
                "phone_number": updated_user["phone_number"],
                "date_of_birth": str(updated_user["date_of_birth"]) if updated_user["date_of_birth"] else None,
                "created_at": str(updated_user["created_at"]) if updated_user["created_at"] else None,
            }
        }), 200

    except IntegrityError:
        return jsonify({
            "success": False,
            "message": "Email address is already used by another account."
        }), 409

    except Error as e:
        return jsonify({
            "success": False,
            "message": f"Database error: {str(e)}"
        }), 500

    finally:
        if cursor:
            cursor.close()

        if conn and conn.is_connected():
            conn.close()


@app.route("/customer/update-password/<int:user_id>", methods=["PUT"])
def update_customer_password(user_id):
    conn = None
    cursor = None

    try:
        data = request.get_json()

        current_password = data.get("current_password", "")
        new_password = data.get("new_password", "")
        confirm_password = data.get("confirm_password", "")

        if not current_password or not new_password or not confirm_password:
            return jsonify({
                "success": False,
                "message": "All password fields are required."
            }), 400

        if new_password != confirm_password:
            return jsonify({
                "success": False,
                "message": "New password and confirm password do not match."
            }), 400

        if len(new_password) < 6:
            return jsonify({
                "success": False,
                "message": "New password must be at least 6 characters."
            }), 400

        conn = get_db_connection()
        cursor = conn.cursor(dictionary=True)

        cursor.execute(
            """
            SELECT user_id, password_hash
            FROM customers
            WHERE user_id = %s
            LIMIT 1
            """,
            (user_id,)
        )

        user = cursor.fetchone()

        if not user:
            return jsonify({
                "success": False,
                "message": "Customer not found."
            }), 404

        if not check_password_hash(user["password_hash"], current_password):
            return jsonify({
                "success": False,
                "message": "Current password is incorrect."
            }), 401

        new_password_hash = generate_password_hash(new_password)

        cursor.execute(
            """
            UPDATE customers
            SET password_hash = %s
            WHERE user_id = %s
            """,
            (new_password_hash, user_id)
        )

        conn.commit()

        return jsonify({
            "success": True,
            "message": "Password updated successfully."
        }), 200

    except Error as e:
        return jsonify({
            "success": False,
            "message": f"Database error: {str(e)}"
        }), 500

    finally:
        if cursor:
            cursor.close()

        if conn and conn.is_connected():
            conn.close()
@app.route("/admin/login", methods=["POST"])
def admin_login():
    conn = None
    cursor = None

    try:
        data = request.get_json()

        email = data.get("email", "").strip()
        password = data.get("password", "")

        if not email or not password:
            return jsonify({
                "success": False,
                "message": "Admin email and password are required."
            }), 400

        conn = get_db_connection()
        cursor = conn.cursor(dictionary=True)

        cursor.execute(
            """
            SELECT admin_id, full_name, email, password_hash, role
            FROM admins
            WHERE email = %s
            LIMIT 1
            """,
            (email,)
        )

        admin = cursor.fetchone()

        if not admin:
            return jsonify({
                "success": False,
                "message": "Admin account not found."
            }), 404

        if not check_password_hash(admin["password_hash"], password):
            return jsonify({
                "success": False,
                "message": "Wrong admin password."
            }), 401

        return jsonify({
            "success": True,
            "message": "Admin login successful.",
            "admin": {
                "admin_id": admin["admin_id"],
                "full_name": admin["full_name"],
                "email": admin["email"],
                "role": admin["role"],
            }
        }), 200

    except Error as e:
        return jsonify({
            "success": False,
            "message": f"Database error: {str(e)}"
        }), 500

    finally:
        if cursor:
            cursor.close()

        if conn and conn.is_connected():
            conn.close()
from decimal import Decimal
from datetime import datetime, timedelta, date, time


def convert_value(value):
    if isinstance(value, Decimal):
        return float(value)

    if isinstance(value, (datetime, date, time)):
        return str(value)

    if isinstance(value, timedelta):
        total_seconds = int(value.total_seconds())
        hours = total_seconds // 3600
        minutes = (total_seconds % 3600) // 60
        seconds = total_seconds % 60
        return f"{hours:02d}:{minutes:02d}:{seconds:02d}"

    return value


@app.route("/admin/bookings", methods=["GET"])
def get_admin_bookings():
    conn = None
    cursor = None

    try:
        conn = get_db_connection()
        cursor = conn.cursor(dictionary=True)

        sql = """
            SELECT
                b.booking_id,
                b.customer_id,
                c.full_name AS customer_name,
                c.email AS customer_email,

                b.package_name,
                b.guests,
                b.duration,
                b.package_price,
                b.customer_notes,
                b.booking_date,
                b.booking_time_start,
                b.booking_time_end,
                b.booking_status,
                b.created_at,
                b.updated_at,

                p.payment_id,
                p.payment_method,
                p.downpayment_amount,
                p.balance_amount,
                p.proof_of_payment,
                p.payment_status

            FROM bookings b
            LEFT JOIN customers c
                ON c.user_id = b.customer_id
            LEFT JOIN payments p
                ON p.booking_id = b.booking_id
            ORDER BY b.created_at DESC
        """

        cursor.execute(sql)
        bookings = cursor.fetchall()

        cleaned_bookings = []

        for booking in bookings:
            cleaned_booking = {}

            for key, value in booking.items():
                cleaned_booking[key] = convert_value(value)

            cleaned_bookings.append(cleaned_booking)

        return jsonify({
            "success": True,
            "bookings": cleaned_bookings
        }), 200

    except Error as e:
        return jsonify({
            "success": False,
            "message": f"Database error: {str(e)}"
        }), 500

    finally:
        if cursor:
            cursor.close()

        if conn and conn.is_connected():
            conn.close()
if __name__ == "__main__":
    app.run(debug=True, port=5001)
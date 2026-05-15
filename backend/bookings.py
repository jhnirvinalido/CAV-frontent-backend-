from flask import Blueprint, request, jsonify, send_from_directory
from werkzeug.utils import secure_filename
import mysql.connector
from mysql.connector import Error
from datetime import datetime, timedelta, date, time
from decimal import Decimal
import os
import re
import uuid

booking_bp = Blueprint("booking", __name__)

DB_CONFIG = {
    "host": "localhost",
    "user": "root",
    "password": "",
    "database": "CAV",  # CHANGE this if your database name is different
}

BASE_DIR = os.path.dirname(os.path.abspath(__file__))
UPLOAD_FOLDER = os.path.join(BASE_DIR, "uploads", "payments")
ALLOWED_EXTENSIONS = {"png", "jpg", "jpeg", "webp", "pdf"}


def get_db_connection():
    return mysql.connector.connect(**DB_CONFIG)


def allowed_file(filename):
    if "." not in filename:
        return False

    extension = filename.rsplit(".", 1)[1].lower()
    return extension in ALLOWED_EXTENSIONS


def parse_money(value):
    cleaned = re.sub(r"[^0-9.]", "", str(value))

    if cleaned == "":
        return Decimal("0.00")

    return Decimal(cleaned)


def parse_date(value):
    return datetime.strptime(value, "%Y-%m-%d").date()


def parse_time(value):
    value = str(value).strip().upper()

    for time_format in ["%I:%M %p", "%I:%M%p", "%H:%M:%S", "%H:%M"]:
        try:
            return datetime.strptime(value, time_format).time()
        except ValueError:
            pass

    raise ValueError("Invalid time format")


def duration_to_minutes(duration):
    duration_text = str(duration).lower()
    match = re.search(r"\d+", duration_text)

    if not match:
        return 15

    number = int(match.group())

    if "hour" in duration_text:
        return number * 60

    return number


def save_proof_file(file):
    if not file or file.filename == "":
        return None

    if not allowed_file(file.filename):
        raise ValueError("Invalid file type. Upload image or PDF only.")

    os.makedirs(UPLOAD_FOLDER, exist_ok=True)

    original_name = secure_filename(file.filename)
    filename = f"proof_{uuid.uuid4().hex}_{original_name}"

    file_path = os.path.join(UPLOAD_FOLDER, filename)
    file.save(file_path)

    return filename


@booking_bp.route("/booking/health", methods=["GET"])
def booking_health():
    return jsonify({
        "success": True,
        "message": "Booking backend is running"
    })


@booking_bp.route("/booking/create", methods=["POST"])
def create_booking():
    conn = None
    cursor = None

    try:
        data = request.form
        proof_file = request.files.get("proof_of_payment")

        customer_id = data.get("customer_id")
        package_name = data.get("package_name")
        guests = data.get("guests")
        duration = data.get("duration")
        package_price = data.get("package_price")
        downpayment_amount = data.get("downpayment_amount")
        balance_amount = data.get("balance_amount")
        payment_method = data.get("payment_method", "GCash")
        customer_notes = data.get("customer_notes", "")
        booking_date = data.get("booking_date")
        booking_time_start = data.get("booking_time_start")

        print("===== BOOKING REQUEST RECEIVED =====")
        print("customer_id:", customer_id)
        print("package_name:", package_name)
        print("guests:", guests)
        print("duration:", duration)
        print("package_price:", package_price)
        print("downpayment_amount:", downpayment_amount)
        print("balance_amount:", balance_amount)
        print("payment_method:", payment_method)
        print("customer_notes:", customer_notes)
        print("booking_date:", booking_date)
        print("booking_time_start:", booking_time_start)
        print("proof_file:", proof_file.filename if proof_file else None)

        if not customer_id:
            return jsonify({
                "success": False,
                "message": "Missing customer_id"
            }), 400

        if not package_name:
            return jsonify({
                "success": False,
                "message": "Missing package_name"
            }), 400

        if not booking_date:
            return jsonify({
                "success": False,
                "message": "Missing booking_date"
            }), 400

        if not booking_time_start:
            return jsonify({
                "success": False,
                "message": "Missing booking_time_start"
            }), 400

        parsed_booking_date = parse_date(booking_date)
        parsed_start_time = parse_time(booking_time_start)

        minutes = duration_to_minutes(duration)
        start_datetime = datetime.combine(parsed_booking_date, parsed_start_time)
        end_datetime = start_datetime + timedelta(minutes=minutes)
        parsed_end_time = end_datetime.time()

        package_price_decimal = parse_money(package_price)
        downpayment_decimal = parse_money(downpayment_amount)
        balance_decimal = parse_money(balance_amount)

        proof_filename = save_proof_file(proof_file)

        conn = get_db_connection()
        cursor = conn.cursor(dictionary=True)

        conn.start_transaction()

        cursor.execute(
            "SELECT user_id FROM customers WHERE user_id = %s LIMIT 1",
            (customer_id,)
        )
        customer = cursor.fetchone()

        if not customer:
            conn.rollback()
            return jsonify({
                "success": False,
                "message": f"Customer ID {customer_id} does not exist in customers table"
            }), 404

        booking_sql = """
            INSERT INTO bookings (
                customer_id,
                package_name,
                guests,
                duration,
                package_price,
                customer_notes,
                booking_date,
                booking_time_start,
                booking_time_end,
                booking_status
            )
            VALUES (%s, %s, %s, %s, %s, %s, %s, %s, %s, 'Pending')
        """

        cursor.execute(
            booking_sql,
            (
                customer_id,
                package_name,
                guests,
                duration,
                package_price_decimal,
                customer_notes,
                parsed_booking_date,
                parsed_start_time,
                parsed_end_time,
            )
        )

        booking_id = cursor.lastrowid

        payment_sql = """
            INSERT INTO payments (
                booking_id,
                payment_method,
                package_price,
                downpayment_amount,
                balance_amount,
                proof_of_payment,
                payment_status
            )
            VALUES (%s, %s, %s, %s, %s, %s, 'Pending')
        """

        cursor.execute(
            payment_sql,
            (
                booking_id,
                payment_method,
                package_price_decimal,
                downpayment_decimal,
                balance_decimal,
                proof_filename,
            )
        )

        payment_id = cursor.lastrowid

        conn.commit()

        return jsonify({
            "success": True,
            "message": "Booking saved successfully",
            "booking_id": booking_id,
            "payment_id": payment_id
        }), 201

    except Exception as error:
        print("BOOKING ERROR:", error)

        if conn:
            conn.rollback()

        return jsonify({
            "success": False,
            "message": str(error)
        }), 500

    finally:
        if cursor:
            cursor.close()

        if conn and conn.is_connected():
            conn.close()
        
@booking_bp.route("/booking/customer/<int:customer_id>", methods=["GET"])
def get_customer_bookings(customer_id):
    conn = None
    cursor = None

    try:
        conn = get_db_connection()
        cursor = conn.cursor(dictionary=True)

        cursor.execute(
            """
            SELECT 
                b.booking_id,
                b.customer_id,
                b.package_name,
                b.guests,
                b.duration,
                b.package_price,
                b.customer_notes,
                b.booking_date,
                b.booking_time_start,
                b.booking_time_end,
                b.booking_status,
                b.created_at AS booking_created_at,

                p.payment_id,
                p.payment_method,
                p.downpayment_amount,
                p.balance_amount,
                p.proof_of_payment,
                p.payment_status,
                p.created_at AS payment_created_at
            FROM bookings b
            LEFT JOIN payments p ON b.booking_id = p.booking_id
            WHERE b.customer_id = %s
            ORDER BY b.created_at DESC
            """,
            (customer_id,)
        )

        rows = cursor.fetchall()

        bookings = []

        for row in rows:
            proof_file = row.get("proof_of_payment")

            bookings.append({
                "booking_id": row["booking_id"],
                "customer_id": row["customer_id"],
                "package_name": row["package_name"],
                "guests": row["guests"],
                "duration": row["duration"],
                "package_price": float(row["package_price"] or 0),
                "customer_notes": row["customer_notes"],
                "booking_date": str(row["booking_date"]) if row["booking_date"] else None,
                "booking_time_start": str(row["booking_time_start"]) if row["booking_time_start"] else None,
                "booking_time_end": str(row["booking_time_end"]) if row["booking_time_end"] else None,
                "booking_status": row["booking_status"],
                "booking_created_at": str(row["booking_created_at"]) if row["booking_created_at"] else None,

                "payment_id": row["payment_id"],
                "payment_method": row["payment_method"],
                "downpayment_amount": float(row["downpayment_amount"] or 0),
                "balance_amount": float(row["balance_amount"] or 0),
                "proof_of_payment": proof_file,
                "proof_of_payment_url": f"/uploads/payments/{proof_file}" if proof_file else None,
                "payment_status": row["payment_status"],
                "payment_created_at": str(row["payment_created_at"]) if row["payment_created_at"] else None,
            })

        return jsonify({
            "success": True,
            "customer_id": customer_id,
            "bookings": bookings
        }), 200

    except Exception as error:
        print("GET CUSTOMER BOOKINGS ERROR:", error)

        return jsonify({
            "success": False,
            "message": str(error)
        }), 500

    finally:
        if cursor:
            cursor.close()

        if conn and conn.is_connected():
            conn.close()

def convert_mysql_value(value):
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

@booking_bp.route("/admin/bookings/<int:booking_id>/status", methods=["PUT"])
def update_admin_booking_status(booking_id):
    conn = None
    cursor = None

    try:
        data = request.get_json() or {}

        booking_status = data.get("booking_status")
        payment_status = data.get("payment_status")

        valid_booking_statuses = ["Pending", "Confirmed", "Completed"]
        valid_payment_statuses = ["Pending", "Paid"]

        if not booking_status and not payment_status:
            return jsonify({
                "success": False,
                "message": "No status value provided."
            }), 400

        if booking_status and booking_status not in valid_booking_statuses:
            return jsonify({
                "success": False,
                "message": "Invalid booking status."
            }), 400

        if payment_status and payment_status not in valid_payment_statuses:
            return jsonify({
                "success": False,
                "message": "Invalid payment status."
            }), 400

        conn = get_db_connection()
        cursor = conn.cursor(dictionary=True)

        cursor.execute(
            "SELECT booking_id FROM bookings WHERE booking_id = %s LIMIT 1",
            (booking_id,)
        )

        booking = cursor.fetchone()

        if not booking:
            return jsonify({
                "success": False,
                "message": "Booking record not found."
            }), 404

        if booking_status:
            cursor.execute(
                """
                UPDATE bookings
                SET booking_status = %s,
                    updated_at = NOW()
                WHERE booking_id = %s
                """,
                (booking_status, booking_id)
            )

        if payment_status:
            cursor.execute(
                """
                UPDATE payments
                SET payment_status = %s,
                    updated_at = NOW()
                WHERE booking_id = %s
                """,
                (payment_status, booking_id)
            )

            if cursor.rowcount == 0:
                conn.rollback()

                return jsonify({
                    "success": False,
                    "message": "Payment record not found for this booking."
                }), 404

        conn.commit()

        return jsonify({
            "success": True,
            "message": "Status updated successfully."
        }), 200

    except Error as error:
        if conn:
            conn.rollback()

        return jsonify({
            "success": False,
            "message": f"Database error: {str(error)}"
        }), 500

    finally:
        if cursor:
            cursor.close()

        if conn and conn.is_connected():
            conn.close()
@booking_bp.route("/admin/bookings", methods=["GET"])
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
                p.package_price AS payment_package_price,
                p.downpayment_amount,
                p.balance_amount,
                p.proof_of_payment,
                p.payment_status

            FROM bookings b
            LEFT JOIN customers c
                ON c.user_id = b.customer_id
            LEFT JOIN payments p
                ON p.booking_id = b.booking_id
            ORDER BY b.booking_id DESC
        """

        cursor.execute(sql)
        rows = cursor.fetchall()

        bookings = []

        for row in rows:
            clean_row = {}

            for key, value in row.items():
                clean_row[key] = convert_mysql_value(value)

            bookings.append(clean_row)

        return jsonify({
            "success": True,
            "bookings": bookings
        }), 200

    except Error as error:
        return jsonify({
            "success": False,
            "message": f"Database error: {str(error)}"
        }), 500

    finally:
        if cursor:
            cursor.close()

        if conn and conn.is_connected():
            conn.close()
            
            
@booking_bp.route("/uploads/payments/<filename>", methods=["GET"])
def view_payment_proof(filename):
    return send_from_directory(UPLOAD_FOLDER, filename)
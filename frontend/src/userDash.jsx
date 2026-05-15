import React, { useEffect, useState } from "react";
import {
    LayoutDashboard,
    CalendarDays,
    ClipboardList,
    PackageCheck,
    UserRound,
    Settings2,
    LogOut,
    Menu,
    Search,
    Bell,
    ChevronDown,
    Camera,
    ArrowRight,
    ShieldCheck,
    Heart,
    MessageCircle,
    Phone,
    Mail,
    Clock3,
    Headphones,
    CheckCircle,
    AlertCircle,
    MapPin,
    Users,
    Receipt,
    RefreshCcw,
    Image as ImageIcon,
    LockKeyhole,
    Eye,
    EyeOff,
    Save,
    Cake,
    Globe,
    Moon,
    Trash2,
    ChevronRight,
} from "lucide-react";
import "./userDash.css";

const API_BASE_URL = "http://localhost:5001";
const TODAY = new Date(2026, 4, 15);

const navItems = [
    { id: "dashboard", label: "Dashboard", icon: LayoutDashboard },
    { id: "book", label: "Book a session", icon: CalendarDays },
    { id: "bookings", label: "My bookings", icon: ClipboardList },
    { id: "packages", label: "Packages", icon: PackageCheck },
    { id: "profile", label: "Profile", icon: UserRound },
    { id: "settings", label: "Settings", icon: Settings2 },
];

const statCards = [
    {
        number: "3",
        label: "Upcoming Bookings",
        note: "Scheduled photo sessions",
        icon: CalendarDays,
        colorClass: "statGreen",
    },
    {
        number: "4",
        label: "Completed Sessions",
        note: "Captured memories",
        icon: ShieldCheck,
        colorClass: "statOrange",
    },
    {
        number: "5",
        label: "Active Packages",
        note: "Available to book anytime",
        icon: PackageCheck,
        colorClass: "statPurple",
    },
    {
        number: "5",
        label: "Loyalty Points",
        note: "Earn rewards as you book",
        icon: Heart,
        colorClass: "statBlue",
    },
];

const recommendationPackages = [
    {
        title: "Solo package",
        subtitle: "1 person - 15 mins",
        price: "₱ 1,000",
        image:
            "https://images.unsplash.com/photo-1516035069371-29a1b244cc32?auto=format&fit=crop&w=700&q=80",
    },
    {
        title: "Me & U",
        subtitle: "2 person - 15 mins",
        price: "₱ 1,000",
        image:
            "https://images.unsplash.com/photo-1606800052052-a08af7148866?auto=format&fit=crop&w=700&q=80",
    },
    {
        title: "Friends package",
        subtitle: "3-5 person - 15 mins",
        price: "₱ 1,000",
        image:
            "https://images.unsplash.com/photo-1529156069898-49953e39b3ac?auto=format&fit=crop&w=700&q=80",
    },
];

const recentBookings = [
    {
        title: "Portrait session",
        packageName: "Solo package",
        date: "May 9, 2026",
        image:
            "https://images.unsplash.com/photo-1502982720700-bfff97f2ecac?auto=format&fit=crop&w=250&q=80",
    },
    {
        title: "Family session",
        packageName: "Family package",
        date: "May 7, 2026",
        image:
            "https://images.unsplash.com/photo-1524504388940-b1c1722653e1?auto=format&fit=crop&w=250&q=80",
    },
    {
        title: "Couple session",
        packageName: "Me & U package",
        date: "April 30, 2026",
        image:
            "https://images.unsplash.com/photo-1511895426328-dc8714191300?auto=format&fit=crop&w=250&q=80",
    },
];

const bookingPackages = [
    {
        title: "Solo package",
        guests: "1 person",
        duration: "15 mins",
        price: "₱ 1,000",
        downPayment: "₱ 500",
        balance: "₱ 500",
        image:
            "https://images.unsplash.com/photo-1516035069371-29a1b244cc32?auto=format&fit=crop&w=700&q=80",
    },
    {
        title: "Me & UU package",
        guests: "2 person",
        duration: "15 mins",
        price: "₱ 1,000",
        downPayment: "₱ 500",
        balance: "₱ 500",
        image:
            "https://images.unsplash.com/photo-1606800052052-a08af7148866?auto=format&fit=crop&w=700&q=80",
    },
    {
        title: "Me & My friends package U",
        guests: "3-5 person",
        duration: "15 mins",
        price: "₱ 1,000",
        downPayment: "₱ 500",
        balance: "₱ 500",
        image:
            "https://images.unsplash.com/photo-1529156069898-49953e39b3ac?auto=format&fit=crop&w=700&q=80",
    },
    {
        title: "Family package",
        guests: "2-6 person",
        duration: "15 mins",
        price: "₱ 1,000",
        downPayment: "₱ 500",
        balance: "₱ 500",
        image:
            "https://images.unsplash.com/photo-1511895426328-dc8714191300?auto=format&fit=crop&w=700&q=80",
    },
    {
        title: "Birthday package",
        guests: "1-6 person",
        duration: "15 mins",
        price: "₱ 1,000",
        downPayment: "₱ 500",
        balance: "₱ 500",
        image:
            "https://images.unsplash.com/photo-1602631985686-1bb0e6a8696e?auto=format&fit=crop&w=700&q=80",
    },
];
const timeSlots = [
    "9:00 am",
    "10:00 am",
    "11:00 am",
    "12:00 pm",
    "1:00 pm",
    "2:00 pm",
    "3:00 pm",
    "4:00 pm",
    "5:00 pm",
    "6:00 pm",
    "7:00 pm",
];

function getPageTitle(activePage) {
    const found = navItems.find((item) => item.id === activePage);
    return found ? found.label : "Dashboard";
}

function formatDate(date) {
    if (!date) return "Pick a date";

    return date.toLocaleDateString("en-US", {
        month: "long",
        day: "numeric",
        year: "numeric",
    });
}

function formatMonthYear(date) {
    return date.toLocaleDateString("en-US", {
        month: "long",
        year: "numeric",
    });
}

function formatDateForBackend(date) {
    const year = date.getFullYear();
    const month = String(date.getMonth() + 1).padStart(2, "0");
    const day = String(date.getDate()).padStart(2, "0");

    return `${year}-${month}-${day}`;
}

function formatBookingDate(dateValue) {
    if (!dateValue) return "No date";

    const date = new Date(`${dateValue}T00:00:00`);

    if (Number.isNaN(date.getTime())) {
        return String(dateValue);
    }

    return date.toLocaleDateString("en-US", {
        month: "long",
        day: "numeric",
        year: "numeric",
    });
}

function formatBookingTime(timeValue) {
    if (!timeValue) return "No time";

    const value = String(timeValue);

    if (value.length >= 5) {
        return value.slice(0, 5);
    }

    return value;
}

function formatMoney(value) {
    const numericValue = Number(value || 0);
    return `₱ ${numericValue.toFixed(2)}`;
}

function isSameDate(firstDate, secondDate) {
    if (!firstDate || !secondDate) return false;

    return (
        firstDate.getFullYear() === secondDate.getFullYear() &&
        firstDate.getMonth() === secondDate.getMonth() &&
        firstDate.getDate() === secondDate.getDate()
    );
}

function isPastDate(date) {
    const cleanDate = new Date(
        date.getFullYear(),
        date.getMonth(),
        date.getDate()
    );

    const cleanToday = new Date(
        TODAY.getFullYear(),
        TODAY.getMonth(),
        TODAY.getDate()
    );

    return cleanDate < cleanToday;
}

function getCalendarDays(currentMonth) {
    const year = currentMonth.getFullYear();
    const month = currentMonth.getMonth();

    const firstDayOfMonth = new Date(year, month, 1);
    const lastDayOfMonth = new Date(year, month + 1, 0);

    const startDay = firstDayOfMonth.getDay();
    const totalDays = lastDayOfMonth.getDate();

    const days = [];

    for (let i = 0; i < startDay; i += 1) {
        days.push(null);
    }

    for (let day = 1; day <= totalDays; day += 1) {
        days.push(new Date(year, month, day));
    }

    return days;
}

function getLoggedInCustomer() {
    const possibleKeys = ["customer", "user", "loggedInCustomer"];

    for (const key of possibleKeys) {
        const savedValue = localStorage.getItem(key);

        if (!savedValue) continue;

        try {
            const parsedValue = JSON.parse(savedValue);

            const customerId =
                parsedValue.user_id ||
                parsedValue.customer_id ||
                parsedValue.id ||
                parsedValue.customer?.user_id ||
                parsedValue.customer?.customer_id ||
                parsedValue.customer?.id;

            if (customerId) {
                return {
                    ...parsedValue,
                    user_id: customerId,
                };
            }
        } catch (error) {
            console.error("Invalid saved customer data:", error);
        }
    }

    return null;
}

function ModernAlert({ open, type, title, message, onClose }) {
    if (!open) return null;

    const isSuccess = type === "success";

    return (
        <div className="modernAlertOverlay">
            <div className="modernAlertBox">
                <div
                    className={
                        isSuccess
                            ? "modernAlertIcon successIcon"
                            : "modernAlertIcon warningIcon"
                    }
                >
                    {isSuccess ? <CheckCircle size={42} /> : <AlertCircle size={42} />}
                </div>

                <h2>{title}</h2>
                <p>{message}</p>

                <button type="button" onClick={onClose}>
                    OK
                </button>
            </div>
        </div>
    );
}

function StatusPill({ value, type }) {
    const safeValue = value || "Pending";
    const normalizedValue = String(safeValue).toLowerCase();

    return (
        <span className={`bookingStatusPill ${type}-${normalizedValue}`}>
            {safeValue}
        </span>
    );
}

function DashboardPage({ setActivePage }) {
    return (
        <div className="dashboardGrid">
            <article className="createCard">
                <div className="createText">
                    <div className="createIcon">
                        <CalendarDays size={24} />
                    </div>

                    <h2>
                        Ready to capture
                        <br />
                        a new memory?
                    </h2>

                    <p>
                        Book a session and let us
                        <br />
                        make it unforgettable.
                    </p>

                    <button
                        className="primaryButton"
                        type="button"
                        onClick={() => setActivePage("book")}
                    >
                        Book a session
                        <ArrowRight size={20} />
                    </button>
                </div>

                <img
                    src="https://images.unsplash.com/photo-1516035069371-29a1b244cc32?auto=format&fit=crop&w=900&q=80"
                    alt="Camera studio"
                />
            </article>

            <article className="upcomingCard">
                <div className="cardHeader">
                    <h3>Upcoming Booking</h3>
                    <button type="button" onClick={() => setActivePage("bookings")}>
                        View all
                    </button>
                </div>

                <div className="upcomingBody">
                    <img
                        src="https://images.unsplash.com/photo-1492691527719-9d1e07e534b4?auto=format&fit=crop&w=500&q=80"
                        alt="Portrait session"
                    />

                    <div className="upcomingInfo">
                        <h4>Portrait Session</h4>
                        <p className="packageName">Solo Package</p>

                        <p className="bookingMeta">
                            <CalendarDays size={12} />
                            May 25, 2026
                        </p>

                        <p className="bookingMeta">
                            <Clock3 size={12} />
                            2:00 pm - 3:00 pm
                        </p>

                        <span className="confirmedPill">Confirmed</span>
                    </div>
                </div>

                <button
                    className="detailButton"
                    type="button"
                    onClick={() => setActivePage("bookings")}
                >
                    View details
                </button>
            </article>

            <section className="statsGrid">
                {statCards.map(({ number, label, note, icon: Icon, colorClass }) => (
                    <article className="statCard" key={label}>
                        <div className={`statIcon ${colorClass}`}>
                            <Icon size={20} />
                        </div>

                        <div>
                            <strong>{number}</strong>
                            <h3>{label}</h3>
                            <p>{note}</p>
                        </div>
                    </article>
                ))}
            </section>

            <article className="recommendationBox">
                <div className="cardHeader">
                    <h3>Recommendation Packages</h3>
                    <button type="button">View all</button>
                </div>

                <div className="recommendationCards">
                    {recommendationPackages.map((item) => (
                        <article className="packageCard" key={item.title}>
                            <img src={item.image} alt={item.title} />

                            <div className="packageCardBody">
                                <h4>{item.title}</h4>
                                <p>{item.subtitle}</p>
                                <strong>{item.price}</strong>
                                <button className="outlineSmallButton" type="button">
                                    View details
                                </button>
                            </div>
                        </article>
                    ))}
                </div>

                <div className="sliderDots">
                    <span className="activeDot"></span>
                    <span></span>
                    <span></span>
                    <span></span>
                </div>
            </article>

            <article className="recentBox">
                <div className="cardHeader">
                    <h3>Recent bookings</h3>
                    <button type="button" onClick={() => setActivePage("bookings")}>
                        View all
                    </button>
                </div>

                <div className="recentList">
                    {recentBookings.map((booking) => (
                        <article
                            className="recentItem"
                            key={`${booking.title}-${booking.date}`}
                        >
                            <img src={booking.image} alt={booking.title} />

                            <div>
                                <h4>{booking.title}</h4>
                                <p>{booking.packageName}</p>
                                <span>{booking.date}</span>
                            </div>
                        </article>
                    ))}
                </div>

                <button
                    className="viewBookingsButton"
                    type="button"
                    onClick={() => setActivePage("bookings")}
                >
                    View bookings
                    <ArrowRight size={28} />
                </button>
            </article>

            <section className="bottomRow">
                <article className="helpCard">
                    <div className="helpIcon">
                        <Headphones size={36} />
                    </div>

                    <div>
                        <h3>Need Help?</h3>
                        <p>
                            Have questions about your booking?
                            <br />
                            We’re here to help you anytime.
                        </p>
                    </div>

                    <button className="contactUsButton" type="button">
                        <MessageCircle size={22} />
                        Contact Us
                    </button>
                </article>

                <article className="contactStrip">
                    <div className="contactInfo">
                        <p>
                            <Phone size={19} />
                            0929 317 4001
                        </p>
                        <p>
                            <Mail size={19} />
                            cavstudiocape@gmail.com
                        </p>
                        <p>
                            <Clock3 size={19} />
                            9am - 8pm
                        </p>
                    </div>

                    <img
                        src="https://images.unsplash.com/photo-1519741497674-611481863552?auto=format&fit=crop&w=500&q=80"
                        alt="Studio customer"
                    />
                </article>
            </section>
        </div>
    );
}

function MyBookingsPage() {
    const [bookings, setBookings] = useState([]);
    const [bookingError, setBookingError] = useState("");
    const [isLoading, setIsLoading] = useState(true);

    const loadBookings = async () => {
        setBookingError("");

        const customer = getLoggedInCustomer();

        if (!customer) {
            setBookingError("Please login first to view your bookings.");
            setBookings([]);
            setIsLoading(false);
            const totalTransactions = bookings.length;

            const pendingBookings = bookings.filter(
                (item) => (item.booking_status || "").toLowerCase() === "pending"
            ).length;

            const pendingPayments = bookings.filter(
                (item) => (item.payment_status || "").toLowerCase() === "pending"
            ).length;
            return;
        }

        try {
            setIsLoading(true);

            const response = await fetch(
                `${API_BASE_URL}/booking/customer/${customer.user_id}`
            );

            const result = await response.json();

            if (!result.success) {
                setBookingError(result.message || "Unable to load bookings.");
                setBookings([]);
                return;
            }

            setBookings(result.bookings || []);
        } catch (error) {
            console.error("Load bookings error:", error);
            setBookingError(
                "Unable to connect to backend. Make sure Python is running on port 5001."
            );
            setBookings([]);
        } finally {
            setIsLoading(false);
        }
    };

    useEffect(() => {
        loadBookings();
    }, []);

    return (
        <section className="myBookingsPage">
            <div className="myBookingsHeader">
                <div>
                    <span className="sectionEyebrow">Customer transactions</span>
                    <h2>My Booking Transactions</h2>
                    <p>
                        This is a separate page for all bookings and payments connected to
                        your account.
                    </p>
                </div>

                <button
                    type="button"
                    className="refreshBookingsButton"
                    onClick={loadBookings}
                >
                    <RefreshCcw size={18} />
                    Refresh
                </button>
            </div>

            {isLoading && (
                <div className="bookingsStateBox">
                    <RefreshCcw size={38} />
                    <h3>Loading your transactions...</h3>
                    <p>Please wait while we get your booking records.</p>
                </div>
            )}

            {!isLoading && bookingError && (
                <div className="bookingsStateBox errorStateBox">
                    <AlertCircle size={38} />
                    <h3>Unable to show bookings</h3>
                    <p>{bookingError}</p>
                </div>
            )}

            {!isLoading && !bookingError && bookings.length === 0 && (
                <div className="bookingsStateBox">
                    <Receipt size={40} />
                    <h3>No transactions yet</h3>
                    <p>
                        Your booking transactions will appear here after you submit a
                        session request.
                    </p>
                </div>
            )}

            {!isLoading && !bookingError && bookings.length > 0 && (
                <div className="transactionsWrapper">
                    <div className="transactionsSummary">
                        <div>
                            <span>Total Transactions</span>
                            <strong>{bookings.length}</strong>
                        </div>

                        <div>
                            <span>Pending Bookings</span>
                            <strong>
                                {
                                    bookings.filter(
                                        (booking) =>
                                            String(booking.booking_status || "").toLowerCase() ===
                                            "pending"
                                    ).length
                                }
                            </strong>
                        </div>

                        <div>
                            <span>Pending Payments</span>
                            <strong>
                                {
                                    bookings.filter(
                                        (booking) =>
                                            String(booking.payment_status || "").toLowerCase() ===
                                            "pending"
                                    ).length
                                }
                            </strong>
                        </div>
                    </div>

                    <div className="bookingsList">
                        {bookings.map((booking) => {
                            const proofUrl = booking.proof_of_payment_url
                                ? `${API_BASE_URL}${booking.proof_of_payment_url}`
                                : "";

                            return (
                                <article className="bookingRecordCard" key={booking.booking_id}>
                                    <div className="bookingRecordTop">
                                        <div className="bookingRecordIcon">
                                            <CalendarDays size={24} />
                                        </div>

                                        <div>
                                            <h3>{booking.package_name}</h3>
                                            <p>
                                                Transaction #{booking.booking_id} ·{" "}
                                                {formatBookingDate(booking.booking_date)}
                                            </p>
                                        </div>

                                        <div className="bookingRecordStatuses">
                                            <StatusPill
                                                value={booking.booking_status}
                                                type="booking"
                                            />
                                            <StatusPill
                                                value={booking.payment_status}
                                                type="payment"
                                            />
                                        </div>
                                    </div>

                                    <div className="bookingRecordGrid">
                                        <div className="bookingRecordItem">
                                            <span>Guests</span>
                                            <strong>{booking.guests}</strong>
                                        </div>

                                        <div className="bookingRecordItem">
                                            <span>Duration</span>
                                            <strong>{booking.duration}</strong>
                                        </div>

                                        <div className="bookingRecordItem">
                                            <span>Date</span>
                                            <strong>{formatBookingDate(booking.booking_date)}</strong>
                                        </div>

                                        <div className="bookingRecordItem">
                                            <span>Time</span>
                                            <strong>
                                                {formatBookingTime(booking.booking_time_start)} -{" "}
                                                {formatBookingTime(booking.booking_time_end)}
                                            </strong>
                                        </div>

                                        <div className="bookingRecordItem">
                                            <span>Package Price</span>
                                            <strong>{formatMoney(booking.package_price)}</strong>
                                        </div>

                                        <div className="bookingRecordItem">
                                            <span>Downpayment</span>
                                            <strong>{formatMoney(booking.downpayment_amount)}</strong>
                                        </div>

                                        <div className="bookingRecordItem">
                                            <span>Balance</span>
                                            <strong>{formatMoney(booking.balance_amount)}</strong>
                                        </div>

                                        <div className="bookingRecordItem">
                                            <span>Payment Method</span>
                                            <strong>{booking.payment_method || "GCash"}</strong>
                                        </div>
                                    </div>

                                    <div className="bookingRecordBottom">
                                        <div>
                                            <span>Customer Notes</span>
                                            <p>{booking.customer_notes || "No notes added."}</p>
                                        </div>

                                        {proofUrl ? (
                                            <a
                                                className="proofPaymentLink"
                                                href={proofUrl}
                                                target="_blank"
                                                rel="noreferrer"
                                            >
                                                <ImageIcon size={18} />
                                                View proof
                                            </a>
                                        ) : (
                                            <span className="proofPaymentMissing">
                                                <ImageIcon size={18} />
                                                No proof uploaded
                                            </span>
                                        )}
                                    </div>
                                </article>
                            );
                        })}
                    </div>
                </div>
            )}
        </section>
    );
}

function BookSessionPage({ setActivePage }) {
    const [step, setStep] = useState(1);
    const [selectedPackage, setSelectedPackage] = useState(bookingPackages[0]);
    const [selectedDate, setSelectedDate] = useState(null);
    const [selectedTime, setSelectedTime] = useState("");
    const [currentMonth, setCurrentMonth] = useState(
        new Date(TODAY.getFullYear(), TODAY.getMonth(), 1)
    );

    const downPaymentMethod = "GCash";

    const [customerNotes, setCustomerNotes] = useState("");
    const [proofOfPayment, setProofOfPayment] = useState(null);
    const [showQrCode, setShowQrCode] = useState(false);
    const [isSubmittingBooking, setIsSubmittingBooking] = useState(false);

    const [modernAlert, setModernAlert] = useState({
        open: false,
        type: "warning",
        title: "",
        message: "",
    });

    const progressSteps = [1, 2, 3, 4];
    const calendarDays = getCalendarDays(currentMonth);

    const selectedDateText = selectedDate ? formatDate(selectedDate) : "Pick a date";
    const selectedTimeText = selectedTime ? selectedTime : "Pick a time";

    const showAlert = (title, message, type = "warning") => {
        setModernAlert({
            open: true,
            type,
            title,
            message,
        });
    };

    const closeAlert = () => {
        const wasSuccess = modernAlert.type === "success";

        setModernAlert({
            open: false,
            type: "warning",
            title: "",
            message: "",
        });

        if (wasSuccess) {
            setActivePage("bookings");
        }
    };

    const isCurrentMonth =
        currentMonth.getFullYear() === TODAY.getFullYear() &&
        currentMonth.getMonth() === TODAY.getMonth();

    const goToPreviousMonth = () => {
        if (isCurrentMonth) return;

        setCurrentMonth(
            new Date(currentMonth.getFullYear(), currentMonth.getMonth() - 1, 1)
        );
    };

    const goToNextMonth = () => {
        setCurrentMonth(
            new Date(currentMonth.getFullYear(), currentMonth.getMonth() + 1, 1)
        );
    };

    const handleDateSelect = (date) => {
        if (!date || isPastDate(date)) return;
        setSelectedDate(date);
    };

    const handleTimeSelect = (time) => {
        setSelectedTime(time);
    };

    const validateStep = (stepToValidate) => {
        if (stepToValidate === 1) {
            if (!selectedPackage) {
                showAlert("Package Required", "Please select a package first.");
                return false;
            }

            return true;
        }

        if (stepToValidate === 2) {
            if (!proofOfPayment) {
                showAlert(
                    "Proof of Payment Required",
                    "Please upload your GCash proof of payment first."
                );
                return false;
            }

            return true;
        }

        if (stepToValidate === 3) {
            if (!selectedDate && !selectedTime) {
                showAlert(
                    "Date and Time Required",
                    "Please pick your booking date and time first."
                );
                return false;
            }

            if (!selectedDate) {
                showAlert("Date Required", "Please pick a booking date first.");
                return false;
            }

            if (!selectedTime) {
                showAlert("Time Required", "Please pick a booking time first.");
                return false;
            }

            return true;
        }

        return true;
    };

    const canGoToStep = (targetStep) => {
        if (targetStep <= step) return true;

        if (targetStep >= 2 && !selectedPackage) {
            setStep(1);
            showAlert("Package Required", "Please select a package first.");
            return false;
        }

        if (targetStep >= 3 && !proofOfPayment) {
            setStep(2);
            showAlert(
                "Proof of Payment Required",
                "Please upload your GCash proof of payment first."
            );
            return false;
        }

        if (targetStep >= 4 && (!selectedDate || !selectedTime)) {
            setStep(3);
            showAlert(
                "Date and Time Required",
                "Please pick your booking date and time first."
            );
            return false;
        }

        return true;
    };

    const handleProgressClick = (targetStep) => {
        if (canGoToStep(targetStep)) {
            setStep(targetStep);
        }
    };

    const resetBookingForm = () => {
        setStep(1);
        setSelectedPackage(bookingPackages[0]);
        setSelectedDate(null);
        setSelectedTime("");
        setCurrentMonth(new Date(TODAY.getFullYear(), TODAY.getMonth(), 1));
        setCustomerNotes("");
        setProofOfPayment(null);
        setShowQrCode(false);
    };

    const submitBooking = async () => {
        const customer = getLoggedInCustomer();

        if (!customer) {
            showAlert("Login Required", "Please login first before booking.");
            return;
        }

        const customerId = customer.user_id;

        if (!proofOfPayment) {
            setStep(2);
            showAlert(
                "Proof of Payment Required",
                "Please upload your GCash proof of payment first."
            );
            return;
        }

        if (!selectedDate || !selectedTime) {
            setStep(3);
            showAlert(
                "Date and Time Required",
                "Please pick your booking date and time first."
            );
            return;
        }

        try {
            setIsSubmittingBooking(true);

            const formData = new FormData();

            formData.append("customer_id", customerId);
            formData.append("package_name", selectedPackage.title);
            formData.append("guests", selectedPackage.guests);
            formData.append("duration", selectedPackage.duration);
            formData.append("package_price", selectedPackage.price);
            formData.append("downpayment_amount", selectedPackage.downPayment);
            formData.append("balance_amount", selectedPackage.balance);
            formData.append("payment_method", downPaymentMethod);
            formData.append("customer_notes", customerNotes.trim());
            formData.append("booking_date", formatDateForBackend(selectedDate));
            formData.append("booking_time_start", selectedTime);
            formData.append("proof_of_payment", proofOfPayment);

            const response = await fetch(`${API_BASE_URL}/booking/create`, {
                method: "POST",
                body: formData,
            });

            const result = await response.json();

            if (result.success) {
                resetBookingForm();

                showAlert(
                    "Booking Submitted!",
                    "Your booking request has been submitted successfully. Please wait for confirmation from CAV Photo Studio & Cafe.",
                    "success"
                );

                return;
            }

            showAlert(
                "Booking Failed",
                result.message || "Booking request failed. Please try again."
            );
        } catch (error) {
            console.error("Booking error:", error);

            showAlert(
                "Connection Error",
                "Booking failed. Make sure your Python backend is running on port 5001."
            );
        } finally {
            setIsSubmittingBooking(false);
        }
    };

    const nextStep = () => {
        if (step < 4) {
            if (!validateStep(step)) return;
            setStep(step + 1);
            return;
        }

        submitBooking();
    };

    const previousStep = () => {
        if (step > 1) {
            setStep(step - 1);
        }
    };

    return (
        <section className="bookingPage">
            <ModernAlert
                open={modernAlert.open}
                type={modernAlert.type}
                title={modernAlert.title}
                message={modernAlert.message}
                onClose={closeAlert}
            />

            <div className="bookingMainCard">
                <div className="bookingProgress">
                    {progressSteps.map((item, index) => (
                        <React.Fragment key={item}>
                            <button
                                type="button"
                                className={`progressCircle ${step === item ? "activeStep" : ""
                                    } ${step > item ? "finishedStep" : ""}`}
                                onClick={() => handleProgressClick(item)}
                            >
                                {step > item ? <CheckCircle size={20} /> : item}
                            </button>

                            {index !== progressSteps.length - 1 && (
                                <div
                                    className={
                                        step > item ? "progressLine doneLine" : "progressLine"
                                    }
                                />
                            )}
                        </React.Fragment>
                    ))}
                </div>

                <div className="bookingDivider"></div>

                {step === 1 && (
                    <div className="bookingStep">
                        <h2>1. Select a package</h2>
                        <p>Select a package that fits your needs.</p>

                        <div className="bookingPackageGrid">
                            {bookingPackages.map((item) => (
                                <button
                                    type="button"
                                    key={item.title}
                                    className={`bookingPackageCard ${selectedPackage.title === item.title ? "selectedPackage" : ""
                                        }`}
                                    onClick={() => setSelectedPackage(item)}
                                >
                                    <div className="packageImageWrap">
                                        <img src={item.image} alt={item.title} />

                                        {selectedPackage.title === item.title && (
                                            <span className="selectedCheck">
                                                <CheckCircle size={18} />
                                            </span>
                                        )}
                                    </div>

                                    <div className="bookingPackageInfo">
                                        <h3>{item.title}</h3>
                                        <p>
                                            {item.guests} - {item.duration}
                                        </p>
                                        <strong>{item.price}</strong>
                                    </div>
                                </button>
                            ))}
                        </div>
                    </div>
                )}

                {step === 2 && (
                    <div className="bookingStep">
                        <h2>2. Downpayment and Customer Notes</h2>
                        <p>
                            Upload your GCash proof of payment before proceeding. Customer
                            notes are optional.
                        </p>

                        <div className="downpaymentGrid">
                            <div className="downpaymentBox">
                                <h3>Downpayment Details</h3>

                                <div className="paymentAmountCard">
                                    <span>Required Downpayment</span>
                                    <strong>{selectedPackage.downPayment}</strong>
                                    <p>Remaining balance: {selectedPackage.balance}</p>
                                </div>

                                <label>Payment Method</label>

                                <div className="gcashOnlyBox">
                                    <div>
                                        <strong>GCash</strong>
                                        <p>GCash is the only accepted downpayment method.</p>
                                    </div>

                                    <button
                                        type="button"
                                        className="showQrButton"
                                        onClick={() => setShowQrCode(true)}
                                    >
                                        Show QR Code
                                    </button>
                                </div>

                                <label>Upload proof of payment</label>
                                <input
                                    className="paymentUpload"
                                    type="file"
                                    accept="image/*,.pdf"
                                    onChange={(event) =>
                                        setProofOfPayment(event.target.files?.[0] || null)
                                    }
                                />

                                {proofOfPayment && (
                                    <p className="uploadedFileName">
                                        Uploaded: {proofOfPayment.name}
                                    </p>
                                )}
                            </div>

                            <div className="customerNotesBox">
                                <h3>Customer Notes</h3>

                                <label>Special request / notes optional</label>
                                <textarea
                                    value={customerNotes}
                                    onChange={(event) => setCustomerNotes(event.target.value)}
                                    placeholder="Example: I want a clean white backdrop, soft lighting, and natural poses. This is optional."
                                ></textarea>
                            </div>
                        </div>
                    </div>
                )}

                {step === 3 && (
                    <div className="bookingStep">
                        <h2>3. Select a Date and Time</h2>
                        <p>You must pick both date and time before proceeding.</p>

                        <div className="dateTimeGrid">
                            <div className="calendarBox">
                                <div className="calendarHeader">
                                    <button
                                        type="button"
                                        onClick={goToPreviousMonth}
                                        disabled={isCurrentMonth}
                                        className={isCurrentMonth ? "disabledMonthButton" : ""}
                                    >
                                        &lt;
                                    </button>

                                    <h3>{formatMonthYear(currentMonth)}</h3>

                                    <button type="button" onClick={goToNextMonth}>
                                        &gt;
                                    </button>
                                </div>

                                <div className="calendarDays">
                                    {["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"].map(
                                        (day) => (
                                            <strong key={day}>{day}</strong>
                                        )
                                    )}

                                    {calendarDays.map((date, index) => {
                                        if (!date) {
                                            return (
                                                <span
                                                    className="emptyDate"
                                                    key={`empty-date-${index}`}
                                                ></span>
                                            );
                                        }

                                        const blocked = isPastDate(date);
                                        const selected =
                                            selectedDate && isSameDate(date, selectedDate);
                                        const today = isSameDate(date, TODAY);

                                        return (
                                            <button
                                                type="button"
                                                key={date.toISOString()}
                                                disabled={blocked}
                                                className={`${blocked ? "blockedDate" : ""} ${selected ? "selectedDate" : ""
                                                    } ${today ? "todayDate" : ""}`}
                                                onClick={() => handleDateSelect(date)}
                                                title={blocked ? "Past date unavailable" : ""}
                                            >
                                                {date.getDate()}
                                            </button>
                                        );
                                    })}
                                </div>
                            </div>

                            <div className="timeBox">
                                <h3>Available time slots</h3>

                                <div className="timeSlots">
                                    {timeSlots.map((time) => (
                                        <button
                                            type="button"
                                            key={time}
                                            className={selectedTime === time ? "selectedTime" : ""}
                                            onClick={() => handleTimeSelect(time)}
                                        >
                                            {time}
                                        </button>
                                    ))}
                                </div>
                            </div>
                        </div>
                    </div>
                )}

                {step === 4 && (
                    <div className="bookingStep">
                        <h2>4. Confirm Booking</h2>
                        <p>Please confirm your session details.</p>

                        <div className="confirmBox">
                            <CheckCircle size={54} />
                            <h3>Your booking is ready!</h3>
                            <p>
                                Click confirm to save your booking request. You can view the
                                booking status in My Bookings.
                            </p>

                            <div className="detailReview">
                                <p>
                                    <strong>Package:</strong> {selectedPackage.title}
                                </p>
                                <p>
                                    <strong>Downpayment:</strong> {selectedPackage.downPayment}{" "}
                                    via {downPaymentMethod}
                                </p>
                                <p>
                                    <strong>Proof of payment:</strong>{" "}
                                    {proofOfPayment ? proofOfPayment.name : "No file uploaded"}
                                </p>
                                <p>
                                    <strong>Date:</strong> {selectedDateText}
                                </p>
                                <p>
                                    <strong>Time:</strong> {selectedTimeText}
                                </p>
                                <p>
                                    <strong>Notes:</strong>{" "}
                                    {customerNotes.trim() ? customerNotes : "No notes added"}
                                </p>
                            </div>
                        </div>
                    </div>
                )}

                <div className="bookingActions">
                    {step > 1 && (
                        <button type="button" className="backButton" onClick={previousStep}>
                            Back
                        </button>
                    )}

                    <button
                        type="button"
                        className="nextButton"
                        onClick={nextStep}
                        disabled={isSubmittingBooking}
                    >
                        {isSubmittingBooking
                            ? "Submitting..."
                            : step === 4
                                ? "Confirm Booking"
                                : "Next"}
                    </button>
                </div>
            </div>

            <aside className="bookingSide">
                <article className="bookingSummary">
                    <h3>Booking Summary</h3>

                    <div className="summaryPackage">
                        <img src={selectedPackage.image} alt={selectedPackage.title} />

                        <div>
                            <h4>{selectedPackage.title}</h4>
                            <p>
                                {selectedPackage.guests} - {selectedPackage.duration}
                            </p>
                            <strong>{selectedPackage.price}</strong>
                        </div>
                    </div>

                    <div className="summaryInfo">
                        <p>
                            <CalendarDays size={20} />
                            <span>Date</span>
                            <strong>{selectedDateText}</strong>
                        </p>

                        <p>
                            <Clock3 size={20} />
                            <span>Time</span>
                            <strong>{selectedTimeText}</strong>
                        </p>

                        <p>
                            <Users size={20} />
                            <span>Guests</span>
                            <strong>{selectedPackage.guests}</strong>
                        </p>

                        <p>
                            <MapPin size={20} />
                            <span>Location</span>
                            <strong>CAV Photo Studio and Cafe</strong>
                        </p>
                    </div>

                    <div className="priceBreakdown">
                        <h4>Payment Breakdown</h4>

                        <p>
                            <span>Package price</span>
                            <strong>{selectedPackage.price}</strong>
                        </p>

                        <p>
                            <span>Downpayment</span>
                            <strong>{selectedPackage.downPayment}</strong>
                        </p>

                        <p>
                            <span>Payment method</span>
                            <strong>{downPaymentMethod}</strong>
                        </p>

                        <div className="totalRow">
                            <span>Balance</span>
                            <strong>{selectedPackage.balance}</strong>
                        </div>
                    </div>

                    <div className="secureBox">
                        <ShieldCheck size={34} />
                        <div>
                            <strong>Secure booking</strong>
                            <p>Your payment and details are safe with us</p>
                        </div>
                    </div>
                </article>

                <article className="bookingHelp">
                    <h3>
                        <Headphones size={28} />
                        Need help?
                    </h3>

                    <p>
                        We’re here to help you with your bookings or any question you have.
                    </p>

                    <button type="button">
                        <MessageCircle size={20} />
                        Chat with assistant
                    </button>
                </article>
            </aside>

            {showQrCode && (
                <div className="qrModalOverlay">
                    <div className="qrModal">
                        <button
                            type="button"
                            className="closeQrButton"
                            onClick={() => setShowQrCode(false)}
                        >
                            ×
                        </button>

                        <h3>GCash QR Code</h3>
                        <p>Scan this QR code to send your downpayment.</p>

                        <img src="/gcash-qr.png" alt="GCash QR Code" />

                        <strong>Downpayment: {selectedPackage.downPayment}</strong>
                    </div>
                </div>
            )}
        </section>
    );
}
const studioPackages = [
    {
        title: "Solo package",
        image:
            "https://images.unsplash.com/photo-1516035069371-29a1b244cc32?auto=format&fit=crop&w=900&q=80",
        duration: "15 minutes session",
        printout: "1pc A4/2 pcs 4R/2pcs wallet printout",
        pax: "1 pax",
        backdrop: "1 color backdrop",
        price: "₱ 1,000",
    },
    {
        title: "Me & UU package",
        image:
            "https://images.unsplash.com/photo-1606800052052-a08af7148866?auto=format&fit=crop&w=900&q=80",
        duration: "15 minutes session",
        printout: "1pc A4/2 pcs 4R/2pcs wallet printout",
        pax: "1 pax",
        backdrop: "1 color backdrop",
        price: "₱ 1,000",
    },
    {
        title: "Me & My friends package U",
        image:
            "https://images.unsplash.com/photo-1529156069898-49953e39b3ac?auto=format&fit=crop&w=900&q=80",
        duration: "15 minutes session",
        printout: "1pc A4/2 pcs 4R/2pcs wallet printout",
        pax: "1 pax",
        backdrop: "1 color backdrop",
        price: "₱ 1,000",
    },
    {
        title: "Family package",
        image:
            "https://images.unsplash.com/photo-1511895426328-dc8714191300?auto=format&fit=crop&w=900&q=80",
        duration: "15 minutes session",
        printout: "1pc A4/2 pcs 4R/2pcs wallet printout",
        pax: "1 pax",
        backdrop: "1 color backdrop",
        price: "₱ 1,000",
    },
    {
        title: "Birthday package",
        image:
            "https://images.unsplash.com/photo-1602631985686-1bb0e6a8696e?auto=format&fit=crop&w=900&q=80",
        duration: "15 minutes session",
        printout: "1pc A4/2 pcs 4R/2pcs wallet printout",
        pax: "1 pax",
        backdrop: "1 color backdrop",
        price: "₱ 1,000",
    },
];

function PackagesPage({ setActivePage }) {
    return (
        <section className="packagesPage">
            <div className="packagesPanel">
                <div className="packagesTitle">
                    <div className="packagesTitleLeft">
                        <Camera size={22} />
                        <h2>Photo Studio Packages</h2>
                    </div>

                    <div className="packagesTitleLine"></div>
                </div>

                <div className="packagesNotice">
                    <div className="packagesNoticeIcon">!</div>
                    <p>
                        These are all photo studio packages currently offered by CAV Photo
                        Studio and Cafe. Packages are pre-set and cannot be customized by
                        customer.
                    </p>
                </div>

                <div className="packagesGrid">
                    {studioPackages.map((item) => (
                        <article className="studioPackageCard" key={item.title}>
                            <img src={item.image} alt={item.title} />

                            <div className="studioPackageBody">
                                <h3>{item.title}</h3>

                                <div className="studioPackageInfo">
                                    <p>
                                        <Clock3 size={17} />
                                        {item.duration}
                                    </p>

                                    <p>
                                        <Receipt size={17} />
                                        {item.printout}
                                    </p>

                                    <p>
                                        <Users size={17} />
                                        {item.pax}
                                    </p>

                                    <p>
                                        <PackageCheck size={17} />
                                        {item.backdrop}
                                    </p>
                                </div>

                                <div className="studioPackageFooter">
                                    <strong>{item.price}</strong>

                                    <button
                                        type="button"
                                        onClick={() => setActivePage("book")}
                                    >
                                        View details
                                    </button>
                                </div>
                            </div>
                        </article>
                    ))}
                </div>
            </div>
        </section>
    );
}

function ProfilePage({ setActivePage }) {
    const customer = getLoggedInCustomer();
  
    const [profileForm, setProfileForm] = useState({
      full_name:
        customer?.full_name ||
        customer?.name ||
        customer?.customer?.full_name ||
        "",
      email: customer?.email || customer?.customer?.email || "",
      phone_number:
        customer?.phone_number ||
        customer?.phone ||
        customer?.customer?.phone_number ||
        "",
      date_of_birth:
        customer?.date_of_birth || customer?.customer?.date_of_birth || "",
    });
  
    const [passwordForm, setPasswordForm] = useState({
      current_password: "",
      new_password: "",
      confirm_password: "",
    });
  
    const [showPassword, setShowPassword] = useState({
      current: false,
      new: false,
      confirm: false,
    });
  
    const [isSavingProfile, setIsSavingProfile] = useState(false);
    const [isSavingPassword, setIsSavingPassword] = useState(false);
  
    const [profileAlert, setProfileAlert] = useState({
      open: false,
      type: "warning",
      title: "",
      message: "",
    });
  
    const showProfileAlert = (title, message, type = "warning") => {
      setProfileAlert({
        open: true,
        type,
        title,
        message,
      });
    };
  
    const closeProfileAlert = () => {
      setProfileAlert({
        open: false,
        type: "warning",
        title: "",
        message: "",
      });
    };
  
    const togglePasswordVisibility = (field) => {
      setShowPassword((prev) => ({
        ...prev,
        [field]: !prev[field],
      }));
    };
  
    const getCustomerId = () => {
      const savedCustomer = getLoggedInCustomer();
  
      return (
        savedCustomer?.user_id ||
        savedCustomer?.customer_id ||
        savedCustomer?.id ||
        null
      );
    };
  
    const handleProfileChange = (event) => {
      const { name, value } = event.target;
  
      setProfileForm((prev) => ({
        ...prev,
        [name]: value,
      }));
    };
  
    const handlePasswordChange = (event) => {
      const { name, value } = event.target;
  
      setPasswordForm((prev) => ({
        ...prev,
        [name]: value,
      }));
    };
  
    const updateProfile = async () => {
      const customerId = getCustomerId();
  
      if (!customerId) {
        showProfileAlert("Login Required", "Please login first.");
        return;
      }
  
      if (!profileForm.full_name.trim() || !profileForm.email.trim()) {
        showProfileAlert(
          "Missing Information",
          "Full name and email are required."
        );
        return;
      }
  
      try {
        setIsSavingProfile(true);
  
        const response = await fetch(
          `${API_BASE_URL}/customer/update-profile/${customerId}`,
          {
            method: "PUT",
            headers: {
              "Content-Type": "application/json",
            },
            body: JSON.stringify({
              full_name: profileForm.full_name,
              email: profileForm.email,
              phone_number: profileForm.phone_number,
              date_of_birth: profileForm.date_of_birth,
            }),
          }
        );
  
        const result = await response.json();
  
        if (!result.success) {
          showProfileAlert(
            "Update Failed",
            result.message || "Unable to update profile."
          );
          return;
        }
  
        localStorage.setItem("customer", JSON.stringify(result.user));
  
        setProfileForm({
          full_name: result.user.full_name || "",
          email: result.user.email || "",
          phone_number: result.user.phone_number || "",
          date_of_birth: result.user.date_of_birth || "",
        });
  
        showProfileAlert(
          "Profile Updated",
          "Your personal information has been updated successfully.",
          "success"
        );
      } catch (error) {
        console.error("Update profile error:", error);
  
        showProfileAlert(
          "Connection Error",
          "Make sure your Python backend is running on port 5001."
        );
      } finally {
        setIsSavingProfile(false);
      }
    };
  
    const updatePassword = async () => {
      const customerId = getCustomerId();
  
      if (!customerId) {
        showProfileAlert("Login Required", "Please login first.");
        return;
      }
  
      if (
        !passwordForm.current_password ||
        !passwordForm.new_password ||
        !passwordForm.confirm_password
      ) {
        showProfileAlert(
          "Missing Password",
          "Please fill in all password fields."
        );
        return;
      }
  
      if (passwordForm.new_password !== passwordForm.confirm_password) {
        showProfileAlert(
          "Password Mismatch",
          "New password and confirm password do not match."
        );
        return;
      }
  
      if (passwordForm.new_password.length < 6) {
        showProfileAlert(
          "Weak Password",
          "New password must be at least 6 characters."
        );
        return;
      }
  
      try {
        setIsSavingPassword(true);
  
        const response = await fetch(
          `${API_BASE_URL}/customer/update-password/${customerId}`,
          {
            method: "PUT",
            headers: {
              "Content-Type": "application/json",
            },
            body: JSON.stringify({
              current_password: passwordForm.current_password,
              new_password: passwordForm.new_password,
              confirm_password: passwordForm.confirm_password,
            }),
          }
        );
  
        const result = await response.json();
  
        if (!result.success) {
          showProfileAlert(
            "Update Failed",
            result.message || "Unable to update password."
          );
          return;
        }
  
        setPasswordForm({
          current_password: "",
          new_password: "",
          confirm_password: "",
        });
  
        showProfileAlert(
          "Password Updated",
          "Your password has been updated successfully.",
          "success"
        );
      } catch (error) {
        console.error("Update password error:", error);
  
        showProfileAlert(
          "Connection Error",
          "Make sure your Python backend is running on port 5001."
        );
      } finally {
        setIsSavingPassword(false);
      }
    };
  
    return (
      <section className="profilePage">
        <ModernAlert
          open={profileAlert.open}
          type={profileAlert.type}
          title={profileAlert.title}
          message={profileAlert.message}
          onClose={closeProfileAlert}
        />
  
        <div className="profileTopCard">
          <div className="profileIdentity">
            <div className="profilePhotoWrap">
              <img
                src="https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=400&q=80"
                alt="Profile"
                className="profilePhoto"
              />
  
              <button type="button" className="profileCameraButton">
                <Camera size={22} />
              </button>
            </div>
  
            <div className="profileNameBlock">
              <h2>{profileForm.full_name || "Customer"}</h2>
  
              <p>
                <Mail size={18} />
                {profileForm.email || "No email"}
              </p>
  
              <p>
                <Phone size={18} />
                {profileForm.phone_number || "No phone number"}
              </p>
            </div>
          </div>
  
          <div className="profileDivider"></div>
  
          <div className="accountOverview">
            <h3>Account Overview</h3>
  
            <div className="overviewCards">
              <article>
                <div className="overviewIcon">
                  <ClipboardList size={22} />
                </div>
  
                <strong>3</strong>
                <span>Total bookings</span>
  
                <button type="button" onClick={() => setActivePage("bookings")}>
                  View bookings
                </button>
              </article>
  
              <article>
                <div className="overviewIcon">
                  <CalendarDays size={22} />
                </div>
  
                <strong>1</strong>
                <span>Upcoming bookings</span>
  
                <button type="button" onClick={() => setActivePage("bookings")}>
                  View details
                </button>
              </article>
  
              <article>
                <div className="overviewIcon">
                  <Heart size={22} />
                </div>
  
                <strong>2</strong>
                <span>Completed bookings</span>
  
                <button type="button" onClick={() => setActivePage("bookings")}>
                  View history
                </button>
              </article>
            </div>
          </div>
        </div>
  
        <div className="profileGrid profileOnlyGrid">
          <article className="profilePanel">
            <div className="profilePanelTitle">
              <UserRound size={24} />
              <div>
                <h3>Personal Information</h3>
                <p>Update your personal details.</p>
              </div>
            </div>
  
            <div className="profileForm">
              <label>
                Full Name
                <input
                  type="text"
                  name="full_name"
                  value={profileForm.full_name}
                  onChange={handleProfileChange}
                />
              </label>
  
              <label>
                Email Address
                <input
                  type="email"
                  name="email"
                  value={profileForm.email}
                  onChange={handleProfileChange}
                />
              </label>
  
              <label>
                Phone Number
                <input
                  type="text"
                  name="phone_number"
                  value={profileForm.phone_number}
                  onChange={handleProfileChange}
                  placeholder="Enter phone number"
                />
              </label>
  
              <label>
                Date of Birth
                <input
                  type="date"
                  name="date_of_birth"
                  value={profileForm.date_of_birth || ""}
                  onChange={handleProfileChange}
                />
              </label>
  
              <button
                type="button"
                className="saveProfileButton"
                onClick={updateProfile}
                disabled={isSavingProfile}
              >
                <Save size={17} />
                {isSavingProfile ? "Saving..." : "Save changes"}
              </button>
            </div>
          </article>
  
          <article className="profilePanel passwordPanel">
            <div className="profilePanelTitle">
              <LockKeyhole size={24} />
              <div>
                <h3>Update Password</h3>
                <p>Change your account password.</p>
              </div>
            </div>
  
            <div className="passwordForm">
              <label>
                Current password
                <div className="inputWithIcon">
                  <input
                    type={showPassword.current ? "text" : "password"}
                    name="current_password"
                    value={passwordForm.current_password}
                    onChange={handlePasswordChange}
                    placeholder="Enter current password"
                  />
  
                  <button
                    type="button"
                    className="passwordEyeButton"
                    onClick={() => togglePasswordVisibility("current")}
                  >
                    {showPassword.current ? (
                      <Eye size={19} />
                    ) : (
                      <EyeOff size={19} />
                    )}
                  </button>
                </div>
              </label>
  
              <label>
                New password
                <div className="inputWithIcon">
                  <input
                    type={showPassword.new ? "text" : "password"}
                    name="new_password"
                    value={passwordForm.new_password}
                    onChange={handlePasswordChange}
                    placeholder="Enter new password"
                  />
  
                  <button
                    type="button"
                    className="passwordEyeButton"
                    onClick={() => togglePasswordVisibility("new")}
                  >
                    {showPassword.new ? <Eye size={19} /> : <EyeOff size={19} />}
                  </button>
                </div>
              </label>
  
              <label>
                Confirm new password
                <div className="inputWithIcon">
                  <input
                    type={showPassword.confirm ? "text" : "password"}
                    name="confirm_password"
                    value={passwordForm.confirm_password}
                    onChange={handlePasswordChange}
                    placeholder="Confirm new password"
                  />
  
                  <button
                    type="button"
                    className="passwordEyeButton"
                    onClick={() => togglePasswordVisibility("confirm")}
                  >
                    {showPassword.confirm ? (
                      <Eye size={19} />
                    ) : (
                      <EyeOff size={19} />
                    )}
                  </button>
                </div>
              </label>
  
              <button
                type="button"
                className="updatePasswordButton"
                onClick={updatePassword}
                disabled={isSavingPassword}
              >
                {isSavingPassword ? "Updating..." : "Update password"}
              </button>
            </div>
          </article>
        </div>
      </section>
    );
  }
  function SettingsPage({ isDarkMode, setIsDarkMode, setActivePage }) {
    const [settingsAlert, setSettingsAlert] = useState({
      open: false,
      type: "warning",
      title: "",
      message: "",
    });
  
    const [settingsForm, setSettingsForm] = useState({
      language: "English Philippines",
      booking_reminders: true,
      payment_updates: true,
      promos: true,
      studio_announcements: false,
      reminder_time: "1 day before",
      default_contact: "Email",
      show_profile_info: true,
    });
  
    const showSettingsAlert = (title, message, type = "warning") => {
      setSettingsAlert({
        open: true,
        type,
        title,
        message,
      });
    };
  
    const closeSettingsAlert = () => {
      setSettingsAlert({
        open: false,
        type: "warning",
        title: "",
        message: "",
      });
    };
  
    const handleSettingChange = (event) => {
      const { name, value, type, checked } = event.target;
  
      setSettingsForm((prev) => ({
        ...prev,
        [name]: type === "checkbox" ? checked : value,
      }));
    };
  
    const saveSettings = () => {
      localStorage.setItem("cavUserSettings", JSON.stringify(settingsForm));
  
      showSettingsAlert(
        "Settings Saved",
        "Your account settings have been saved successfully.",
        "success"
      );
    };
  
    const logoutAllDevices = () => {
      localStorage.removeItem("customer");
      localStorage.removeItem("user");
      localStorage.removeItem("loggedInCustomer");
  
      showSettingsAlert(
        "Logged Out",
        "You have been logged out from this browser.",
        "success"
      );
  
      setTimeout(() => {
        window.location.reload();
      }, 900);
    };
  
    return (
      <section className="settingsPage">
        <ModernAlert
          open={settingsAlert.open}
          type={settingsAlert.type}
          title={settingsAlert.title}
          message={settingsAlert.message}
          onClose={closeSettingsAlert}
        />
  
        <div className="settingsHeader">
          <div>
            <span className="sectionEyebrow">Account settings</span>
            <h2>Settings</h2>
            <p>Manage how your dashboard behaves.</p>
          </div>
  
          <button type="button" className="saveSettingsButton" onClick={saveSettings}>
            <Save size={17} />
            Save settings
          </button>
        </div>
  
        <div className="settingsGrid">
          <article className="settingsPanel">
            <div className="settingsPanelTitle">
              <Settings2 size={24} />
              <div>
                <h3>Account Preferences</h3>
                <p>Control your app appearance and default options.</p>
              </div>
            </div>
  
            <div className="settingsList">
              <div className="settingsRow">
                <div className="settingsRowIcon">
                  <Moon size={21} />
                </div>
  
                <div>
                  <strong>Dark mode</strong>
                  <span>
                    {isDarkMode ? "Dark mode is enabled" : "Use normal light mode"}
                  </span>
                </div>
  
                <label className="switch smallSwitch">
                  <input
                    type="checkbox"
                    checked={isDarkMode}
                    onChange={() => setIsDarkMode(!isDarkMode)}
                  />
                  <span></span>
                </label>
              </div>
  
              <div className="settingsRow">
                <div className="settingsRowIcon">
                  <Globe size={21} />
                </div>
  
                <div>
                  <strong>Language</strong>
                  <span>Choose your preferred language.</span>
                </div>
  
                <select
                  name="language"
                  value={settingsForm.language}
                  onChange={handleSettingChange}
                >
                  <option>English Philippines</option>
                  <option>Filipino</option>
                </select>
              </div>
  
              <div className="settingsRow">
                <div className="settingsRowIcon">
                  <Phone size={21} />
                </div>
  
                <div>
                  <strong>Default contact method</strong>
                  <span>How CAV should contact you.</span>
                </div>
  
                <select
                  name="default_contact"
                  value={settingsForm.default_contact}
                  onChange={handleSettingChange}
                >
                  <option>Email</option>
                  <option>Phone</option>
                </select>
              </div>
            </div>
          </article>
  
          <article className="settingsPanel">
            <div className="settingsPanelTitle">
              <Bell size={24} />
              <div>
                <h3>Notification Preferences</h3>
                <p>Choose what notifications you want to receive.</p>
              </div>
            </div>
  
            <div className="settingsList">
              <div className="settingsRow">
                <div>
                  <strong>Booking reminders</strong>
                  <span>Receive reminders for upcoming sessions.</span>
                </div>
  
                <label className="switch smallSwitch">
                  <input
                    type="checkbox"
                    name="booking_reminders"
                    checked={settingsForm.booking_reminders}
                    onChange={handleSettingChange}
                  />
                  <span></span>
                </label>
              </div>
  
              <div className="settingsRow">
                <div>
                  <strong>Payment updates</strong>
                  <span>Get alerts when payment is verified.</span>
                </div>
  
                <label className="switch smallSwitch">
                  <input
                    type="checkbox"
                    name="payment_updates"
                    checked={settingsForm.payment_updates}
                    onChange={handleSettingChange}
                  />
                  <span></span>
                </label>
              </div>
  
              <div className="settingsRow">
                <div>
                  <strong>Promotions and offers</strong>
                  <span>Receive promos from CAV Photo Studio and Cafe.</span>
                </div>
  
                <label className="switch smallSwitch">
                  <input
                    type="checkbox"
                    name="promos"
                    checked={settingsForm.promos}
                    onChange={handleSettingChange}
                  />
                  <span></span>
                </label>
              </div>
  
              <div className="settingsRow">
                <div>
                  <strong>Studio announcements</strong>
                  <span>Important updates about studio schedules.</span>
                </div>
  
                <label className="switch smallSwitch">
                  <input
                    type="checkbox"
                    name="studio_announcements"
                    checked={settingsForm.studio_announcements}
                    onChange={handleSettingChange}
                  />
                  <span></span>
                </label>
              </div>
            </div>
          </article>
  
          <article className="settingsPanel">
            <div className="settingsPanelTitle">
              <CalendarDays size={24} />
              <div>
                <h3>Booking Reminder Settings</h3>
                <p>Manage your session reminder schedule.</p>
              </div>
            </div>
  
            <div className="settingsList">
              <div className="settingsRow">
                <div>
                  <strong>Reminder schedule</strong>
                  <span>When should we remind you?</span>
                </div>
  
                <select
                  name="reminder_time"
                  value={settingsForm.reminder_time}
                  onChange={handleSettingChange}
                >
                  <option>1 day before</option>
                  <option>3 hours before</option>
                  <option>1 hour before</option>
                </select>
              </div>
  
              <div className="settingsRow">
                <div>
                  <strong>Manage password</strong>
                  <span>Go to Profile to update your password.</span>
                </div>
  
                <button
                  type="button"
                  className="settingsSmallButton"
                  onClick={() => setActivePage("profile")}
                >
                  Open Profile
                </button>
              </div>
            </div>
          </article>
  
          <article className="settingsPanel">
            <div className="settingsPanelTitle">
              <ShieldCheck size={24} />
              <div>
                <h3>Privacy Settings</h3>
                <p>Manage your privacy and account data.</p>
              </div>
            </div>
  
            <div className="settingsList">
              <div className="settingsRow">
                <div>
                  <strong>Show profile information</strong>
                  <span>Allow your profile details to appear in dashboard.</span>
                </div>
  
                <label className="switch smallSwitch">
                  <input
                    type="checkbox"
                    name="show_profile_info"
                    checked={settingsForm.show_profile_info}
                    onChange={handleSettingChange}
                  />
                  <span></span>
                </label>
              </div>
  
              <div className="settingsRow">
                <div>
                  <strong>Privacy policy</strong>
                  <span>Read how CAV handles your information.</span>
                </div>
  
                <ChevronRight size={22} />
              </div>
            </div>
          </article>
  
          <article className="settingsPanel dangerSettingsPanel">
            <div className="settingsPanelTitle">
              <Trash2 size={24} />
              <div>
                <h3>Danger Zone</h3>
                <p>Account actions that need extra care.</p>
              </div>
            </div>
  
            <div className="settingsList">
              <div className="settingsRow">
                <div>
                  <strong>Logout from all devices</strong>
                  <span>Sign out from this browser session.</span>
                </div>
  
                <button
                  type="button"
                  className="settingsSmallButton"
                  onClick={logoutAllDevices}
                >
                  Logout
                </button>
              </div>
  
              <div className="settingsRow">
                <div>
                  <strong>Delete account</strong>
                  <span>Permanently delete your CAV customer account.</span>
                </div>
  
                <button
                  type="button"
                  className="deleteAccountButton"
                  onClick={() =>
                    showSettingsAlert(
                      "Delete Account",
                      "Delete account is not yet connected to backend."
                    )
                  }
                >
                  Delete
                </button>
              </div>
            </div>
          </article>
        </div>
      </section>
    );
  }
function PlaceholderPage({ title }) {
    return (
        <section className="myBookingsPage">
            <div className="myBookingsHeader">
                <div>
                    <span className="sectionEyebrow">Page</span>
                    <h2>{title}</h2>
                    <p>This page is not built yet.</p>
                </div>
            </div>
        </section>
    );
}

function UserDash() {
    const [sidebarOpen, setSidebarOpen] = useState(true);
    const [activePage, setActivePage] = useState("dashboard");
    const [isDarkMode, setIsDarkMode] = useState(() => {
        return localStorage.getItem("cavDarkMode") === "true";
    });
    const handleNavClick = (pageId) => {
        setActivePage(pageId);
    };
    useEffect(() => {
        localStorage.setItem("cavDarkMode", isDarkMode ? "true" : "false");
    }, [isDarkMode]);
    const renderPage = () => {
        if (activePage === "dashboard") {
            return <DashboardPage setActivePage={setActivePage} />;
        }

        if (activePage === "book") {
            return <BookSessionPage setActivePage={setActivePage} />;
        }

        if (activePage === "bookings") {
            return <MyBookingsPage />;
        }

        if (activePage === "packages") {
            return <PackagesPage setActivePage={setActivePage} />;
        }

        if (activePage === "profile") {
            return (
                <ProfilePage
                    setActivePage={setActivePage}
                    isDarkMode={isDarkMode}
                    setIsDarkMode={setIsDarkMode}
                />
            );
        }
        if (activePage === "settings") {
            return (
              <SettingsPage
                isDarkMode={isDarkMode}
                setIsDarkMode={setIsDarkMode}
                setActivePage={setActivePage}
              />
            );
          }
        return <DashboardPage setActivePage={setActivePage} />;
    };

    return (
        <main
            className={`userDashPage ${sidebarOpen ? "sidebarOpen" : "sidebarCollapsed"
                } ${isDarkMode ? "darkMode" : ""}`}
        >
            <aside className="sidebar">
                <div className="sidebarTopSection">
                    <div className="sidebarHeader">
                        <button
                            className="sidebarToggleButton"
                            type="button"
                            onClick={() => setSidebarOpen(!sidebarOpen)}
                            aria-label="Toggle sidebar"
                        >
                            <Menu size={28} />
                        </button>

                        <div className="sidebarLogo">
                            <div className="logoText">
                                C<span>A</span>V
                            </div>
                            <p>PHOTO STUDIO & CAFE</p>
                        </div>
                    </div>

                    <nav className="sidebarNav">
                        {navItems.map(({ id, label, icon: Icon }) => (
                            <button
                                type="button"
                                key={id}
                                className={activePage === id ? "activeSideLink" : ""}
                                onClick={() => handleNavClick(id)}
                                title={!sidebarOpen ? label : ""}
                            >
                                <Icon size={24} />
                                <span>{label}</span>
                            </button>
                        ))}
                    </nav>
                </div>

                <div className="sidebarBottomSection">
                    <div className="sidebarPromo">
                        <h3>
                            <Camera size={28} />
                            <span>
                                Capture moments,
                                <br />
                                Create memories.
                            </span>
                        </h3>

                        <p>Book your session today and let us tell your stories</p>

                        <button type="button" onClick={() => handleNavClick("book")}>
                            Book a session
                        </button>
                    </div>

                    <button className="logoutButton" type="button">
                        <LogOut size={26} />
                        <span>Log out</span>
                    </button>
                </div>
            </aside>

            <section className="dashboardMain">
                <header className="topbar">
                    <div className="pageTitle">
                        <h1>{getPageTitle(activePage)}</h1>
                    </div>

                    <div className="topbarRight">
                        <div className="searchBox">
                            <input type="text" placeholder="search package, session...." />
                            <Search size={34} />
                        </div>

                        <button className="notificationButton" type="button">
                            <Bell size={30} />
                        </button>

                        <div className="profileBox">
                            <div className="avatar">👩</div>
                            <span>Kyla</span>
                            <ChevronDown size={24} />
                        </div>
                    </div>
                </header>

                {renderPage()}
            </section>
        </main>
    );
}

export default UserDash;
import React, { useEffect, useMemo, useState } from "react";
import {
  LayoutDashboard,
  ShoppingCart,
  CalendarDays,
  PackageCheck,
  LogOut,
  Search,
  Bell,
  UserRound,
  PhilippinePeso,
  Receipt,
  Boxes,
  AlertTriangle,
  TrendingUp,
  Coffee,
  Camera,
  ClipboardList,
  Plus,
  Filter,
} from "lucide-react";
import "./adminDashboard.css";
const API_BASE_URL = "http://localhost:5001";
const posTransactions = [
  {
    id: "POS-1001",
    customer: "Kyla Tomoc",
    item: "Iced Coffee",
    category: "Cafe",
    quantity: 2,
    payment: "Cash",
    total: 240,
    status: "Paid",
    date: "May 15, 2026",
  },
  {
    id: "POS-1002",
    customer: "Walk-in Customer",
    item: "Caramel Latte",
    category: "Cafe",
    quantity: 1,
    payment: "GCash",
    total: 150,
    status: "Paid",
    date: "May 15, 2026",
  },
  {
    id: "POS-1003",
    customer: "Angela Cruz",
    item: "Pastry Snack",
    category: "Cafe",
    quantity: 3,
    payment: "Cash",
    total: 285,
    status: "Paid",
    date: "May 14, 2026",
  },
];


const inventoryItems = [
  {
    id: "INV-001",
    item: "Coffee Beans",
    category: "Cafe Supply",
    stock: 18,
    unit: "packs",
    reorderLevel: 10,
    status: "In Stock",
  },
  {
    id: "INV-002",
    item: "Photo Paper A4",
    category: "Studio Supply",
    stock: 7,
    unit: "packs",
    reorderLevel: 10,
    status: "Low Stock",
  },
  {
    id: "INV-003",
    item: "4R Photo Paper",
    category: "Studio Supply",
    stock: 25,
    unit: "packs",
    reorderLevel: 10,
    status: "In Stock",
  },
  {
    id: "INV-004",
    item: "Wallet Print Paper",
    category: "Studio Supply",
    stock: 5,
    unit: "packs",
    reorderLevel: 10,
    status: "Low Stock",
  },
  {
    id: "INV-005",
    item: "Milk",
    category: "Cafe Supply",
    stock: 12,
    unit: "cartons",
    reorderLevel: 8,
    status: "In Stock",
  },
];

function formatPeso(amount) {
  return `₱ ${Number(amount).toLocaleString("en-PH")}`;
}

function StatusBadge({ status }) {
  const className = status.toLowerCase().replaceAll(" ", "-");

  return <span className={`adminStatus ${className}`}>{status}</span>;
}

function AdminDashboard() {
  const [activePage, setActivePage] = useState("overview");
  const [searchTerm, setSearchTerm] = useState("");
  const [bookingTransactions, setBookingTransactions] = useState([]);
  const [isBookingLoading, setIsBookingLoading] = useState(false);
  const [bookingError, setBookingError] = useState("");
  const [updatingStatusId, setUpdatingStatusId] = useState("");
  const admin = JSON.parse(localStorage.getItem("admin")) || {
    full_name: "CAV Admin",
    role: "admin",
  };

  const totals = useMemo(() => {
    const posSales = posTransactions.reduce((sum, item) => sum + item.total, 0);
  
    const bookingRevenue = bookingTransactions.reduce(
      (sum, item) => sum + Number(item.downpayment || 0),
      0
    );
  
    const lowStock = inventoryItems.filter(
      (item) => item.stock <= item.reorderLevel
    ).length;
  
    return {
      posSales,
      bookingRevenue,
      totalBookings: bookingTransactions.length,
      lowStock,
    };
  }, [bookingTransactions]);

  const filteredPos = posTransactions.filter((item) =>
    `${item.id} ${item.customer} ${item.item} ${item.payment}`
      .toLowerCase()
      .includes(searchTerm.toLowerCase())
  );

  const filteredBookings = bookingTransactions.filter((item) =>
    `${item.id} ${item.customer} ${item.packageName} ${item.bookingStatus}`
      .toLowerCase()
      .includes(searchTerm.toLowerCase())
  );

  const filteredInventory = inventoryItems.filter((item) =>
    `${item.id} ${item.item} ${item.category} ${item.status}`
      .toLowerCase()
      .includes(searchTerm.toLowerCase())
  );
  const formatDate = (dateValue) => {
    if (!dateValue) return "No date";

    const date = new Date(dateValue);

    if (Number.isNaN(date.getTime())) {
      return dateValue;
    }

    return date.toLocaleDateString("en-PH", {
      month: "long",
      day: "numeric",
      year: "numeric",
    });
  };

  const formatTime = (timeValue) => {
    if (!timeValue) return "";

    const parts = String(timeValue).split(":");

    if (parts.length < 2) return timeValue;

    let hours = Number(parts[0]);
    const minutes = parts[1];
    const ampm = hours >= 12 ? "PM" : "AM";

    hours = hours % 12;
    hours = hours || 12;

    return `${hours}:${minutes} ${ampm}`;
  };
  const updateBookingTransactionStatus = async (bookingId, field, value) => {
    try {
      setUpdatingStatusId(`${bookingId}-${field}`);
      setBookingError("");
  
      const payload =
        field === "bookingStatus"
          ? { booking_status: value }
          : { payment_status: value };
  
      const response = await fetch(
        `${API_BASE_URL}/admin/bookings/${bookingId}/status`,
        {
          method: "PUT",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify(payload),
        }
      );
  
      const result = await response.json();
  
      if (!result.success) {
        setBookingError(result.message || "Unable to update status.");
        return;
      }
  
      setBookingTransactions((previousBookings) =>
        previousBookings.map((booking) =>
          booking.booking_id === bookingId
            ? {
                ...booking,
                [field]: value,
              }
            : booking
        )
      );
    } catch (error) {
      console.error("Update status error:", error);
  
      setBookingError(
        "Connection error. Make sure your backend is running on port 5001."
      );
    } finally {
      setUpdatingStatusId("");
    }
  };
  const loadBookingTransactions = async () => {
    try {
      setIsBookingLoading(true);
      setBookingError("");
  
      const response = await fetch(`${API_BASE_URL}/admin/bookings`);
      const result = await response.json();
  
      console.log("ADMIN BOOKINGS RESULT:", result);
  
      if (!result.success) {
        setBookingError(result.message || "Unable to load booking records.");
        setBookingTransactions([]);
        return;
      }
  
      const bookingsArray = Array.isArray(result.bookings) ? result.bookings : [];
  
      const formattedBookings = bookingsArray.map((booking) => ({
        id: `BK-${String(booking.booking_id).padStart(4, "0")}`,
        booking_id: booking.booking_id,
        customer_id: booking.customer_id,
  
        customer: booking.customer_name || `Customer #${booking.customer_id}`,
        customer_email: booking.customer_email || "No email",
  
        packageName: booking.package_name || "No package",
        guests: booking.guests || "",
        duration: booking.duration || "",
        package_price: Number(booking.package_price || 0),
        customer_notes: booking.customer_notes || "No notes added.",
  
        date: formatDate(booking.booking_date),
        time: `${formatTime(booking.booking_time_start)} - ${formatTime(
          booking.booking_time_end
        )}`,
  
        payment: booking.payment_method || "GCash",
        downpayment: Number(booking.downpayment_amount || 0),
        balance: Number(booking.balance_amount || 0),
  
        bookingStatus: booking.booking_status || "Pending",
        paymentStatus: booking.payment_status || "Pending",
  
        proof_of_payment: booking.proof_of_payment || "",
        created_at: booking.created_at || "",
        updated_at: booking.updated_at || "",
      }));
  
      setBookingTransactions(formattedBookings);
    } catch (error) {
      console.error("Load booking transactions error:", error);
  
      setBookingError(
        "Connection error. Make sure your backend is running on port 5001."
      );
  
      setBookingTransactions([]);
    } finally {
      setIsBookingLoading(false);
    }
  };
  useEffect(() => {
    loadBookingTransactions();
  }, []);
  const handleLogout = () => {
    localStorage.removeItem("admin");
    window.location.reload();
  };

  return (
    <main className="adminDashPage">
      <aside className="adminSidebar">
        <div className="adminSidebarLogo">
          <div className="adminDashLogo">
            C<span>A</span>V
          </div>
          <p>ADMIN PANEL</p>
        </div>

        <nav className="adminNav">
          <button
            className={activePage === "overview" ? "active" : ""}
            onClick={() => setActivePage("overview")}
            type="button"
          >
            <LayoutDashboard size={21} />
            Overview
          </button>

          <button
            className={activePage === "pos" ? "active" : ""}
            onClick={() => setActivePage("pos")}
            type="button"
          >
            <ShoppingCart size={21} />
            POS Transactions
          </button>

          <button
            className={activePage === "bookings" ? "active" : ""}
            onClick={() => setActivePage("bookings")}
            type="button"
          >
            <CalendarDays size={21} />
            Booking Transactions
          </button>

          <button
            className={activePage === "inventory" ? "active" : ""}
            onClick={() => setActivePage("inventory")}
            type="button"
          >
            <PackageCheck size={21} />
            Inventory / Stock
          </button>
        </nav>

        <button className="adminLogoutButton" onClick={handleLogout} type="button">
          <LogOut size={21} />
          Log out
        </button>
      </aside>

      <section className="adminMain">
        <header className="adminTopbar">
          <div>
            <span className="adminEyebrow">Admin Dashboard</span>
            <h1>
              {activePage === "overview" && "Dashboard Overview"}
              {activePage === "pos" && "Point of Sale Transactions"}
              {activePage === "bookings" && "Booking Transactions"}
              {activePage === "inventory" && "Inventory and Stock"}
            </h1>
          </div>

          <div className="adminTopbarActions">
            <div className="adminSearchBox">
              <Search size={22} />
              <input
                type="text"
                placeholder="Search records..."
                value={searchTerm}
                onChange={(event) => setSearchTerm(event.target.value)}
              />
            </div>

            <button className="adminIconButton" type="button">
              <Bell size={22} />
            </button>

            <div className="adminProfileBox">
              <div className="adminAvatar">
                <UserRound size={21} />
              </div>
              <div>
                <strong>{admin.full_name}</strong>
                <span>{admin.role}</span>
              </div>
            </div>
          </div>
        </header>

        {activePage === "overview" && (
          <>
            <section className="adminStatsGrid">
              <article className="adminStatCard">
                <div className="adminStatIcon sales">
                  <PhilippinePeso size={24} />
                </div>
                <div>
                  <span>POS Sales</span>
                  <strong>{formatPeso(totals.posSales)}</strong>
                  <p>Today&apos;s cafe sales</p>
                </div>
              </article>

              <article className="adminStatCard">
                <div className="adminStatIcon bookings">
                  <Receipt size={24} />
                </div>
                <div>
                  <span>Booking Revenue</span>
                  <strong>{formatPeso(totals.bookingRevenue)}</strong>
                  <p>Total downpayments</p>
                </div>
              </article>

              <article className="adminStatCard">
                <div className="adminStatIcon sessions">
                  <CalendarDays size={24} />
                </div>
                <div>
                  <span>Total Bookings</span>
                  <strong>{totals.totalBookings}</strong>
                  <p>All booking records</p>
                </div>
              </article>

              <article className="adminStatCard">
                <div className="adminStatIcon stock">
                  <AlertTriangle size={24} />
                </div>
                <div>
                  <span>Low Stock</span>
                  <strong>{totals.lowStock}</strong>
                  <p>Needs restocking</p>
                </div>
              </article>
            </section>

            <section className="adminOverviewGrid">
              <article className="adminPanel">
                <div className="adminPanelHeader">
                  <div>
                    <h2>Recent POS Transactions</h2>
                    <p>Latest cafe sales and payments.</p>
                  </div>
                  <button onClick={() => setActivePage("pos")} type="button">
                    View all
                  </button>
                </div>

                <div className="adminMiniList">
                  {posTransactions.slice(0, 3).map((item) => (
                    <div className="adminMiniItem" key={item.id}>
                      <div className="miniIcon coffee">
                        <Coffee size={20} />
                      </div>
                      <div>
                        <strong>{item.item}</strong>
                        <span>
                          {item.customer} • {item.date}
                        </span>
                      </div>
                      <b>{formatPeso(item.total)}</b>
                    </div>
                  ))}
                </div>
              </article>

              <article className="adminPanel">
                <div className="adminPanelHeader">
                  <div>
                    <h2>Recent Booking Transactions</h2>
                    <p>Latest studio session bookings.</p>
                  </div>
                  <button onClick={() => setActivePage("bookings")} type="button">
                    View all
                  </button>
                </div>

                <div className="adminMiniList">
                  {bookingTransactions.slice(0, 3).map((item) => (
                    <div className="adminMiniItem" key={item.id}>
                      <div className="miniIcon camera">
                        <Camera size={20} />
                      </div>
                      <div>
                        <strong>{item.packageName}</strong>
                        <span>
                          {item.customer} • {item.date}
                        </span>
                      </div>
                      <StatusBadge status={item.bookingStatus} />
                    </div>
                  ))}
                </div>
              </article>
            </section>

            <section className="adminPanel">
              <div className="adminPanelHeader">
                <div>
                  <h2>Inventory Alerts</h2>
                  <p>Items that are below or near reorder level.</p>
                </div>
                <button onClick={() => setActivePage("inventory")} type="button">
                  Manage stock
                </button>
              </div>

              <div className="adminStockAlertGrid">
                {inventoryItems
                  .filter((item) => item.stock <= item.reorderLevel)
                  .map((item) => (
                    <article className="adminStockAlert" key={item.id}>
                      <AlertTriangle size={22} />
                      <div>
                        <strong>{item.item}</strong>
                        <p>
                          {item.stock} {item.unit} remaining
                        </p>
                      </div>
                    </article>
                  ))}
              </div>
            </section>
          </>
        )}

        {activePage === "pos" && (
          <section className="adminPanel">
            <div className="adminPanelHeader">
              <div>
                <h2>Point of Sale Transactions</h2>
                <p>Track cafe sales, payment method, and daily transactions.</p>
              </div>

              <div className="adminPanelActions">
                <button type="button">
                  <Filter size={17} />
                  Filter
                </button>
                <button type="button" className="primaryAdminButton">
                  <Plus size={17} />
                  New POS
                </button>
              </div>
            </div>

            <div className="adminTableWrap">
              <table className="adminTable">
                <thead>
                  <tr>
                    <th>Transaction ID</th>
                    <th>Customer</th>
                    <th>Item</th>
                    <th>Category</th>
                    <th>Qty</th>
                    <th>Payment</th>
                    <th>Total</th>
                    <th>Status</th>
                    <th>Date</th>
                  </tr>
                </thead>

                <tbody>
                  {filteredPos.map((item) => (
                    <tr key={item.id}>
                      <td>{item.id}</td>
                      <td>{item.customer}</td>
                      <td>{item.item}</td>
                      <td>{item.category}</td>
                      <td>{item.quantity}</td>
                      <td>{item.payment}</td>
                      <td>{formatPeso(item.total)}</td>
                      <td>
                        <StatusBadge status={item.status} />
                      </td>
                      <td>{item.date}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </section>
        )}

        {activePage === "bookings" && (
          <section className="adminPanel">
            <div className="adminPanelHeader">
              <div>
                <h2>Booking Transactions</h2>
                <p>Monitor customer bookings, payments, and session status.</p>
              </div>

              <div className="adminPanelActions">
                <button type="button">
                  <Filter size={17} />
                  Filter
                </button>
                <button
  type="button"
  className="primaryAdminButton"
  onClick={loadBookingTransactions}
>
  Refresh
</button>
              </div>
            </div>

            <div className="adminTableWrap">
              <table className="adminTable">
                <thead>
                  <tr>
                    <th>Booking ID</th>
                    <th>Customer</th>
                    <th>Package</th>
                    <th>Date</th>
                    <th>Time</th>
                    <th>Payment</th>
                    <th>Downpayment</th>
                    <th>Balance</th>
                    <th>Booking</th>
                    <th>Payment Status</th>
                  </tr>
                </thead>

                <tbody>
                  {isBookingLoading ? (
                    <tr>
                      <td colSpan="10">Loading booking records...</td>
                    </tr>
                  ) : bookingError ? (
                    <tr>
                      <td colSpan="10">{bookingError}</td>
                    </tr>
                  ) : filteredBookings.length === 0 ? (
                    <tr>
                      <td colSpan="10">No booking records found.</td>
                    </tr>
                  ) : (
                    filteredBookings.map((item) => (
                      <tr key={item.booking_id}>
                        <td>{item.id}</td>
                        <td>
                          <strong>{item.customer}</strong>
                          <br />
                          <span>{item.customer_email}</span>
                        </td>
                        <td>{item.packageName}</td>
                        <td>{item.date}</td>
                        <td>{item.time}</td>
                        <td>{item.payment}</td>
                        <td>{formatPeso(item.downpayment)}</td>
                        <td>{formatPeso(item.balance)}</td>
                        <td>
  <select
    className={`adminStatusSelect ${String(item.bookingStatus)
      .toLowerCase()
      .replaceAll(" ", "-")}`}
    value={item.bookingStatus}
    disabled={updatingStatusId === `${item.booking_id}-bookingStatus`}
    onChange={(event) =>
      updateBookingTransactionStatus(
        item.booking_id,
        "bookingStatus",
        event.target.value
      )
    }
  >
    <option value="Pending">Pending</option>
    <option value="Confirmed">Confirmed</option>
    <option value="Completed">Completed</option>
  </select>
</td>

<td>
  <select
    className={`adminStatusSelect ${String(item.paymentStatus)
      .toLowerCase()
      .replaceAll(" ", "-")}`}
    value={item.paymentStatus}
    disabled={updatingStatusId === `${item.booking_id}-paymentStatus`}
    onChange={(event) =>
      updateBookingTransactionStatus(
        item.booking_id,
        "paymentStatus",
        event.target.value
      )
    }
  >
    <option value="Pending">Pending</option>
    <option value="Paid">Paid</option>
  </select>
</td>
                      </tr>
                    ))
                  )}
                </tbody>
              </table>
            </div>
          </section>
        )}

        {activePage === "inventory" && (
          <section className="adminPanel">
            <div className="adminPanelHeader">
              <div>
                <h2>Inventory / Stock</h2>
                <p>Manage cafe supplies and studio materials.</p>
              </div>

              <div className="adminPanelActions">
                <button type="button">
                  <Filter size={17} />
                  Filter
                </button>
                <button type="button" className="primaryAdminButton">
                  <Plus size={17} />
                  Add Stock
                </button>
              </div>
            </div>

            <div className="inventoryCardsGrid">
              {filteredInventory.map((item) => (
                <article className="inventoryCard" key={item.id}>
                  <div className="inventoryCardTop">
                    <div className="inventoryIcon">
                      <Boxes size={23} />
                    </div>
                    <StatusBadge status={item.status} />
                  </div>

                  <h3>{item.item}</h3>
                  <p>{item.category}</p>

                  <div className="stockProgressInfo">
                    <span>
                      Stock: {item.stock} {item.unit}
                    </span>
                    <span>Reorder: {item.reorderLevel}</span>
                  </div>

                  <div className="stockProgress">
                    <div
                      style={{
                        width: `${Math.min(
                          (item.stock / (item.reorderLevel * 2)) * 100,
                          100
                        )}%`,
                      }}
                    ></div>
                  </div>

                  <button className="stockUpdateButton" type="button">
                    Update Stock
                  </button>
                </article>
              ))}
            </div>
          </section>
        )}
      </section>
    </main>
  );
}

export default AdminDashboard;
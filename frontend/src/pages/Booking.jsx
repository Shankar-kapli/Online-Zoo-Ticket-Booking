import axios from "axios";
import { useState, useEffect, useRef, useCallback } from "react";
import { useNavigate, useSearchParams } from "react-router-dom";
import { Html5QrcodeScanner } from "html5-qrcode";

function Booking() {
  const [form, setForm] = useState({ date: "", tickets: "" });
  const [category, setCategory] = useState("");
  const [showSummary, setShowSummary] = useState(false);
  const [ratePerTicket, setRatePerTicket] = useState(100);
  const [totalPrice, setTotalPrice] = useState(0);
  const [showPayment, setShowPayment] = useState(false);
  const [paymentStatus, setPaymentStatus] = useState("pending");
  const [qrError, setQrError] = useState("");
  const scannerRef = useRef(null);
  const html5QrcodeScannerRef = useRef(null);
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();

  useEffect(() => {
    const storedUser = JSON.parse(localStorage.getItem("zooUser") || "null");
    if (!storedUser) {
      navigate("/login");
      return;
    }

    const cat = searchParams.get("category");
    if (!cat) {
      navigate("/animals");
      return;
    }
    setCategory(cat);

    // Set default rates based on category
    const rates = {
      "Premium": 200,
      "Standard": 150,
      "Basic": 100
    };
    setRatePerTicket(rates[cat] || 100);
  }, [searchParams, navigate]);

  useEffect(() => {
    const tickets = parseInt(form.tickets) || 0;
    setTotalPrice(tickets * ratePerTicket);
  }, [form.tickets, ratePerTicket]);

  // Cleanup scanner on unmount
  useEffect(() => {
    return () => {
      if (html5QrcodeScannerRef.current) {
        try {
          html5QrcodeScannerRef.current.clear().catch(() => {});
        } catch (e) {}
      }
    };
  }, []);

  const confirmBooking = () => {
    if (!form.date || !form.tickets) {
      alert("Please select a date and number of tickets.");
      return;
    }
    setShowSummary(true);
  };

  const handlePayment = () => {
    const storedUser = JSON.parse(localStorage.getItem("zooUser") || "null");
    if (!storedUser) {
      alert("Please login first.");
      navigate("/login");
      return;
    }

    // Show payment modal with QR scanner
    setShowPayment(true);
    setPaymentStatus("pending");
    setQrError("");
  };

  const saveBookingAndShowTicket = (paymentId) => {
    const storedUser = JSON.parse(localStorage.getItem("zooUser") || "null");

    const bookingData = {
      name: storedUser.name || storedUser.username,
      category: category,
      date: form.date,
      tickets: form.tickets,
      people: form.tickets,
      price: totalPrice,
      paymentId: paymentId || "CASH_" + Date.now()
    };

    axios.post("http://localhost:3001/booking", bookingData)
      .then(() => {
        setShowPayment(false);
        navigate('/ticket', { state: { booking: bookingData } });
      })
      .catch(() => {
        alert("Booking failed. Please try again.");
      });
  };

  // Start QR Scanner
  const startScanner = useCallback(() => {
    if (scannerRef.current && !html5QrcodeScannerRef.current) {
      setQrError("");
      
      const scanner = new Html5QrcodeScanner(
        "reader",
        {
          fps: 10,
          qrbox: { width: 250, height: 250 },
          aspectRatio: 1.0
        },
        /* verbose= */ false
      );

      html5QrcodeScannerRef.current = scanner;

      scanner.render(
        (decodedText) => {
          // QR code scanned successfully
          console.log("QR Scanned:", decodedText);
          setPaymentStatus("success");
          
          // Clear scanner
          scanner.clear().then(() => {
            html5QrcodeScannerRef.current = null;
          }).catch(() => {});

          // Simulate payment success after QR scan
          setTimeout(() => {
            saveBookingAndShowTicket("QR_" + decodedText.substring(0, 12));
          }, 500);
        },
        (error) => {
          console.warn("QR Scan error:", error);
          setQrError("Scan error: " + error);
        }
      );
    }
  }, []);

  // Auto-start scanner when payment modal opens
  useEffect(() => {
    if (showPayment && paymentStatus === "pending" && !html5QrcodeScannerRef.current) {
      startScanner();
    }
  }, [showPayment, paymentStatus, startScanner]);

  // Show Payment Modal with Scanner Image
  if (showPayment) {
    return (
      <div style={{
        position: "fixed",
        top: 0,
        left: 0,
        width: "100%",
        height: "100%",
        background: "rgba(0,0,0,0.85)",
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        zIndex: 9999,
        fontFamily: "'Poppins', sans-serif"
      }}>
        <div style={{
          background: "white",
          borderRadius: "24px",
          padding: "36px",
          maxWidth: "420px",
          width: "90%",
          textAlign: "center",
          position: "relative"
        }}>
          {/* Close Button */}
          <button
            onClick={() => {
              setShowPayment(false);
            }}
            style={{
              position: "absolute",
              top: "16px",
              right: "16px",
              background: "#ff4444",
              border: "none",
              borderRadius: "50%",
              width: "36px",
              height: "36px",
              color: "white",
              fontSize: "18px",
              cursor: "pointer",
              display: "flex",
              alignItems: "center",
              justifyContent: "center"
            }}
          >
            ✕
          </button>

          {/* Payment Header */}
          <h2 style={{ margin: "0 0 8px", color: "#1e90ff", fontSize: "24px" }}>Payment</h2>
          <p style={{ color: "#666", marginTop: "0", fontSize: "14px", marginBottom: "24px" }}>Scan QR Code to Pay</p>

          {/* Payment Amount */}
          <div style={{
            background: "#f5f9ff",
            borderRadius: "16px",
            padding: "20px",
            marginBottom: "24px"
          }}>
            <p style={{ margin: "0", color: "#888", fontSize: "14px" }}>Pay Amount</p>
            <p style={{ margin: "8px 0 0", color: "#1e90ff", fontSize: "32px", fontWeight: "700" }}>₹{totalPrice}</p>
          </div>

          {/* Scanner Image */}
          <div style={{ marginBottom: "24px" }}>
            <img 
              src="/scaner.jpeg" 
              alt="Scan QR Code" 
              style={{
                width: "280px",
                height: "280px",
                objectFit: "contain",
                borderRadius: "16px",
                border: "2px solid #e0e0e0"
              }}
              onError={(e) => {
                e.target.src = "https://via.placeholder.com/280x280?text=QR+Code";
              }}
            />
          </div>

          {/* Payment Successful Button */}
          <button
            onClick={() => {
              setPaymentStatus("success");
              setTimeout(() => {
                saveBookingAndShowTicket("UPI_" + Date.now());
              }, 500);
            }}
            style={{
              width: "100%",
              padding: "16px",
              borderRadius: "14px",
              border: "none",
              background: "linear-gradient(135deg, #28a745 0%, #20c997 100%)",
              color: "white",
              fontSize: "18px",
              fontWeight: "700",
              cursor: "pointer",
              boxShadow: "0 8px 24px rgba(40,167,69,0.3)"
            }}
          >
            ✅ Payment Successful
          </button>

          <div style={{ marginTop: "20px", paddingTop: "16px", borderTop: "1px solid #eee" }}>
            <p style={{ margin: 0, color: "#999", fontSize: "11px" }}>
              Secure Payment | UPI / QR
            </p>
          </div>
        </div>
      </div>
    );
  }

  const storedUser = JSON.parse(localStorage.getItem("zooUser") || "null");

  // Summary View
  if (showSummary) {
    return (
      <div style={{
        background: "linear-gradient(135deg, #1e90ff 0%, #00d4ff 50%, #87ceeb 100%)",
        minHeight: "100vh",
        padding: "32px 16px",
        boxSizing: "border-box",
        fontFamily: "'Poppins', sans-serif"
      }}>
        <div style={{
          maxWidth: "540px",
          margin: "0 auto",
          background: "white",
          borderRadius: "24px",
          padding: "36px",
          boxShadow: "0 24px 70px rgba(0,0,0,0.16)"
        }}>
          <h1 style={{ fontSize: "36px", marginBottom: "10px", color: "#1e90ff", textAlign: "center" }}>Booking Summary</h1>
          <p style={{ color: "#555", marginBottom: "28px", textAlign: "center" }}>
            Please review your booking details before payment
          </p>

          <div style={{
            background: "#f5f9ff",
            borderRadius: "18px",
            padding: "24px",
            marginBottom: "28px"
          }}>
            <div style={{ marginBottom: "16px", paddingBottom: "16px", borderBottom: "1px solid #d0e8ff" }}>
              <p style={{ margin: "4px 0", color: "#888", fontSize: "14px" }}>Name</p>
              <p style={{ margin: "4px 0", color: "#1e90ff", fontWeight: "600", fontSize: "18px" }}>
                {storedUser?.name || storedUser?.username || "N/A"}
              </p>
            </div>

            <div style={{ marginBottom: "16px", paddingBottom: "16px", borderBottom: "1px solid #d0e8ff" }}>
              <p style={{ margin: "4px 0", color: "#888", fontSize: "14px" }}>Category</p>
              <p style={{ margin: "4px 0", color: "#1e90ff", fontWeight: "600", fontSize: "18px" }}>{category}</p>
            </div>

            <div style={{ marginBottom: "16px", paddingBottom: "16px", borderBottom: "1px solid #d0e8ff" }}>
              <p style={{ margin: "4px 0", color: "#888", fontSize: "14px" }}>Visit Date</p>
              <p style={{ margin: "4px 0", color: "#1e90ff", fontWeight: "600", fontSize: "18px" }}>{form.date}</p>
            </div>

            <div style={{ marginBottom: "16px", paddingBottom: "16px", borderBottom: "1px solid #d0e8ff" }}>
              <p style={{ margin: "4px 0", color: "#888", fontSize: "14px" }}>Number of People</p>
              <p style={{ margin: "4px 0", color: "#1e90ff", fontWeight: "600", fontSize: "18px" }}>{form.tickets}</p>
            </div>

            <div style={{ marginBottom: "16px", paddingBottom: "16px", borderBottom: "1px solid #d0e8ff" }}>
              <p style={{ margin: "4px 0", color: "#888", fontSize: "14px" }}>Rate per Ticket</p>
              <p style={{ margin: "4px 0", color: "#1e90ff", fontWeight: "600", fontSize: "18px" }}>₹{ratePerTicket}</p>
            </div>

            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", paddingTop: "8px" }}>
              <p style={{ margin: "4px 0", color: "#333", fontSize: "18px", fontWeight: "700" }}>Total Amount</p>
              <p style={{ margin: "4px 0", color: "#28a745", fontSize: "28px", fontWeight: "700" }}>₹{totalPrice}</p>
            </div>
          </div>

          <button
            onClick={handlePayment}
            style={{
              width: "100%",
              padding: "18px 0",
              borderRadius: "16px",
              border: "none",
              background: "linear-gradient(135deg, #28a745 0%, #20c997 100%)",
              color: "white",
              fontSize: "20px",
              fontWeight: "700",
              cursor: "pointer",
              boxShadow: "0 12px 30px rgba(40,167,69,0.32)",
              marginBottom: "12px"
            }}
          >
            💳 Pay Now with Razorpay
          </button>

          <button
            onClick={() => setShowSummary(false)}
            style={{
              width: "100%",
              padding: "14px 0",
              borderRadius: "14px",
              border: "none",
              background: "#6c757d",
              color: "white",
              fontSize: "16px",
              fontWeight: "600",
              cursor: "pointer",
              boxShadow: "0 6px 20px rgba(108,117,125,0.3)"
            }}
          >
            ← Back to Booking
          </button>
        </div>
      </div>
    );
  }

  // Booking Form View
  return (
    <div style={{
      background: "linear-gradient(135deg, #1e90ff 0%, #00d4ff 50%, #87ceeb 100%)",
      minHeight: "100vh",
      padding: "32px 16px",
      boxSizing: "border-box",
      fontFamily: "'Poppins', sans-serif"
    }}>
      <div style={{
        maxWidth: "540px",
        margin: "0 auto",
        background: "white",
        borderRadius: "24px",
        padding: "36px",
        boxShadow: "0 24px 70px rgba(0,0,0,0.16)"
      }}>
        <h1 style={{ fontSize: "36px", marginBottom: "10px", color: "#1e90ff" }}>Book Ticket</h1>
        <p style={{ color: "#555", marginBottom: "28px" }}>
          Booking for <strong>{category}</strong> category. Pick a date, choose tickets, and confirm.
        </p>

        <div style={{ marginBottom: "24px", padding: "22px", borderRadius: "18px", background: "#f5f9ff" }}>
          <h2 style={{ margin: "0 0 10px", color: "#0f3c83" }}>{category}</h2>
          <p style={{ margin: "8px 0", color: "#555" }}>Enjoy viewing all animals in this category!</p>
          <p style={{ margin: "8px 0", color: "#28a745", fontWeight: "600" }}>Rate: ₹{ratePerTicket} per ticket</p>
        </div>

        <label style={{ display: "block", marginBottom: "14px", color: "#555", fontWeight: "600" }}>Select Date</label>
        <input
          type="date"
          value={form.date}
          onChange={e => setForm({ ...form, date: e.target.value })}
          style={{ width: "100%", padding: "16px 18px", marginBottom: "20px", borderRadius: "14px", border: "2px solid #cde6ff", fontSize: "16px" }}
        />

        <label style={{ display: "block", marginBottom: "14px", color: "#555", fontWeight: "600" }}>Number of Tickets</label>
        <input
          type="number"
          min="1"
          value={form.tickets}
          onChange={e => setForm({ ...form, tickets: e.target.value })}
          style={{ width: "100%", padding: "16px 18px", marginBottom: "20px", borderRadius: "14px", border: "2px solid #cde6ff", fontSize: "16px" }}
        />

        {form.tickets > 0 && (
          <div style={{
            background: "#e8f5e9",
            borderRadius: "12px",
            padding: "16px",
            marginBottom: "20px",
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center"
          }}>
            <span style={{ color: "#28a745", fontWeight: "600" }}>Total:</span>
            <span style={{ color: "#28a745", fontWeight: "700", fontSize: "22px" }}>₹{totalPrice}</span>
          </div>
        )}

        <button
          onClick={confirmBooking}
          style={{
            width: "100%",
            padding: "18px 0",
            borderRadius: "16px",
            border: "none",
            background: "linear-gradient(135deg, #1e90ff 0%, #00d4ff 100%)",
            color: "white",
            fontSize: "18px",
            fontWeight: "700",
            cursor: "pointer",
            boxShadow: "0 12px 30px rgba(30,144,255,0.32)"
          }}
        >
          Confirm Booking
        </button>
      </div>
    </div>
  );
}

export default Booking;
import React, { useState, useEffect } from "react";
import axios from "axios";
import { downloadFile } from "../utils/downloadHelper";

const formatINR = (amount) =>
  new Intl.NumberFormat("en-IN", {
    style: "currency",
    currency: "INR",
    maximumFractionDigits: 0,
  }).format(amount || 0);

export default function DonarList() {
  const [donations, setDonations] = useState([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState("");
  const [filterMode, setFilterMode] = useState("ALL");
  const [filterStatus, setFilterStatus] = useState("ALL");
  const [sortBy, setSortBy] = useState("date-desc");

  const [editingRecord, setEditingRecord] = useState(null);
  const [editForm, setEditForm] = useState({
    donorName: "",
    donorEmail: "",
    donorPhone: "",
    amount: "",
    paymentMode: "",
    paymentStatus: "",
    address: "",
    panNo: "",
    txnId: "",
    orderId: "",
    user: "Admin",
    date: "",
    additionalInfo: "",
  });

  const fetchDonations = async () => {
    try {
      setLoading(true);
      const response = await axios.get("/api/donations/all-records");
      setDonations(Array.isArray(response.data) ? response.data : []);
    } catch (error) {
      console.error("Error fetching donor history:", error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchDonations();
  }, []);

  const handleEditClick = (record) => {
    setEditingRecord(record);
    setEditForm({
      donorName: record.donorName,
      donorEmail: record.donorEmail,
      donorPhone: record.donorPhone || "",
      amount: record.amount,
      paymentMode: record.paymentMode,
      paymentStatus: record.paymentStatus,
      address: record.donorAddress || "",
      panNo: record.panNo || "",
      txnId: record.transactionId || "",
      orderId: record.razorpayOrderId || "",
      user: record.user || "Admin",
      date: record.donationDate
        ? new Date(record.donationDate).toISOString().substring(0, 10)
        : "",
      additionalInfo: record.additionalInfo || "",
    });
  };

  const handleEditSubmit = async (e) => {
    e.preventDefault();
    try {
      const { data } = await axios.put(
        `/api/donations/update/${editingRecord._id}`,
        editForm,
      );
      if (data.success) {
        alert("Record updated successfully!");
        setEditingRecord(null);
        fetchDonations();
      }
    } catch (err) {
      console.error(err);
      alert("Failed to update donor record.");
    }
  };

  const successfulDonations = donations.filter(
    (d) => d.paymentStatus === "SUCCESS",
  );
  const totalRaised = successfulDonations.reduce(
    (acc, curr) => acc + Number(curr.amount || 0),
    0,
  );
  const pendingCount = donations.filter(
    (d) => d.paymentStatus === "PENDING",
  ).length;
  const failedCount = donations.filter(
    (d) => d.paymentStatus === "FAILED",
  ).length;

  const filteredDonations = donations
    .filter((d) => {
      const q = searchTerm.toLowerCase();
      const matchSearch =
        (d.donorName || "").toLowerCase().includes(q) ||
        (d.donorEmail || "").toLowerCase().includes(q) ||
        (d.donorPhone && d.donorPhone.includes(searchTerm));

      const matchMode = filterMode === "ALL" || d.paymentMode === filterMode;
      const matchStatus =
        filterStatus === "ALL" || d.paymentStatus === filterStatus;

      return matchSearch && matchMode && matchStatus;
    })
    .sort((a, b) => {
      if (sortBy === "date-desc") {
        return new Date(b.createdAt) - new Date(a.createdAt);
      } else if (sortBy === "date-asc") {
        return new Date(a.createdAt) - new Date(b.createdAt);
      } else if (sortBy === "amount-desc") {
        return b.amount - a.amount;
      } else if (sortBy === "amount-asc") {
        return a.amount - b.amount;
      }
      return 0;
    });

  if (loading && donations.length === 0) {
    return (
      <div className="ui-loading-card fade-in">
        <div className="ui-spinner" />
        Loading Donor Records Database...
      </div>
    );
  }

  return (
    <div className="cms-container fade-in">
      <div className="cms-metrics">
        <div className="metric-card">
          <div
            className="metric-icon-bg"
            style={{ backgroundColor: "#ecfdf5", color: "#059669" }}
          >
            🪙
          </div>
          <div className="metric-details">
            <p>Verified Total</p>
            <h3>{formatINR(totalRaised)}</h3>
          </div>
        </div>
        <div className="metric-card">
          <div
            className="metric-icon-bg"
            style={{ backgroundColor: "#eff6ff", color: "#2563eb" }}
          >
            ✅
          </div>
          <div className="metric-details">
            <p>Successful</p>
            <h3>{successfulDonations.length}</h3>
          </div>
        </div>
        <div className="metric-card">
          <div
            className="metric-icon-bg"
            style={{ backgroundColor: "#fef3c7", color: "#d97706" }}
          >
            ⏳
          </div>
          <div className="metric-details">
            <p>Pending</p>
            <h3>{pendingCount}</h3>
          </div>
        </div>
        <div className="metric-card">
          <div
            className="metric-icon-bg"
            style={{ backgroundColor: "#fef2f2", color: "#dc2626" }}
          >
            ⚠️
          </div>
          <div className="metric-details">
            <p>Failed</p>
            <h3>{failedCount}</h3>
          </div>
        </div>
      </div>

      <div className="cms-records-panel">
        <div className="cms-toolbar">
          <div className="cms-search-wrapper">
            <input
              type="text"
              placeholder="Search donor name, email or phone..."
              className="form-input"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              style={{ paddingRight: "2.5rem" }}
            />
            <span
              style={{
                position: "absolute",
                right: "12px",
                top: "50%",
                transform: "translateY(-50%)",
                color: "var(--text-light)",
                pointerEvents: "none",
              }}
            >
              🔍
            </span>
          </div>

          <select
            className="cms-toolbar-select"
            value={filterMode}
            onChange={(e) => setFilterMode(e.target.value)}
          >
            <option value="ALL">All Modes</option>
            <option value="CASH">Cash Only</option>
            <option value="ONLINE">Online Only</option>
          </select>

          <select
            className="cms-toolbar-select"
            value={filterStatus}
            onChange={(e) => setFilterStatus(e.target.value)}
          >
            <option value="ALL">All Status</option>
            <option value="SUCCESS">Success</option>
            <option value="PENDING">Pending</option>
            <option value="FAILED">Failed</option>
          </select>

          <select
            className="cms-toolbar-select"
            value={sortBy}
            onChange={(e) => setSortBy(e.target.value)}
          >
            <option value="date-desc">Newest First</option>
            <option value="date-asc">Oldest First</option>
            <option value="amount-desc">Highest Amount</option>
            <option value="amount-asc">Lowest Amount</option>
          </select>
        </div>

        <div className="cms-table-container">
          {filteredDonations.length === 0 ? (
            <div className="cms-empty-state">
              <div className="cms-empty-icon">📁</div>
              <h3>No donor records match your filters</h3>
              <p>Try adjusting your search query or status filter.</p>
            </div>
          ) : (
            <table className="cms-table">
              <thead>
                <tr>
                  <th>Donor Profile</th>
                  <th>Contact &amp; Address</th>
                  <th>Amount &amp; Date</th>
                  <th>Payment Details</th>
                  <th>Actions</th>
                </tr>
              </thead>
              <tbody>
                {filteredDonations.map((d) => (
                  <tr key={d._id}>
                    <td>
                      <div className="donor-name-cell">{d.donorName}</div>
                      <div className="donor-subinfo">{d.donorEmail}</div>
                    </td>
                    <td>
                      {d.donorPhone && (
                        <div className="donor-subinfo">📞 {d.donorPhone}</div>
                      )}
                      {d.donorAddress && (
                        <div className="donor-subinfo">
                          📍{" "}
                          {d.donorAddress.length > 34
                            ? `${d.donorAddress.substring(0, 34)}...`
                            : d.donorAddress}
                        </div>
                      )}
                    </td>
                    <td>
                      <div className="amount-cell">{formatINR(d.amount)}</div>
                      <div className="donor-subinfo">
                        {new Date(d.donationDate || d.createdAt).toLocaleDateString(
                          "en-IN",
                          {
                            day: "2-digit",
                            month: "short",
                            year: "numeric",
                          },
                        )}
                      </div>
                    </td>
                    <td>
                      <span
                        className={`badge badge-${(d.paymentMode || "online").toLowerCase()}`}
                      >
                        {d.paymentMode === "CASH" ? "💵 Cash" : "🌐 Online"}
                      </span>
                      <div style={{ marginTop: "0.3rem" }}>
                        <span
                          className={`badge badge-${(d.paymentStatus || "pending").toLowerCase()}`}
                        >
                          {d.paymentStatus}
                        </span>
                      </div>
                    </td>
                    <td>
                      <div className="cms-actions">
                        {d.paymentStatus === "SUCCESS" ? (
                          <>
                            <button
                              onClick={() => {
                                const cleanName = d.donorName
                                  ? d.donorName.replace(/[^a-zA-Z0-9]/g, "_")
                                  : d._id;
                                downloadFile(
                                  `/api/receipt/download-receipt/${d._id}`,
                                  `Donation_Receipt_${cleanName}.pdf`,
                                );
                              }}
                              className="action-btn action-btn-receipt"
                              title="Download Transaction Receipt"
                            >
                              📄
                            </button>
                            <button
                              onClick={() => {
                                const cleanName = d.donorName
                                  ? d.donorName.replace(/[^a-zA-Z0-9]/g, "_")
                                  : d._id;
                                downloadFile(
                                  `/api/certificate/download-certificate/${d._id}`,
                                  `Donation_Certificate_${cleanName}.pdf`,
                                );
                              }}
                              className="action-btn action-btn-print"
                              title="Download Certificate"
                            >
                              🖨️
                            </button>
                          </>
                        ) : (
                          <>
                            <button
                              className="action-btn"
                              style={{ opacity: 0.35, cursor: "not-allowed" }}
                              disabled
                              title="Receipt available after payment success"
                            >
                              📄
                            </button>
                            <button
                              className="action-btn"
                              style={{ opacity: 0.35, cursor: "not-allowed" }}
                              disabled
                              title="Certificate available after payment success"
                            >
                              🖨️
                            </button>
                          </>
                        )}
                        <button
                          onClick={() => handleEditClick(d)}
                          className="action-btn action-btn-edit"
                          title="Edit Donor Record"
                        >
                          ✏️
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          )}
        </div>
      </div>

      {editingRecord && (
        <div className="modal-overlay">
          <div className="modal-content">
            <div className="modal-header">
              <h3>Edit Donor Record</h3>
              <button
                className="modal-close-btn"
                onClick={() => setEditingRecord(null)}
                aria-label="Close modal"
              >
                ×
              </button>
            </div>
            <form onSubmit={handleEditSubmit}>
              <div className="form-group">
                <label>Donor Full Name</label>
                <input
                  type="text"
                  className="form-input"
                  value={editForm.donorName}
                  onChange={(e) =>
                    setEditForm({ ...editForm, donorName: e.target.value })
                  }
                  required
                />
              </div>
              <div className="form-group">
                <label>Email Address</label>
                <input
                  type="email"
                  className="form-input"
                  value={editForm.donorEmail}
                  onChange={(e) =>
                    setEditForm({ ...editForm, donorEmail: e.target.value })
                  }
                  required
                />
              </div>
              <div className="form-group">
                <label>Contact Number</label>
                <input
                  type="text"
                  className="form-input"
                  value={editForm.donorPhone}
                  onChange={(e) =>
                    setEditForm({ ...editForm, donorPhone: e.target.value })
                  }
                />
              </div>
              <div className="form-group">
                <label>Address</label>
                <textarea
                  className="form-input"
                  rows="2"
                  value={editForm.address}
                  onChange={(e) =>
                    setEditForm({ ...editForm, address: e.target.value })
                  }
                />
              </div>

              <div className="form-group">
                <label>Donation Amount (INR)</label>
                <input
                  type="number"
                  className="form-input"
                  value={editForm.amount}
                  onChange={(e) =>
                    setEditForm({ ...editForm, amount: e.target.value })
                  }
                  required
                />
              </div>
              <div
                className="form-group"
                style={{
                  display: "grid",
                  gridTemplateColumns: "1fr 1fr",
                  gap: "1rem",
                }}
              >
                <div>
                  <label>Mode</label>
                  <select
                    className="form-input"
                    value={editForm.paymentMode}
                    onChange={(e) =>
                      setEditForm({ ...editForm, paymentMode: e.target.value })
                    }
                  >
                    <option value="CASH">CASH</option>
                    <option value="ONLINE">ONLINE</option>
                  </select>
                </div>
                <div>
                  <label>Status</label>
                  <select
                    className="form-input"
                    value={editForm.paymentStatus}
                    onChange={(e) =>
                      setEditForm({
                        ...editForm,
                        paymentStatus: e.target.value,
                      })
                    }
                  >
                    <option value="SUCCESS">SUCCESS</option>
                    <option value="PENDING">PENDING</option>
                    <option value="FAILED">FAILED</option>
                  </select>
                </div>
              </div>

              <div className="form-group">
                <label>PAN Number</label>
                <input
                  type="text"
                  className="form-input"
                  value={editForm.panNo}
                  onChange={(e) =>
                    setEditForm({ ...editForm, panNo: e.target.value })
                  }
                />
              </div>
              <div className="form-group">
                <label>Transaction ID</label>
                <input
                  type="text"
                  className="form-input"
                  value={editForm.txnId}
                  onChange={(e) =>
                    setEditForm({ ...editForm, txnId: e.target.value })
                  }
                />
              </div>
              <div className="form-group">
                <label>Order ID</label>
                <input
                  type="text"
                  className="form-input"
                  value={editForm.orderId}
                  onChange={(e) =>
                    setEditForm({ ...editForm, orderId: e.target.value })
                  }
                />
              </div>

              <div className="form-group">
                <label>User Reference</label>
                <input
                  type="text"
                  className="form-input"
                  value={editForm.user}
                  onChange={(e) =>
                    setEditForm({ ...editForm, user: e.target.value })
                  }
                />
              </div>
              <div className="form-group">
                <label>Date</label>
                <input
                  type="date"
                  className="form-input"
                  value={editForm.date}
                  onChange={(e) =>
                    setEditForm({ ...editForm, date: e.target.value })
                  }
                />
              </div>
              <div className="form-group">
                <label>Additional Information</label>
                <textarea
                  className="form-input"
                  rows="3"
                  value={editForm.additionalInfo}
                  onChange={(e) =>
                    setEditForm({ ...editForm, additionalInfo: e.target.value })
                  }
                />
              </div>

              <div className="modal-buttons">
                <button
                  type="button"
                  className="btn btn-secondary"
                  onClick={() => setEditingRecord(null)}
                >
                  Cancel
                </button>
                <button type="submit" className="btn btn-primary">
                  Save Changes
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}

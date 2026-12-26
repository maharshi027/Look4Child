import React, { useState, useEffect } from "react";
import axios from "axios";

const formatINR = (amount) =>
  new Intl.NumberFormat("en-IN", {
    style: "currency",
    currency: "INR",
    maximumFractionDigits: 0,
  }).format(amount || 0);

export default function AdminStatsDashboard({ onNavigate }) {
  const [donations, setDonations] = useState([]);
  const [loading, setLoading] = useState(true);

  const fetchDonations = async () => {
    try {
      setLoading(true);
      const response = await axios.get("/api/donations/all-records");
      setDonations(Array.isArray(response.data) ? response.data : []);
    } catch (error) {
      console.error("Error fetching donor data:", error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchDonations();
  }, []);

  const successfulDonations = donations.filter(
    (d) => d.paymentStatus === "SUCCESS",
  );
  const totalRaised = successfulDonations.reduce(
    (acc, curr) => acc + Number(curr.amount || 0),
    0,
  );
  const numDonors = successfulDonations.length;
  const averageDonation =
    numDonors > 0 ? Math.round(totalRaised / numDonors) : 0;

  const cashDonations = successfulDonations.filter(
    (d) => d.paymentMode === "CASH",
  );
  const onlineDonations = successfulDonations.filter(
    (d) => d.paymentMode === "ONLINE",
  );

  const cashTotal = cashDonations.reduce(
    (acc, curr) => acc + Number(curr.amount || 0),
    0,
  );
  const onlineTotal = onlineDonations.reduce(
    (acc, curr) => acc + Number(curr.amount || 0),
    0,
  );

  const onlineShare =
    totalRaised > 0 ? Math.round((onlineTotal / totalRaised) * 100) : 0;
  const cashShare = totalRaised > 0 ? 100 - onlineShare : 0;
  const successRate =
    donations.length > 0
      ? Math.round((successfulDonations.length / donations.length) * 100)
      : 0;

  const recentDonations = [...donations]
    .sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt))
    .slice(0, 6);

  if (loading) {
    return (
      <div className="ui-loading-card fade-in">
        <div className="ui-spinner" />
        Loading real-time dashboard analytics...
      </div>
    );
  }

  return (
    <div className="admin-stats-dashboard">
      <div className="admin-hero-banner fade-up">
        <div>
          <h2>Impact &amp; Donation Overview</h2>
          <p>
            Live snapshot across {donations.length} total records •{" "}
            {successRate}% success rate
          </p>
        </div>
        <div className="admin-banner-actions">
          <button
            type="button"
            className="admin-banner-btn"
            onClick={fetchDonations}
          >
            ↻ Refresh
          </button>
          {onNavigate && (
            <>
              <button
                type="button"
                className="admin-banner-btn"
                onClick={() => onNavigate("donor-list")}
              >
                View Donors
              </button>
              <button
                type="button"
                className="admin-banner-btn primary"
                onClick={() => onNavigate("donation-entry")}
              >
                + Record Cash Entry
              </button>
            </>
          )}
        </div>
      </div>

      <div className="cms-metrics">
        <div className="metric-card fade-up stagger-1">
          <div
            className="metric-icon-bg"
            style={{ backgroundColor: "#ecfdf5", color: "#059669" }}
          >
            🪙
          </div>
          <div className="metric-details">
            <p>Total Raised</p>
            <h3>{formatINR(totalRaised)}</h3>
          </div>
        </div>

        <div className="metric-card fade-up stagger-2">
          <div
            className="metric-icon-bg"
            style={{ backgroundColor: "#eff6ff", color: "#2563eb" }}
          >
            👥
          </div>
          <div className="metric-details">
            <p>Successful Donors</p>
            <h3>{numDonors}</h3>
          </div>
        </div>

        <div className="metric-card fade-up stagger-3">
          <div
            className="metric-icon-bg"
            style={{ backgroundColor: "#fef3c7", color: "#d97706" }}
          >
            📈
          </div>
          <div className="metric-details">
            <p>Average Gift</p>
            <h3>{formatINR(averageDonation)}</h3>
          </div>
        </div>

        <div className="metric-card fade-up stagger-4">
          <div
            className="metric-icon-bg"
            style={{ backgroundColor: "#f5f3ff", color: "#6d28d9" }}
          >
            ✅
          </div>
          <div className="metric-details">
            <p>Success Rate</p>
            <h3>{successRate}%</h3>
          </div>
        </div>
      </div>

      <div className="split-progress-card fade-up stagger-2">
        <div className="split-progress-header">
          <h3>Online vs Cash Contribution Mix</h3>
          <span
            style={{
              fontSize: "0.85rem",
              fontWeight: 700,
              color: "#64748b",
            }}
          >
            Total Verified: {formatINR(totalRaised)}
          </span>
        </div>
        <div className="split-bar-track">
          <div
            className="split-bar-online"
            style={{ width: `${onlineShare}%` }}
            title={`Online: ${onlineShare}%`}
          />
          <div
            className="split-bar-cash"
            style={{ width: `${cashShare}%` }}
            title={`Cash: ${cashShare}%`}
          />
        </div>
        <div className="split-legend">
          <span>
            <i className="legend-dot" style={{ background: "#2563eb" }} />
            Online: {formatINR(onlineTotal)} ({onlineShare}% •{" "}
            {onlineDonations.length} txns)
          </span>
          <span>
            <i className="legend-dot" style={{ background: "#10b981" }} />
            Cash / Offline: {formatINR(cashTotal)} ({cashShare}% •{" "}
            {cashDonations.length} txns)
          </span>
        </div>
      </div>

      <div className="dashboard-info-section">
        <div className="info-card fade-up stagger-1">
          <div
            className="info-icon"
            style={{ background: "#eff6ff", color: "#2563eb" }}
          >
            💳
          </div>
          <div className="info-content">
            <h4>Online Donations</h4>
            <p className="info-value">{formatINR(onlineTotal)}</p>
            <p className="info-label">
              {onlineDonations.length} verified transactions
            </p>
          </div>
        </div>

        <div className="info-card fade-up stagger-2">
          <div
            className="info-icon"
            style={{ background: "#ecfdf5", color: "#059669" }}
          >
            💵
          </div>
          <div className="info-content">
            <h4>Cash Donations</h4>
            <p className="info-value">{formatINR(cashTotal)}</p>
            <p className="info-label">
              {cashDonations.length} verified entries
            </p>
          </div>
        </div>

        <div className="info-card fade-up stagger-3">
          <div
            className="info-icon"
            style={{ background: "#fffbeb", color: "#d97706" }}
          >
            📋
          </div>
          <div className="info-content">
            <h4>Total Records</h4>
            <p className="info-value">{donations.length}</p>
            <p className="info-label">
              {successfulDonations.length} successful •{" "}
              {donations.length - successfulDonations.length} pending/failed
            </p>
          </div>
        </div>
      </div>

      <div className="recent-panel fade-up stagger-3">
        <div className="recent-panel-header">
          <div>
            <h3>Recent Donations</h3>
            <p style={{ fontSize: "0.84rem", color: "#64748b" }}>
              Latest activity across online checkout and cash entries
            </p>
          </div>
          {onNavigate && (
            <button
              type="button"
              className="secondary-btn"
              onClick={() => onNavigate("donor-list")}
            >
              Manage All →
            </button>
          )}
        </div>
        <div className="cms-table-container">
          <table className="cms-table">
            <thead>
              <tr>
                <th>Donor</th>
                <th>Amount</th>
                <th>Mode</th>
                <th>Status</th>
                <th>Date</th>
              </tr>
            </thead>
            <tbody>
              {recentDonations.length === 0 ? (
                <tr>
                  <td colSpan={5} className="empty-table-state">
                    No donations recorded yet.
                  </td>
                </tr>
              ) : (
                recentDonations.map((d) => (
                  <tr key={d._id}>
                    <td>
                      <div className="donor-name-cell">{d.donorName}</div>
                      <div className="donor-subinfo">{d.donorEmail}</div>
                    </td>
                    <td className="amount-cell">{formatINR(d.amount)}</td>
                    <td>
                      <span
                        className={`badge badge-${(d.paymentMode || "online").toLowerCase()}`}
                      >
                        {d.paymentMode === "CASH" ? "💵 Cash" : "🌐 Online"}
                      </span>
                    </td>
                    <td>
                      <span
                        className={`badge badge-${(d.paymentStatus || "pending").toLowerCase()}`}
                      >
                        {d.paymentStatus}
                      </span>
                    </td>
                    <td>
                      {new Date(d.createdAt).toLocaleDateString("en-IN", {
                        day: "2-digit",
                        month: "short",
                        year: "numeric",
                      })}
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}

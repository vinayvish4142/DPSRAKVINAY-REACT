import React, { useState, useRef, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { GetAllSMSList as fetchAllSMS } from "../../Services/MenuService";
import "./header.css";

export default function Header({ onToggle, open }) {
  const dropdownRef = useRef(null);
  const mailModalRef = useRef(null);
  const CircularsRef = useRef(null);
  const msgModalRef = useRef(null);
  const userString = localStorage.getItem("user");
  const user = JSON.parse(userString);

  const navigate = useNavigate();

  const [smsList, setSMSList] = useState([]);
  const [error, setError] = useState(null);
  const [dropdown, setDropdown] = useState(false);
  const [showMailModal, setShowMailModal] = useState(false);
  const [showCircularsModal, setShowCircularModal] = useState(false);
  const [showMsgModal, setShowMsgModal] = useState(false);

  /* ---------------- Toggle Modals ---------------- */
  const toggleMailModal = (e) => {
    e.stopPropagation();
    setShowMailModal((prev) => !prev);
    setShowCircularModal(false);
    setShowMsgModal(false);
    setDropdown(false);
  };

  const toggleCircularModal = (e) => {
    e.stopPropagation();
    setShowCircularModal((prev) => !prev);
    setShowMailModal(false);
    setShowMsgModal(false);
    setDropdown(false);
  };

  const toggleMsgModal = (e) => {
    e.stopPropagation();
    setShowMsgModal((prev) => !prev);
    setShowMailModal(false);
    setShowCircularModal(false);
    setDropdown(false);
  };

  /* ---------------- Logout ---------------- */
  const handleLogout = () => {
    localStorage.removeItem("jwtToken");
    localStorage.removeItem("user");
    navigate("/login");
    window.location.reload();
  };

  /* ---------------- Date Time ---------------- */
  const getFormattedDateTime = () => {
    return new Date().toLocaleString("en-US", {
      month: "short",
      day: "numeric",
      year: "numeric",
      hour: "numeric",
      minute: "2-digit",
      hour12: true,
    });
  };

  /* ---------------- Dropdown ---------------- */
  const handleClick = (e) => {
    e.stopPropagation();
    setDropdown((prev) => !prev);
  };

  /* ---------------- Fetch SMS List ---------------- */
  useEffect(() => {
    let timer;
    fetchAllSMS()
      .then((res) => setSMSList(res.data || []))
      .catch((err) => setError(err.message));

    if (showMailModal || showCircularsModal || showMsgModal || dropdown) {
      timer = setTimeout(() => {
        setShowMailModal(false);
        setShowCircularModal(false);
        setShowMsgModal(false);
        setDropdown(false);
      }, 50000);
    }

    const handleOutsideClick = (event) => {
      if (
        dropdown &&
        dropdownRef.current &&
        !dropdownRef.current.contains(event.target)
      ) {
        setDropdown(false);
      }

      if (
        showMailModal &&
        mailModalRef.current &&
        !mailModalRef.current.contains(event.target)
      ) {
        setShowMailModal(false);
      }

      if (
        showCircularsModal &&
        CircularsRef.current &&
        !CircularsRef.current.contains(event.target)
      ) {
        setShowCircularModal(false);
      }

      if (
        showMsgModal &&
        msgModalRef.current &&
        !msgModalRef.current.contains(event.target)
      ) {
        setShowMsgModal(false);
      }
    };

    document.addEventListener("mousedown", handleOutsideClick);
    return () => document.removeEventListener("mousedown", handleOutsideClick);
  }, [dropdown, showMailModal, showCircularsModal, showMsgModal]);

  if (error) {
    return <div className="error">Error: {String(error)}</div>;
  }

  const messageCount = Array.isArray(smsList) ? smsList.length : 0;

  const parseDDMMYYYY = (dateStr) => {
    if (!dateStr) return "";
    const [d, t] = dateStr.split(" ");
    const [day, month, year] = d.split("-");
    return new Date(`${year}-${month}-${day}T${t}`);
  };

  return (
    <header className="header">
      {/* LEFT */}
      <div className="header-left">
        <div className="logo">
          DPS
          <span className={`logo-extra ${open ? "open" : "closed"}`}>RAK</span>
        </div>

        <button
          className={`menu-btn  ${open ? "open" : "closed"}`}
          onClick={onToggle}
        >
          <i className="fa fa-bars"></i>
        </button>
      </div>

      {/* RIGHT */}
      <div className="header-right" ref={dropdownRef}>
        <div className="icon-bar">
          <div className="icon-item" onClick={toggleMailModal}>
            <i className="fa-solid fa-envelope"></i>
            <span className="badge green">{messageCount}</span>
          </div>

          <div className="icon-item" onClick={toggleCircularModal}>
            <i className="fa-solid fa-clock"></i>
            <span className="badge orange">0</span>
          </div>

          <div className="icon-item" onClick={toggleMsgModal}>
            <i className="fa-solid fa-comments"></i>
            <span className="badge red">0</span>
          </div>
        </div>

        <div className="user-profile" onClick={handleClick}>
          <img
            src="https://cdn-icons-png.flaticon.com/512/149/149071.png"
            alt="User"
          />
          <span>{user[0].memDetails}</span>
          <i className="fa fa-caret-down dropdown-icon"></i>
        </div>

        {dropdown && (
          <div className="dropdown-menu">
            <div className="dropdown-user">
              <div className="userContent">
                <img
                  src="https://cdn-icons-png.flaticon.com/512/149/149071.png"
                  alt="User"
                  style={{ width: "50px" }}
                />
                <span>{user[0].memDetails}</span>
              </div>
            </div>

            <div className="dropdown-item">
              <i className="fa-solid fa-lock"></i> Change Password
            </div>

            <div className="dropdown-item" onClick={handleLogout}>
              <i className="fa-solid fa-right-from-bracket"></i> Logout
            </div>

            <div className="dropdown-item last-login">
              Last Login: {getFormattedDateTime()}
            </div>
          </div>
        )}
      </div>

      {/* ALL THREE MODALS (Mail / Circular / Msg) */}
      {[showMailModal, showCircularsModal, showMsgModal].some(Boolean) && null}

      {/* Mail */}
      {showMailModal && (
        <div
          className="mail-modal"
          ref={mailModalRef}
          onClick={(e) => e.stopPropagation()}
        >
          <div className="mail-header">
            You have {messageCount} unread messages
          </div>
          <div className="mail-body">
            {smsList.slice(0, 5).map((msg) => (
              <div className="mail-item" key={msg.messageId}>
                <div className="mail-icon">
                  <i className="fa fa-arrow-right"></i>
                </div>
                <div className="mail-content">
                  <div className="mail-title">{msg.schoolName}</div>
                  <div className="mail-text">{msg.messageText}</div>
                  <div className="mail-date">
                    {parseDDMMYYYY(msg.sentDate).toDateString()}
                  </div>
                </div>
              </div>
            ))}
          </div>
          <div className="mail-footer">
            <span onClick={() => navigate("/messages")}>See All Messages</span>
          </div>
        </div>
      )}

      {/* Circular */}
      {showCircularsModal && (
        <div
          className="Circular-modal"
          ref={CircularsRef}
          onClick={(e) => e.stopPropagation()}
        >
          <div className="mail-header">You have {messageCount} circulars</div>
          <div className="mail-body">
            {smsList.slice(0, 5).map((msg) => (
              <div className="mail-item" key={msg.messageId}>
                <div className="mail-icon">
                  <i className="fa fa-arrow-right"></i>
                </div>
                <div className="mail-content">
                  <div className="mail-title">{msg.schoolName}</div>
                  <div className="mail-text">{msg.messageText}</div>
                  <div className="mail-date">
                    {parseDDMMYYYY(msg.sentDate).toDateString()}
                  </div>
                </div>
              </div>
            ))}
          </div>
          <div className="mail-footer">
            <span onClick={() => navigate("/messages")}>See All Circulars</span>
          </div>
        </div>
      )}

      {/* Message */}
      {showMsgModal && (
        <div
          className="Msg-modal"
          ref={msgModalRef}
          onClick={(e) => e.stopPropagation()}
        >
          <div className="mail-header">
            You have {messageCount} unread messages
          </div>
          <div className="mail-body">
            {smsList.slice(0, 5).map((msg) => (
              <div className="mail-item" key={msg.messageId}>
                <div className="mail-icon">
                  <i className="fa fa-arrow-right"></i>
                </div>
                <div className="mail-content">
                  <div className="mail-title">{msg.schoolName}</div>
                  <div className="mail-text">{msg.messageText}</div>
                  <div className="mail-date">
                    {parseDDMMYYYY(msg.sentDate).toDateString()}
                  </div>
                </div>
              </div>
            ))}
          </div>
          <div className="mail-footer">
            <span onClick={() => navigate("/messages")}>See All Messages</span>
          </div>
        </div>
      )}
    </header>
  );
}

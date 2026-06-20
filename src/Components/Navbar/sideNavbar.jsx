import React, { useState, useEffect } from "react";
import { getMenuList, getMenuModalList } from "../../Services/sideNavService";
import "./sideNavbar.css";
import { NavLink } from "react-router-dom";

export default function SideNav({ open }) {
  const [menuItems, setMenuItems] = useState([]);
  const [modalTitle, setModalTitle] = useState("");
  const [modalItems, setModalItems] = useState([]);
  const [error, setError] = useState(null);
  const [showModal, setShowModal] = useState(false);
  const [headerVisible, setHeaderVisible] = useState(false);

  useEffect(() => {
    getMenuList()
      .then((response) => {
        if (response.data?.length > 0) {
          setMenuItems(response.data);
        }
      })
      .catch((err) => {
        setError(err.response?.data || err.message);
      });
  }, []);

  const openModal = (title) => {
    setModalTitle(title);
    setHeaderVisible(true);
    getMenuModalList(title)
      .then((response) => {
        if (Array.isArray(response.data)) {
          const filteredItems = response.data
            .filter((item) => {
              if (
                item.moduleName === "Module Master" &&
                title === "Module Master"
              ) {
                return true;
              }
              return item.moduleName !== title;
            })
            .filter(
              (item, index, self) =>
                index ===
                self.findIndex((m) => m.moduleName === item.moduleName)
            );

          if (filteredItems.length > 0) {
            setModalItems(filteredItems);
            setShowModal(true);
          } else {
            setShowModal(false);
          }
        }
      })
      .catch((err) => {
        setError(err.response?.data || err.message);
      });
  };

  if (error)
    return (
      <div>
        Error:{" "}
        {typeof error === "string" ? error : JSON.stringify(error, null, 2)}
      </div>
    );

  return (
    <>
      <aside className={`dps-sidenav ${open ? "open" : "closed"}`}>
        {open && (
          <div className="search-box">
            <input placeholder="Search..." />
            <button>
              <i className="fa fa-search"></i>
            </button>
          </div>
        )}

        {open && (
          <div className="NavBox">
            <span>NAVIGATION</span>
          </div>
        )}

        <ul className="sidenav-menu">
          {menuItems.map((item, index) => (
            <li key={index}>
              {item.modal &&
              !["Dashboard", "Logout", "Menu"].includes(item.label) ? (
                <a href="#" onClick={() => openModal(item.modalTitle)}>
                  <i className={item.icon}></i>
                  <span>{item.label}</span>
                </a>
              ) : (
                <NavLink
                  to={item.route}
                  className={({ isActive }) => (isActive ? "active-link" : "")}
                >
                  <i className={item.icon}></i>
                  <span>{item.label}</span>
                </NavLink>
              )}
            </li>
          ))}
        </ul>
      </aside>

      {/* MODAL */}
      {showModal && (
        <div
          className="modal fade show d-block custom-modal-backdrop"
          onClick={() => setShowModal(false)}
        >
          <div
            className="modal-dialog modal-lg modal-dialog-centered slide-down"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="modal-content">
              <div className="modal-header bg-primary text-white">
                <h5 className="modal-title">{modalTitle}</h5>
                <button
                  className="btn-close"
                  onClick={() => setShowModal(false)}
                ></button>
              </div>

              <div className="modal-body">
                <div className="modal-button">
                  {modalItems
                    .filter((item) => {
                      if (
                        item.moduleName === "Module Master" &&
                        modalTitle === "Module Master"
                      ) {
                        return true;
                      }
                      return item.moduleName !== modalTitle;
                    })

                    .filter(
                      (item, index, self) =>
                        index ===
                        self.findIndex((m) => m.moduleName === item.moduleName)
                    )

                    .map((item, index) => (
                      <div key={index} className="btnModal">
                        <NavLink
                          to={
                            item.moduleName === "Module Master"
                              ? "/menu"
                              : item.keyword
                          }
                          onClick={() => {
                            setShowModal(false);
                            // setHeaderVisible(true);
                          }}
                          state={{
                            moduleName: item.moduleName,
                            pageTitle: modalTitle,
                            headerVisible,
                          }}
                        >
                          <button
                            className="custom-blue-btn"
                            onClick={() => setHeaderVisible(false)}
                          >
                            {item.moduleName === "Advance Report"
                              ? "Dynamic Search(Faculty)"
                              : item.moduleName}
                          </button>
                        </NavLink>
                      </div>
                    ))}
                </div>
              </div>

              <div className="modal-footer">
                <button
                  className="btn btn-secondary"
                  onClick={() => setShowModal(false)}
                >
                  Close
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  );
}

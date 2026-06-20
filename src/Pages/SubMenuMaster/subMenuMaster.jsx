import React, { useEffect, useState } from "react";
import { PageHeaderLayout } from "../../Layouts/pageHeaderLayout";
import {
  getModuleList,
  SaveSubModule,
  getSubMenuList,
  deleteRecordByRowId,
} from "../../Services/subMenuMService";
import imgfile from "../../Assets/image/imgfile.png";
import "./subMenuMaster.css";
import { ShowMessage } from "../../Services/ShowMessage";

export default function SubMenuMaster() {
  const [list, setList] = useState([]);
  const [selected, setSelected] = useState("");
  const [showSubModal, setShowModal] = useState(false);
  const [menuItems, setMenuItems] = useState([]);
  const [showLinkPageModal, setLinkPageModal] = useState(false);
  const [error, setError] = useState(null);
  const [formData, setFormData] = useState({
    ModuleId: "",
    LinkName: "",
    LinkPath: "",
    SubMenuName: "",
    AlternativeName: "",
    DisplayOrder: "",
    Keyword: "",
    chkType: "", // <-- make this an array
  });

  useEffect(() => {
    getModuleList()
      .then((res) => setList(res.data))
      .catch((err) => console.error(err));
  }, []);

  const handleDropdownChange = (e) => {
    const value = e.target.value;
    setSelected(value);

    setFormData({
      ...formData,
      ModuleId: value, // <-- dropdown value stored in formData
    });

    getFunction(value);
  };

  const getFunction = (ModuleId) => {
    getSubMenuList(ModuleId)
      .then((res) => {
        if (res.data && res.data.length > 0) {
          setMenuItems(res.data);
        } else {
          alert("Record not found");
        }
      })
      .catch((err) => {
        setError(err.response?.data || err.message);
      });
  };

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;

    if (type === "checkbox") {
      setFormData((prev) => {
        let arr = prev.chkType ? prev.chkType.split(",") : [];

        if (checked) {
          arr.push(name);
        } else {
          arr = arr.filter((item) => item !== name);
        }

        return { ...prev, chkType: arr.join(",") }; // store string
      });
      return;
    }

    setFormData({
      ...formData,
      [name]: value,
    });
  };

  const handleSave = () => {
    SaveSubModule(formData)
      .then((result) => {
        if (result.data && result.data.length > 0) {
          setShowModal(false);
          ShowMessage("Record has been successfully saved", "success");
        }
      })
      .catch((err) => {
        setError(err.response?.data || err.message);
      });
  };

  const deleteRecord = (ModuleId) => {
    deleteRecordByRowId(ModuleId)
      .then((result) => {
        if (result.data && result.data.length > 0) {
          setShowModal(false);
          ShowMessage("Record has been deleted successfuly.", "success");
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
    <div className="container">
      <PageHeaderLayout />

      {/* Dropdown */}
      <div className="row mt-3">
        <div className="col-md-3">
          <select
            className="form-control"
            value={selected}
            onChange={handleDropdownChange}
          >
            <option value="">-- Select Module --</option>

            {list.map((item) => (
              <option value={item.value} key={item.display}>
                {item.display}
              </option>
            ))}
          </select>
        </div>
      </div>

      {/* Table visible only if module selected */}
      {selected && (
        <div className="mt-4">
          <table className="table table-bordered table-striped">
            <thead>
              <tr>
                <th colSpan="5" style={{ textAlign: "center" }}>
                  Level 1 - External Exam
                </th>
              </tr>

              <tr>
                <th colSpan="5" style={{ textAlign: "center" }}>
                  <button
                    className="btnSubl1"
                    onClick={() => setShowModal(true)}
                  >
                    <i className="fa-solid fa-plus"></i>
                  </button>

                  <button
                    className="btnSaveL1"
                    onClick={() => setLinkPageModal(true)}
                  >
                    <img
                      src={imgfile}
                      style={{ width: "25px", height: "25px" }}
                      alt="save"
                    />
                  </button>
                </th>
              </tr>

              <tr>
                <th>#</th>
                <th>Sub Menu Name</th>
                <th>No.of Sub Menu</th>
                <th>Edit</th>
                <th>Delete</th>
              </tr>
            </thead>

            <tbody>
              {menuItems.map((item, index) => (
                <tr key={index}>
                  <td>{index + 1}</td>
                  <td>{item.moduleName}</td>
                  <td>{0}</td>
                  <td>
                    <button className="btn btn-trust">
                      <i className="fa-solid fa-pen-to-square"></i>
                    </button>
                  </td>

                  <td>
                    <button
                      className="btn btn-trust"
                      onClick={() => deleteRecord(item.id)}
                    >
                      <i className="fa fa-trash"></i>
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      {/* Sub Menu Modal */}
      {showSubModal && (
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
                <h5 className="modal-title">Add Sub Menu</h5>
                <button
                  className="btn-close"
                  onClick={() => setShowModal(false)}
                ></button>
              </div>

              <div className="modal-body">
                {/* Row 1 */}
                <div className="row">
                  <div className="col-md-6">
                    <label>Module Name</label>
                    <input
                      type="text"
                      name="SubMenuName"
                      className="form-control"
                      value={formData.SubMenuName}
                      onChange={handleChange}
                    />
                  </div>

                  <div className="col-md-6">
                    <label>Alternative Name</label>
                    <input
                      type="text"
                      name="AlternativeName"
                      className="form-control"
                      value={formData.AlternativeName}
                      onChange={handleChange}
                    />
                  </div>
                </div>

                {/* Row 2 */}
                <div className="row mt-3">
                  <div className="col-md-3">
                    <label>Display Order</label>
                    <input
                      type="text"
                      name="DisplayOrder"
                      className="form-control"
                      value={formData.DisplayOrder}
                      onChange={handleChange}
                    />
                  </div>

                  <div className="col-md-5">
                    <label>Keyword</label>
                    <input
                      type="text"
                      name="Keyword"
                      className="form-control"
                      value={formData.Keyword}
                      onChange={handleChange}
                    />
                  </div>
                </div>

                {/* Checkbox Row */}
                <div className="row mt-3">
                  <label className="mb-2">Access For</label>

                  {["student", "parent", "faculty", "staff"].map((role) => (
                    <div className="col-md-3" key={role}>
                      <div className="form-check">
                        <input
                          className="form-check-input"
                          type="checkbox"
                          name={role}
                          checked={formData.chkType.includes(role)}
                          onChange={handleChange}
                        />
                        <label className="form-check-label" htmlFor={role}>
                          {role.charAt(0).toUpperCase() + role.slice(1)}
                        </label>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Footer */}
              <div className="modal-footer">
                <button
                  className="btn btn-secondary"
                  onClick={() => setShowModal(false)}
                >
                  Close
                </button>
                <button className="btn btn-primary" onClick={handleSave}>
                  Save
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/*Add Link Page Modal*/}

      {showLinkPageModal && (
        <div
          className="modal fade show d-block custom-modal-backdrop"
          onClick={() => setLinkPageModal(false)}
        >
          <div
            className="modal-dialog modal-lg modal-dialog-centered slide-down"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="modal-content">
              <div className="modal-header bg-primary text-white">
                <h5 className="modal-title">Add Sub Menu</h5>
                <button
                  className="btn-close"
                  onClick={() => setLinkPageModal(false)}
                ></button>
              </div>

              <div className="modal-body">
                {/* Row 1 */}
                <div className="row">
                  <div className="col-md-6">
                    <label>Link Name</label>
                    <input
                      type="text"
                      name="LinkName"
                      className="form-control"
                      value={formData.LinkName}
                      onChange={handleChange}
                    />
                  </div>

                  <div className="col-md-6">
                    <label>Link Path</label>
                    <input
                      type="text"
                      name="LinkPath"
                      className="form-control"
                      value={formData.LinkPath}
                      onChange={handleChange}
                    />
                  </div>
                </div>

                {/* Row 2 */}

                <div className="row mt-3">
                  <div className="col-md-4">
                    <label>Alternative Name</label>
                    <input
                      type="text"
                      name="AlternativeName"
                      className="form-control"
                      value={formData.AlternativeName}
                      onChange={handleChange}
                    />
                  </div>
                  <div className="col-md-3">
                    <label>Display Order</label>
                    <input
                      type="text"
                      name="DisplayOrder"
                      className="form-control"
                      value={formData.DisplayOrder}
                      onChange={handleChange}
                    />
                  </div>

                  <div className="col-md-5">
                    <label>Keyword</label>
                    <input
                      type="text"
                      name="Keyword"
                      className="form-control"
                      value={formData.Keyword}
                      onChange={handleChange}
                    />
                  </div>
                </div>

                {/* Checkbox Row */}
                <div className="row mt-3">
                  <label className="mb-2">Access For</label>

                  {["student", "parent", "faculty", "staff"].map((role) => (
                    <div className="col-md-3" key={role}>
                      <div className="form-check">
                        <input
                          className="form-check-input"
                          type="checkbox"
                          id={role}
                          name={role}
                          checked={formData[role]}
                          onChange={handleChange}
                        />
                        <label className="form-check-label" htmlFor={role}>
                          {role.charAt(0).toUpperCase() + role.slice(1)}
                        </label>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Footer */}
              <div className="modal-footer">
                <button
                  className="btn btn-secondary"
                  onClick={() => setLinkPageModal(false)}
                >
                  Close
                </button>
                <button className="btn btn-primary" onClick={handleSave}>
                  Save
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

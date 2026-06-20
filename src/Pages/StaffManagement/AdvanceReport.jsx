import React, { useState, useEffect } from "react";
import { AdvanceReporrtModel } from "../../Models/StaffModels/NewRegModels";

const AdvanceReport = () => {
  const [selectedRadio, setSelectedRdType] = useState("");
  const [formData, setFormData] = useState(AdvanceReporrtModel());
  useEffect(() => {
    if (selectedRadio) {
      console.log(selectedRadio);
    }
  }, [selectedRadio]);

  const options = [
    { value: "HR", label: "HR" },
    { value: "IT", label: "IT" },
    { value: "Finance", label: "Finance" },
    { value: "Sales", label: "Sales" },
  ];

  const hendleChange = () => {};

  const handleInput = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ prev, [name]: value }));
  };
  return (
    <>
      <div className="container">
        <div className="row">
          <div className="col-md-1">
            <input
              type="radio"
              name="rdType"
              value="Junior"
              className="me-1"
              onChange={(e) => setSelectedRdType(e.target.value)}
            />
            <label>Junior</label>
          </div>
          <div className="col-md-5">
            <input
              type="radio"
              name="rdType"
              value="Senior"
              className="me-1"
              onChange={(e) => setSelectedRdType(e.target.value)}
            />
            <label>Senior</label>
          </div>
          <div className="col-md-6">
            <select
              className="form-control"
              options={options}
              multiple
              onChange={hendleChange}
            >
              <option value="">---Select Subject---</option>
            </select>
          </div>
        </div>
        <div className="row spacer">
          <div className="col-md-6" style={{ marginTop: "-38px" }}>
            <select className="form-control" options={options}>
              <option value="">---Selecte Class ---</option>
            </select>
          </div>
        </div>
        <div className="row mt-3">
          <div className="col-md-4">
            <select className="form-control" multiple options={options}>
              <option value="">---Selecte Faculty ---</option>
            </select>
          </div>
          <div className="col-md-4">
            <label>Date from</label>
            <input
              type="date"
              className="form-control"
              name="dateFrom"
              value={formData.dateFrom}
              onChange={handleInput}
            />
          </div>
          <div className="col-md-4">
            <label>Date to</label>
            <input
              type="date"
              className="form-control"
              name="dateTo"
              value={formData.dateTo}
              onChange={handleInput}
            />
          </div>
        </div>
      </div>
    </>
  );
};

export default AdvanceReport;

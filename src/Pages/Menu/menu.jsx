import { useState, useEffect, useCallback } from "react";
import { PageHeaderLayout } from "../../Layouts/pageHeaderLayout";
import {
  AddMenu,
  getSideMenuList,
  DeleteByRowId,
} from "../../Services/MenuService";

export default function Menu() {
  const [tableData, setTableData] = useState([]);
  const [error, setError] = useState(null);

  const [formData, setFormData] = useState({
    ModuleName: "",
    AlternativeName: "",
    DisplayOrder: "",
    Keyword: "",
  });

  const GetGridData = useCallback(() => {
    getSideMenuList()
      .then((result) => {
        if (result.data) {
          setTableData(result.data);
          console.log(setTableData);
        }
      })
      .catch((err) => setError(err.message || "Error fetching data"));
  }, []);

  useEffect(() => {
    GetGridData();
  }, [GetGridData]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData({ ...formData, [name]: value });
  };

  const handleSave = () => {
    if (
      !formData.ModuleName ||
      !formData.AlternativeName ||
      !formData.DisplayOrder ||
      !formData.Keyword
    ) {
      alert("Please fill all fields");
      return;
    }

    const payload = {
      ...formData,
      DisplayOrder: Number(formData.DisplayOrder),
    };

    AddMenu(payload)
      .then((result) => {
        alert("Record has been successfully saved.");
        GetGridData();
        setFormData({
          ModuleName: "",
          AlternativeName: "",
          DisplayOrder: "",
          Keyword: "",
        });
      })
      .catch((err) => setError(err.result?.data || err.message));
  };

  const deleteRecord = (id) => {
    DeleteByRowId(id).then((result) => {
      if (result.data && result.data > 0) {
        alert("Record has been successfully deleted.");
      }
    });
  };
  if (error) return <div>Error: {error}</div>;

  return (
    <div className="container">
      <PageHeaderLayout />

      <div className="row mt-3">
        <div className="col-md-3">
          <label>Module Name</label>
          <input
            type="text"
            name="ModuleName"
            className="form-control"
            value={formData.ModuleName}
            onChange={handleChange}
          />
        </div>

        <div className="col-md-3">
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
            type="number"
            name="DisplayOrder"
            className="form-control"
            value={formData.DisplayOrder}
            onChange={handleChange}
          />
        </div>

        <div className="col-md-2">
          <label>Keyword</label>
          <input
            type="text"
            name="Keyword"
            className="form-control"
            value={formData.Keyword}
            onChange={handleChange}
          />
        </div>

        <div className="col-md-1">
          <br />
          <button className="btn btn-primary" onClick={handleSave}>
            Save
          </button>
        </div>
      </div>

      {tableData.length > 0 && (
        <div className="mt-4">
          <h5>Saved Records</h5>
          <table className="table table-bordered table-striped">
            <thead>
              <tr>
                <th>#</th>
                <th>Module Name</th>
                <th>Alternative Name</th>
                <th>Display Order</th>
                <th>Keyword</th>
                <th>Delete</th>
              </tr>
            </thead>
            <tbody>
              {tableData.map((row, index) => (
                <tr key={index}>
                  <td>{index + 1}</td>
                  <td>{row.moduleName}</td>
                  <td>{row.alternativeName}</td>
                  <td>{row.displayOrder}</td>
                  <td>{row.keyword}</td>
                  <td>
                    <button
                      className="btn btn-trust"
                      onClick={() => deleteRecord(row.id)}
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
    </div>
  );
}

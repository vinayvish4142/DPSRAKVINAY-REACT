import React from "react";
import "./pageHeaderLayout.css";

export const PageHeaderLayout = ({ title, pageName, visible }) => {
  let RoueName = "";
  if (pageName === "Advance Report") {
    RoueName = "Dynamic Search(Staff)";
  }
  return (
    <>
      {visible && (
        <>
          <div className="breadcrumb-header">
            <i className="fa fa-th-large"></i>
            {title} - {RoueName}
          </div>

          <div className="title-box">{pageName}</div>
        </>
      )}
    </>
  );
};

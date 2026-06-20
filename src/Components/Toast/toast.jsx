import { useEffect, useState } from "react";
import { appService } from "../../Services/appService";

const Toast = () => {
  // ✅ Capital T
  const [toastData, setToastData] = useState(null); // ✅ renamed state

  useEffect(() => {
    const handler = (data) => {
      setToastData(data);

      if (data.duration > 0) {
        setTimeout(() => setToastData(null), data.duration);
      }
    };

    appService.subscribe(handler);
    return () => appService.unsubscribe(handler);
  }, []);

  if (!toastData) return null;

  const positionClass = {
    "top-center": "toast-top-center",
    "top-right": "toast-top-right",
    "bottom-center": "toast-bottom-center",
  }[toastData.position];

  const typeClass = {
    success: "bg-success",
    error: "bg-danger",
    notice: "bg-warning",
  }[toastData.type];

  return (
    <div className={`toast-container ${positionClass}`}>
      <div className={`toast-box ${typeClass}`}>
        <span>{toastData.message}</span>
        {toastData.closable && (
          <button onClick={() => setToastData(null)}>×</button>
        )}
      </div>
    </div>
  );
};

export default Toast;

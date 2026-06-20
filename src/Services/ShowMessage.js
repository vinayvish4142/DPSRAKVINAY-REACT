// ShowMessage.js
import { toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

const typeMap = {
  success: "success", // green
  notice: "info", // blue
  danger: "error", // red
  warning: "warn", // yellow
};

export const ShowMessage = (
  message,
  type = "notice", // default type
  position = "top-center",
  duration = 3000,
  autoClose = true
) => {
  const toastType = typeMap[type] || "info"; // fallback to info if type not found
  toast[toastType](message, {
    position,
    autoClose: duration,
    pauseOnHover: true,
    closeOnClick: autoClose,
  });
};

import axios from "axios";
import Swal from "sweetalert2";


const instance= axios.create({
    baseURL:'https://safe-bite-server.vercel.app'
});

instance.interceptors.response.use(
  response => response,
  error => {
    if (error.response) {
      const status = error.response.status;

      if (status === 401) {
        Swal.fire("Unauthorized", "Session expired. Please log in again.", "error");
      } else if (status === 403) {
        Swal.fire("Forbidden", "You don't have access to this resource.", "error");
      } else if (status === 503) {
        Swal.fire("Service Unavailable", "Try again in a few minutes.", "warning");
      } else {
        Swal.fire("Error", "Unexpected error occurred.", "error");
      }
    } else {
      Swal.fire("Error", "No response from server. Possible network issue.", "error");
    }
    return Promise.reject(error);
  }
);
export default instance;
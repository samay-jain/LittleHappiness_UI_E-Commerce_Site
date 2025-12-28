import Swal from 'sweetalert2';
import celebrationImage from "../../images/celebrationImage.png"

const SentAlert = () => {
  const showNormalAlert = (alertType, alertTitle, alertText) => {
    Swal.fire({
      title: alertTitle,
      text: alertText,
      icon: alertType,
    });
  };

  const deleteWarningAlert = (deleteOperation,...parameter) => {
    Swal.fire({
      title: 'Are you sure?',
      text: "You won't be able to revert this!",
      icon: 'warning',
      showCancelButton: true,
      confirmButtonColor: '#3085d6',
      cancelButtonColor: '#d33',
      confirmButtonText: 'Yes, delete it!',
    }).then((result) => {
      if(result.isConfirmed) {
        deleteOperation(parameter[0]);
        Swal.fire('Deleted!', 'Deleted successfully!', 'success');
        if(parameter[1])
          parameter[1]();
      }
    });
  };

  const fancyAlert = (alertType, alertTitle) => {
    Swal.fire({
        icon: alertType,
        title: alertTitle,
        width: 600,
        padding: "3em",
        color: "#333", 
        background: `#f0f0f0 center center no-repeat`, 
        backdrop: `
          rgba(0,0,0,0.5)
          url(${celebrationImage}) 
          center center
          no-repeat
        `,
        showConfirmButton: true,
        confirmButtonColor: "#007bff", 
        confirmButtonText: "Okay",
        customClass: {
          title: 'swal-title',
          popup: 'swal-popup',
        },
      });  
  };

  return {
    showNormalAlert,
    deleteWarningAlert,
    fancyAlert
  };
};

export default SentAlert;
export const { showNormalAlert, deleteWarningAlert, fancyAlert } = SentAlert();

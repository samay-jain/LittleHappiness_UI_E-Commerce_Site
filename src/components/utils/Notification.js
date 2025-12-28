import React from 'react'
import { toast, ToastContainer } from 'react-toastify'

export default function Notification(notificationType, notificationMessage) {

    const notify = (notificationType, notificationMessage) =>{
        toast(notificationMessage, {
            type: notificationType,
            position: "top-right",
            autoClose: 5000,
            hideProgressBar: false,
            closeOnClick: false,
            pauseOnHover: true,
            draggable: true,
            progress: undefined,
            theme: "light"
        });
    }

    notify(notificationType, notificationMessage)

  return (
    <ToastContainer
    position="top-right"
    autoClose={5000}
    hideProgressBar={false}
    newestOnTop={false}
    closeOnClick={false}
    rtl={false}
    pauseOnFocusLoss
    draggable
    pauseOnHover
    theme="light"
    />
  )
}


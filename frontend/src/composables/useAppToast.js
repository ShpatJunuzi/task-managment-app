import Swal from 'sweetalert2'

export function useAppToast() {
  const toast = Swal.mixin({
    toast: true,
    position: 'top-end',
    showConfirmButton: false,
    timer: 3000,
    timerProgressBar: true,
  })

  function showSuccess(message) {
    toast.fire({ icon: 'success', title: message })
  }

  function showWarning(message) {
    toast.fire({ icon: 'warning', title: message })
  }

  function showError(message) {
    toast.fire({ icon: 'error', title: message })
  }

  function showDialog(title, text, confirmButtonText) {
  return Swal.fire({
    title,
    text,
    icon: 'warning',
    showCancelButton: true,
    confirmButtonColor: '#3085d6',
    cancelButtonColor: '#d33',
    confirmButtonText
  })
}

return { showSuccess, showWarning, showError, showDialog }
}
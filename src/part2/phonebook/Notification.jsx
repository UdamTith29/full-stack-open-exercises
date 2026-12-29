const Notification = ({ successMsg, deleteMsg }) => {
  if (successMsg === null && deleteMsg === null) {
    return null
  }

  const messageClass = successMsg 
    ? 'message success'
    : 'message delete'

  return (
    <div className={messageClass}>
      {successMsg || deleteMsg}
    </div>
  )
}

export default Notification
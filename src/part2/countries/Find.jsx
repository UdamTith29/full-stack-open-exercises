const Find = ({ value, onChange }) => {
  return (
    <div>
      <p className="find">
        find countries <input value={value} onChange={onChange} />
      </p>
    </div>
  )
}

export default Find
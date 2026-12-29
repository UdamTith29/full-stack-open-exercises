const Persons = ({ persons, deleteBtn }) => {
  return (
    <div>
      {persons.length === 0 && <p>Not found</p>}

      {persons.map(person =>
        <p key={person.id}>
          {person.name} {person.number}

          <button onClick={() => deleteBtn(person.id, person.name)}> 
            delete
          </button>
        </p>
      )}
    </div>
  )
}

export default Persons
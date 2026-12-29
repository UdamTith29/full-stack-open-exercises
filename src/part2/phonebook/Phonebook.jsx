import { useState, useEffect } from "react";
import Filter from "./Filter";
import PersonForm from "./PersonForm";
import Persons from "./Persons";
import personsServices from "../../services/persons";
import Notification from "./Notification";

const Phonebook = () => {
  const [persons, setPersons] = useState([])
  const [newName, setNewName] = useState('')
  const [newNumber, setNewNumber] = useState('')
  const [filter, setFilter] = useState('')
  const [successMsg, setSuccessMsg] = useState(null)
  const [deleteMsg, setDeleteMsg] = useState(null)

  useEffect(() => {
    // console.log('effect')
    personsServices
      .getAllPersons()
      .then(initialPersons => {
        // console.log('promise fulfilled')
        setPersons(initialPersons)
      })
  }, [])
  // console.log('render', persons.length, 'persons')

  const addPerson = (event) => {
    event.preventDefault()

    const name = newName.trim()
    const number = newNumber.trim()

    if (name === '' || number === '') {
      alert('Name and number are required!')
      return
    }

    const existingPerson = persons.find(person => person.name === name)

    if (existingPerson) {
      updatePerson(existingPerson, number)
      return
    }

    const newPerson = {
      name: name,
      number: number,
      // id: persons.length + 1 (>>> json creates id)
    }

    personsServices
      .createPerson(newPerson)
      .then(returnedPerson => {
        setPersons(persons.concat(returnedPerson))
        setNewName('')
        setNewNumber('')
        setSuccessMsg(`Added ${returnedPerson.name}`)
        setTimeout(() => {
          setSuccessMsg(null)
        }, 4000)
      })
  }

  const updatePerson = (person, number) => {
    // console.log(`prev:${person.number} new:${number}`)
    if (person.number === number) {
      alert(`${person.name} is already added to phonebook!`)
      return
    }

    const confirmUpdate = window.confirm(`${person.name} is already added to phonebook. Do you want to replace the old number with a new one?`)
    if (confirmUpdate) {
      const updatedPerson = {
        ...person,
        number: number
      }

      personsServices
        .updatePerson(person.id, updatedPerson)
        .then(returnedPerson => {
          setPersons(persons.map(p =>
            p.id === person.id ? returnedPerson : p
          ))
          setNewName('')
          setNewNumber('')
          setSuccessMsg(`Updated ${returnedPerson.name}'s number`)
          setTimeout(() => {
            setSuccessMsg(null)
          }, 5000);
        })
    }
  }

  const handleNameChange = (event) => {
    // console.log(event.target.value)
    setNewName(event.target.value)
  }

  const handleNumberChange = (event) => {
    // console.log(event.target.value)
    setNewNumber(event.target.value)
  }

  const handleFilterChange = (event) => {
    // console.log(event.target.value)
    setFilter(event.target.value)
  }

  const deletePerson = (id, name) => {
    const confirmDelete = window.confirm(`Delete ${name}?`)

    if (confirmDelete) {
      personsServices
        .deletePerson(id)
        .then(() => {
          setPersons(persons.filter(person => person.id !== id))
          
          setDeleteMsg(`Deleted ${name}`)
          
          setTimeout(() => {
            setDeleteMsg(null)
          }, 3000);
        })
        .catch(error => {
          console.log('Delete failed:', error)
          
          setDeleteMsg(`Information of ${name} has been removed from server`)
          
          setPersons(persons.filter(person => person.id !== id))
          
          setTimeout(() => {
            setDeleteMsg(null)
          }, 4000);
        })

    }
  }

  const personsToShow = persons.filter(person =>
    person.name.toLowerCase().includes(filter.toLowerCase())
  )

  return (
    <div>
      <h2>Phonebook</h2>
      <Notification 
        successMsg={successMsg} 
        deleteMsg={deleteMsg}
      />

      <Filter
        filter={filter}
        onChange={handleFilterChange}
      />

      <h3>Add a new</h3>
      <PersonForm
        newName={newName}
        newNumber={newNumber}
        onNameChange={handleNameChange}
        onNumberChange={handleNumberChange}
        onSubmit={addPerson}
      />

      <h3>Numbers</h3>
      <Persons
        persons={personsToShow}
        deleteBtn={deletePerson}
      />
    </div>
  )
}

export default Phonebook
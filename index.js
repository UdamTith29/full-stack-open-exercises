const cors = require('cors')
const morgan = require('morgan')
const express = require('express')
const app = express()

let persons = [
  {
    "id": "1",
    "name": "Arto Hellas",
    "number": "040-123456"
  },
  {
    "id": "2",
    "name": "Ada Lovelace",
    "number": "39-44-5323523"
  },
  {
    "id": "3",
    "name": "Dan Abramov",
    "number": "12-43-234345"
  },
  {
    "id": "4",
    "name": "Mary Poppendieck",
    "number": "39-23-6423122"
  }
]

app.use(express.json())

const path = require('path')
app.use(express.static(path.join(__dirname, 'dist')))

morgan.token('body', (request) => {
  return JSON.stringify(request.body)
})

app.use(morgan(':method :url :status :body'))

app.use(cors({
  origin: 'http://localhost:5173'
}))

// app.get('/', (request, response) => {
//   response.send('<h1>Hello Node.js & Express</h1>')
// })

app.get('/info', (request, response) => {
  const total = persons.length 

  const time = new Date().toLocaleString('en-GB', {
    timeZone: 'Asia/Phnom_Penh',
    timeZoneName: 'short'
  })

  response.send(`
    <div>
      <p>Phonebook has info for ${total} people</p>
      <p>${time}</p>
    </div>
  `)
})

app.get('/api/persons', (request, response) => {
  response.json(persons)
})

app.get('/api/persons/:id', (request, response) => {
  const id = request.params.id
  const person = persons.find(p => p.id === id)
  
  if (person) {
    response.json(person)
  } else {
    response.status(404).end()
  }
})

app.post('/api/persons', (request, response) => {
  const payload = request.body

  if (!payload.name?.trim() || !payload.number?.trim()) {
    return response.status(400).json({
      error: 'name and number are both required'
    })
  }

  const existingName = persons.find(p => p.name === payload.name)
  if (existingName) {
    return response.status(400).json({
      error: 'name must be unique'
    })
  }

  const person = {
    id: String(Math.floor(Math.random() * 100000)),
    name: payload.name,
    number: payload.number
  }

  persons = persons.concat(person)
  response.status(201).json(person)
})

app.put('/api/persons/:id', (request, response) => {
  const id = request.params.id
  const body = request.body
  const person = persons.find(p => p.id === id)

  if (!person) {
    return response.status(404).json({
      error: 'person not found'
    })
  }

  const updatedPerson = {
    ...person,
    number: body.number
  }

  persons = persons.map(p =>
    p.id === id ? updatedPerson : p
  )

  response.json(updatedPerson)
})

app.delete('/api/persons/:id', (request, response) => {
  const id = request.params.id
  const person = persons.find(p => p.id === id)

  if (person) {
    persons = persons.filter(p => p.id !== id)
    response.status(204).end()
  } else {
    response.status(404).end()
  }
})

const PORT = process.env.PORT || 3001
app.listen(PORT, '0.0.0.0', () => {
  console.log(`Server running on port ${PORT}`)
})
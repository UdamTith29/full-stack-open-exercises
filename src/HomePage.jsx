import { Link } from "react-router-dom";

const Home = () => {
  return (
    <div>
      <h1>Full Stack Exercises</h1>

      <h3>Part 0</h3>
      <ul>
        <li><Link to='/part0/review'>Review</Link></li>
        <li><Link to='/part0/new-note-single-page-app'>SPA</Link></li>
      </ul>

      <h3>Part 1</h3>
      <ul>
        <li><Link to='/part1/course-info'>Course Info</Link></li>
        <li><Link to='/part1/unicafe'>Unicafe</Link></li>
        <li><Link to='/part1/anecdotes'>Anecdotes</Link></li>
      </ul>

      <h3>Part 2</h3>
      <ul>
        <li><Link to='/part2/course-info'>Course Info</Link></li>
        <li><Link to='/part2/phonebook'>Phonebook</Link></li>
        <li><Link to='/part2/countries'>Countries</Link></li>
      </ul>
    </div>
  )
}

export default Home

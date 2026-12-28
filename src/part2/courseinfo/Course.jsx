const Header = ({ title }) => <h2>{title}</h2>

const Part = ({ part, exe }) => <p>{part} {exe}</p>

const Course = ({ course }) => {
  console.log(course)
  const totalExercises = course.parts.reduce(
    (sum, part) => sum + part.exercises,
    0
  )

  return (
    <div>
      <Header title={course.name} />

      {course.parts.map(part => (
        <Part
          key={part.id}
          part={part.name}
          exe={part.exercises}
        />
      ))}

      <p>
        <strong>Total of {totalExercises} exercises</strong>
      </p>
    </div>
  )
}

export default Course

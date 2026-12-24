const contents = [
  {
    title: '0.1: HTML',
    description: 'Review the basics of HTML by reading this tutorial from Mozilla: ',
    link: 'https://developer.mozilla.org/en-US/docs/Learn_web_development/Getting_started/Your_first_website/Creating_the_content',
    linkTitle: 'HTML tutorial'
  },
  {
    title: '0.2: CSS',
    description: 'Review the basics of CSS by reading this tutorial from Mozilla: ',
    link: 'https://developer.mozilla.org/en-US/docs/Learn_web_development/Getting_started/Your_first_website/Styling_the_content',
    linkTitle: 'CSS tutorial'
  },
  {
    title: '0.3: HTML forms',
    description: "Learn about the basics of HTML by reading Mozilla's turtorial ",
    link: 'https://developer.mozilla.org/en-US/docs/Learn_web_development/Extensions/Forms/Your_first_form',
    linkTitle: 'Your first form.'
  }
]

const Content = ({ title, description, link, linkTitle }) => (
    <section>
      <h3>{title}</h3>
      <p>{description}
        <a href={link} target="_blank" rel="noopener noreferrer">
          {linkTitle}
        </a>
      </p>
    </section>
)

const Review = () => (
  <main>
    {contents.map(content => (
      <Content key={content.title} {...content} />
    ))}
  </main>
)

export default Review

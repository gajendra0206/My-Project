import "../styles/about.css";
function About() {
    
  return (
    <>
      <header className="header-about">
        <h1>About Math Master</h1>
      </header>

      <main className="main-about">
        <section className="about-section">
          <h2>Our Mission</h2>
          <p>
            This website is dedicated to making mathematics accessible and
            understandable for everyone. Whether you're a student, teacher, or
            math enthusiast, our goal is to provide clear explanations,
            interactive tools, and comprehensive resources about mathematical
            functions.
          </p>
        </section>

        <section className="about-section">
          <h2>What We Offer</h2>
          <p>
            Explore a variety of mathematical functions including linear,
            quadratic, polynomial, exponential, logarithmic, and trigonometric
            functions. Our interactive calculators and visualizations help you
            grasp the concepts with ease.
          </p>
        </section>

        <section className="about-section">
          <h2>Why Mathematics?</h2>
          <p>
            Mathematics is the language of science and technology. Understanding
            functions and their behaviors is fundamental to many fields such as
            physics, engineering, economics, and computer science. We believe
            learning math should be engaging and practical.
          </p>
        </section>

      </main>
    </>
  );
}
export default About;

export default function Contact() {
  return (
    <section id="contact">
      <h2>Get In Touch</h2>
      <p>Let's work together to create something amazing.</p>
      
      <div>
        <a href="mailto:your.email@example.com">Contact Me</a>
        <a href="/resume.pdf" download>Download Resume</a>
      </div>
      
      {/* Social Links */}
      <div>
        <a href="https://github.com/yourusername" target="_blank" rel="noopener noreferrer">
          GitHub
        </a>
        <a href="https://linkedin.com/in/yourusername" target="_blank" rel="noopener noreferrer">
          LinkedIn
        </a>
        <a href="https://twitter.com/yourusername" target="_blank" rel="noopener noreferrer">
          Twitter
        </a>
      </div>
    </section>
  );
}
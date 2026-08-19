
import Header from "../component/Header";
import About from "../component/About";
import Skills from "../component/Skills";
import Footer from "../component/Footer";
import "../App.css";

function Home() {
  const student = {
    name: "Jiya",
    role: "CS Undergrad → Quant Finance & Data Science",
    bio:  "CS undergraduate exploring data science, quantitative finance, and the intersection of technology and numbers.",
    skills: [
      "Python",
      "SQL",
      "Machine Learning",
      "Prophet & XGBoost",
      "React",
      "Streamlit",
      "Data Analysis",
      "Digital Marketing",
      "Content Creation",
    ],
    socials: [
      { name: "Instagram", link: "https://instagram.com/4evr.jiya" },
      { name: "LinkedIn", link: "https://linkedin.com" },
      { name: "GitHub", link: "https://github.com" },
    ],
  };

  return (
    <div className="app">
      
      <Header
        
  name={student.name}
  role={student.role}
  bio={student.bio}
      />
      <About
  bio={student.bio}
/>
      <Skills skills={student.skills} />
      <Footer name={student.name} socials={student.socials} />
    </div>
  );
}

export default Home; 
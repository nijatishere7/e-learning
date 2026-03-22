import React from "react";

// Components
import Hero from "./components/Hero";
import Header from "./components/Header";
import FaqSec from "./components/FaqSec";
import Footer from "./components/Footer";
import Courses from "./components/Courses";
import Benefits from "./components/Benefits";
import Testimonials from "./components/Testimonials";

const App = () => {
  return (
    <>
      <Header />
      <main>
        <Hero />
        <Benefits />
        <Courses />
        <Testimonials />
        <FaqSec />
      </main>
      <Footer />
    </>
  );
};

export default App;

import React from 'react';
import Nav from './components/Nav';
import Hero from './components/Hero';
import Stack from './components/Stack';
import Experience from './components/Experience';
import About from './components/About';
import Contact from './components/Contact';
import './App.css';

export default function App() {
  return (
    <div className="app">
      <Nav />
      <main>
        <Hero />
        <Stack />
        <Experience />
        <About />
        <Contact />
      </main>
    </div>
  );
}

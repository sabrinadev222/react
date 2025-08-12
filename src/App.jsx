import { useState } from 'react'
import './App.css';


export default function App() {
  return (
    <div className="container" role="main">
    
      <aside className="fufufafa" aria-label="Profil">
        <div className="avatar">
          <img src ="/foto.jpeg" alt="Foto saya"
          />
        </div>
        <h1>Sabrinia Vivia Hilwana</h1>
        <p className="role">Web Developer • Flutter • Ai • Pelajar</p>


        <div className="contact">
          <div className="pill">
            <span>Email : </span>
            <strong>hilwanasabrina9@gmail.com</strong>
          </div>
          <div className="pill">
            <span>Telepon : </span>
            <strong>+62 821-4268-6231</strong>
          </div>
          <div className="pill">
            <span>Lokasi : </span>
            <strong>Malang, Indonesia</strong>
          </div>
        </div>

       
      </aside>

      <div className="main">
        <section className="card hero">
          <div className="hero-left">
            <h2>I am hilwa</h2>
            <p>
              Saya membuat portofolio sederhana untuk dikembangkan kedepannya,
              mohon dukungannya!

            </p>
            
          </div>
          <div style={{ minWidth: "220px", textAlign: "right" }}>
            <div className="stat">3+</div>
            <div>Visual Studio Code</div>
            <div className="stat">1k+</div>
            <div>Apache netbeans</div>
          </div>
        </section>

        <section className="card" id="about">
          <h3>Tentang Saya</h3>
          <p>
            Aku belajar pemograman menggunakan..
          </p>
          <div className="skill-list">
            <div className="skill">HTML</div>
            <div className="skill">CSS</div>
            <div className="skill">JavaScript</div>
            <div className="skill">Dart</div>
            <div className="skill">Figma</div>
            <div className="skill">DLL</div>
          </div>
        </section>

        

        
      </div>
    </div>
  );
}
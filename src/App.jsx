import React, { useRef, useState } from "react";
import Header from "./components/Header.jsx";
import Hero from "./components/Hero.jsx";
import Problems from "./components/Problems.jsx";
import Audience from "./components/Audience.jsx";
import Sources from "./components/Sources.jsx";
import Faq from "./components/Faq.jsx";
import Demo from "./components/Demo.jsx";
import Company from "./components/Company.jsx";
import Related from "./components/Related.jsx";
import Footer from "./components/Footer.jsx";
import Policy from "./components/Policy.jsx";
import IconLibrary from "./components/IconLibrary.jsx";
import { usePageMotion } from "./hooks.js";

export default function App() {
  const [business, setBusiness] = useState("");
  const dialogRef = useRef(null);
  const progressRef = useRef(null);
  usePageMotion(progressRef);
  return (
    <>
      <div className="reading-progress" aria-hidden="true" ref={progressRef} />
      <IconLibrary />
      <a className="skip" href="#main">
        Перейти к содержимому
      </a>
      <Header />
      <main id="main">
        <Hero />
        <Audience />
        <Problems />
        <Sources />
        <Faq />
        <Demo
          business={business}
          onBusinessChange={setBusiness}
          onOpenPolicy={() => dialogRef.current.showModal()}
        />
        <Company />
        <Related />
      </main>
      <Footer />
      <Policy dialogRef={dialogRef} onClose={() => dialogRef.current.close()} />
    </>
  );
}

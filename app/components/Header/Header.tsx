"use client";
import "./Header.css";

const Header = () => {
  return (
    <>
      <div className="container">
        <div className="name">Arun</div>
        <div className="sections">
          <div className="heading">Home</div>
          <div className="heading">Services</div>
          <div className="heading">Skills</div>
          <div className="heading">Education</div>
          <div className="heading">Contact</div>
        </div>
      </div>
    </>
  );
};

export default Header;

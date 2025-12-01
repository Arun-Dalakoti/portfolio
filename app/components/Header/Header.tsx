"use client";
import Image from "next/image";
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
      <div className="image-container">
        <Image
          src={"/main.jpg"}
          alt={"main-image"}
          fill
          style={{ objectFit: 'cover' }}
          priority
        />
      </div>
    </>
  );
};

export default Header;

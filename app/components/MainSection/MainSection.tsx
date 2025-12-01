"use client";

import Image from "next/image";
import "./MainSection.css";
import TypewriterText from "../TypewriterText/TypewriterText";

const GITHUB_URL = "https://github.com/Arun-Dalakoti";
const LINKED_URL = "https://www.linkedin.com/in/arun-dalakoti-349969234/";

const MainSection = () => {
  const onGithubClick = () => {
    window.location.href = LINKED_URL;
  };

  const onLinkedInClick = () => {
    window.location.href = GITHUB_URL;
  };

  return (
    <section className="description-section">
      <div className="image-container">
        <Image
          src={"/main.jpg"}
          alt={"main-image"}
          fill
          style={{ objectFit: "cover" }}
          priority
        />
      </div>
      <div className="description-info">
        <h1 className="about">
          Hi, It&apos;s <span>Arun</span>
        </h1>
        <h1 className="about">
          I&apos;m a <TypewriterText />
        </h1>
        <div className="about-section">
          <p className="current-status">
            Senior Software Engineer @ Lenskart | Next.js • React • E-commerce
          </p>
          <p className="description">
            Results-driven Frontend Engineer specializing in Next.js and React,
            with a proven track record of architecting high-performance
            e-commerce solutions at Lenskart. I&apos;ve led the development of a
            scalable checkout microservice that improved page load times by 40%,
            integrated multiple payment gateways to boost conversions by 60%,
            and implemented internationalization for global markets. Passionate
            about building modular, accessible UIs that deliver measurable
            business impact while optimizing developer experience through modern
            frontend architectures.
          </p>
          <div className="connect">
            <div className="connect-image" onClick={onGithubClick}>
              <Image
                src="/svg/github.svg"
                alt="GitHub"
                width={24}
                height={24}
              />
            </div>
            <div className="connect-image" onClick={onLinkedInClick}>
              <Image
                src={"/svg/linkedin.svg"}
                alt={"linkedin"}
                width={20}
                height={20}
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default MainSection;

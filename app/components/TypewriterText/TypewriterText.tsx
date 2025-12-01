"use client";

import { useEffect, useState } from "react";

const words = ["Senior Software Engineer", "React Developer"];
const TypewriterText = () => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [currentText, setCurrentText] = useState("");
  const [isDeleting, setIsDeleting] = useState(false);

  useEffect(() => {
    const currentWord = words[currentIndex];

    const timer = setTimeout(
      () => {
        if (currentIndex === words?.length) {
          setCurrentIndex(0);
        }

        if (!isDeleting) {
          setCurrentText(currentWord?.substring(0, currentText?.length + 1));

          if (currentText === currentWord) {
            setTimeout(() => setIsDeleting(true), 2000);
          }
        } else {
          setCurrentText(currentText?.substring(0, currentText?.length - 1));

          if (currentText === "") {
            setIsDeleting(false);
            setCurrentIndex((prev) => prev + 1);
          }
        }
      },
      isDeleting ? 100 : 150
    );

    return () => clearTimeout(timer);
  }, [currentIndex, currentText, currentText?.length, isDeleting]);

  return (
    <>
      <span>{currentText}</span>
      <span className="cursor">|</span>
    </>
  );
};

export default TypewriterText;

import React from "react";

const Intro = () => {
  return (
    <div className="flex items-center justify-center flex-col text-center pt-20 pb-6">
      <h1 className="text-4xl md:text-7xl mb-2 md:mb-4 font-bold">
        Calley Hayes
      </h1>
      <p className="text-base md:text-xl mb-3 font-medium">
        Front End Developer
      </p>
      <div className="text-sm/6 max-w-xl mb-6">
        <p className="mb-4">
          Hi, I'm Calley. I'm a front-end developer passionate about building
          clean, responsive, and accessible web experiences.
        </p>
        {/* <p>
          I specialize in React and modern JavaScript frameworks, with a focus
          on performance, usability, and visual polish. I love turning complex
          problems into intuitive interfaces and enjoy collaborating closely
          with designers and backend developers to bring ideas to life.
        </p> */}
      </div>
    </div>
  );
};

export default Intro;

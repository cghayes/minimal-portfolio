import React from "react";

const images = import.meta.glob("./img/*.{png,jpg,jpeg,svg}", {
  eager: true,
});

const Wrapper = () => {
  const functionality = [
    {
      title: "Dynamic cell types",
      description:
        "Free-text fields, dropdowns, and popup modals for longer text or comments.",
    },
    {
      title: "Real-time collaboration",
      description:
        "Built with Socket.io to synchronize updates across users without page refresh.",
    },
    {
      title: "Scalable architecture",
      description:
        "Structured to support large datasets and extendable column types.",
    },
    {
      title: "User-focused design",
      description:
        "Clean and accessible interface consistent with product guidelines.",
    },
  ];

  // const imageList = Object.values(images).map((image, index) => (
  //   <img key={index} src={image} alt={`Image ${index}`} />
  // ));

  const imageList = [
    {
      src: './img/Screenshot1.png'
    }
  ]
  console.log(imageList)

  return (
    <div>
      <div className="intro">
        <p>
          I designed and built an interactive, collaborative data table to
          streamline information entry and review within a SaaS platform.
          Developed with React Table and enhanced with Socket.io, the table
          supports live multi-user updates—similar to Microsoft Docs—so that
          changes appear instantly across sessions.
        </p>
        <div>
          Key functionality:
          <ul>
            {functionality.map((item) => {
              return (
                <li>
                  <b>{item.title}: </b>
                  {item.description}
                </li>
              );
            })}
          </ul>
        </div>
        <p>
          This was an especially challenging project, as I was early in my React
          journey and had little prior experience with React Table. By
          collaborating closely with my full-stack team lead, I quickly ramped
          up and delivered a complex feature.
        </p>
      </div>
      <div className="gallery">
          <img src="/img/Screenshot1.png"></img>
      </div>
    </div>
  );
};

export default Wrapper;

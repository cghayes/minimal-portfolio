import React from "react";
import PORTFOLIO_DATA from "../../data/portfolio";
import PortfolioItem from "./PortfolioItem";

const Portfolio = () => {
  return (
    <div className="flex flex-col md:flex-row items-center justify-center">
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {PORTFOLIO_DATA.map((project) => {
          const { imgUrl, title, stack, link } = project;

          return (
            <PortfolioItem
              imgUrl={imgUrl}
              title={title}
              stack={stack}
              link={link}
            />
          );
        })}
      </div>
    </div>
  );
};

export default Portfolio;

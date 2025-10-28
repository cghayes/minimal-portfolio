import React from "react";
import experience from "../../data/experience";
import TimelineItem from "./TimelineItem";
import Title from "../Title";
import education from "../../data/education";

const Timeline = () => {
  return (
    <div className="flex flex-col mx-auto justify-center my-20 w-full md:w-7/12">
      <div className="mb-10">
        <Title title="Experience" />
        {experience.map((item) => {
          const { year, title, duration, details } = item;

          return <TimelineItem {...{ year, title, duration, details }} />;
        })}
      </div>
      <div>
        <Title title="Education" />
        {education.map((item) => {
          const { year, title, duration, details } = item;

          return <TimelineItem {...{ year, title, duration, details }} />;
        })}
      </div>
    </div>
  );
};

export default Timeline;

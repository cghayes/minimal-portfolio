import React from "react";

type TimelineItemProps = {
  year: string;
  title: string;
  duration: string;
  details: string;
};

const TimelineItem = ({
  year,
  title,
  duration,
  details,
}: TimelineItemProps) => {
  return (
    <ol className="flex flex-col md-flex-row relative border-l border-stone-400">
      <li className="mb-10 ml-4">
        <div
          className="absolute w-3 h-3 bg-stone-400 rounded-full mt-2 left-2 border border-white"
          style={{ left: -6.5, top: -9 }}
        />
        <p className="flex flex-wrap gap-4 flex-row items-center justify-start text-xs md:text-sm">
          <span className="inline-block px-2 py-1 font-semibold text-white bg-stone-900 rounded-md">
            {year}
          </span>
          <h3 className="text-lg font-semibold">{title}</h3>
          <div className="my-1 text-sm font-normal leading-none text-stone-400">
            {duration}
          </div>
          <p className="my-1 text-base font-normal text-left">{details}</p>
        </p>
      </li>
    </ol>
  );
};

export default TimelineItem;

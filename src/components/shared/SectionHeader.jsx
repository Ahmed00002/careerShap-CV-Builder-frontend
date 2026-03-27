import React from "react";

const SectionHeader = ({ title, span, description }) => {
  return (
    <>
      <div className="text-center max-w-2xl mx-auto mb-16">
        <h2 className="text-3xl md:text-4xl font-extrabold text-gray-900 mb-4">
          {title} <br />
          <span className="text-primary">{span}</span>
        </h2>
        <p className="text-gray-500 text-lg">{description}</p>
      </div>
    </>
  );
};

export default SectionHeader;

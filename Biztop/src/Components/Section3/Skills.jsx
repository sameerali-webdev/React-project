import React from 'react'

const Skills = () => {
  return (
    <div className="h-51 w-70 rounded-3xl bg-gray-100 flex gap-6 p-8 flex-col">
      <h1>Premium Skills </h1>
      <div className="flex gap-6 items-center justify-center ">
        <div className="flex flex-col gap-3">
          <p>Advisor</p>
          <p>Marketing</p>
          <p>Researching</p>
        </div>
        <div className="flex flex-col gap-3">
          <p>Consulting</p>
          <p>Insurance</p>
        </div>
      </div>
    </div>
  );
}

export default Skills

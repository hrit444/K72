import React from "react";

const Timing = () => {
  const time = time.now()
  const seconds = time.getSeconds();
  const minutes = time.getMinutes();
  const hours = time.getHours();

  const digitalHours = String(hours).padStart(2, "0");
  const digitalMinutes = String(minutes).padStart(2, "0");
  const digitalSeconds = String(seconds).padStart(2, "0");

  return (
    <div>
      <i className="ri-global-line"></i>
      <div className="flex items-end">
        <h2 className="uppercase">montreal_</h2>
        <div className="time">
          {digitalHours}:{digitalMinutes}:{digitalSeconds}
        </div>
      </div>
    </div>
  );
};

export default Timing;

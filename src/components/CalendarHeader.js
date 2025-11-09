import dayjs from "dayjs";
import React, { useContext } from "react";
import logo from "../assets/logo.png";
import GlobalContext from "../context/GlobalContext";

export default function CalendarHeader(props) {
  const { monthIndex, setMonthIndex } = useContext(GlobalContext);
  const { toggleWeekOrMonth, weekOrMonth } = props;

  function handlePrevMonth() {
    setMonthIndex(monthIndex - 1);
  }
  function handleNextMonth() {
    setMonthIndex(monthIndex + 1);
  }
  function handleReset() {
    setMonthIndex(
      monthIndex === dayjs().month()
        ? monthIndex + Math.random()
        : dayjs().month()
    );
  }

  return (
    // Assuming the header might have a light background for black text to be visible
    // I've removed the 'bg-black' and 'text-white' added previously,
    // but you might need to manually ensure the header background is light.
    <header className="px-4 py-2 flex items-center">
      {/* Significantly increased logo size (e.g., to w-32 h-32) */}
      <img src={logo} alt="calender" className="mr-2 w-32 h-32" />
      <h1 className="mr-10 text-xl fond-bold">
        {/* ProSyncX: Changed color to black, kept bold/italic/weight 700 */}
        <span style={{ color: "black", fontWeight: 700 }}>ProSyncX</span>
        {/* Event Management: Changed color to black, kept bold/italic/weight 700 */}
        <span style={{ color: "black", fontWeight: 700 }}>
          {" "}
          Event Management
        </span>
      </h1>

      {/* Changed text/border for 'Today' button to a dark color for contrast against a light background */}
      <button
        onClick={handleReset}
        className="border border-gray-700 text-gray-700 rounded py-2 px-4 mr-5"
      >
        Today
      </button>
      <button onClick={handlePrevMonth}>
        {/* Changed icon color to a dark color */}
        <span className="material-icons-outlined cursor-pointer text-gray-700 mx-2">
          chevron_left
        </span>
      </button>
      <button onClick={handleNextMonth}>
        {/* Changed icon color to a dark color */}
        <span className="material-icons-outlined cursor-pointer text-gray-700 mx-2">
          chevron_right
        </span>
      </button>
      {/* Changed date color to a dark color */}
      <h2 className="ml-4 text-xl text-gray-700 font-bold">
        {dayjs(new Date(dayjs().year(), monthIndex)).format("MMMM YYYY")}
      </h2>

      <div
        className="container-right float-right right-0 ml-80"
        style={{ backgroundColor: "lightblue", marginLeft: "75%" }}
      >
        <button
          className="float-right border rounded py-2 px-4 right-0"
          onClick={toggleWeekOrMonth}
        >
          {weekOrMonth}
        </button>
      </div>
    </header>
  );
}

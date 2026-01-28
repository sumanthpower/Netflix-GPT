import React from "react";
import GptSearchBar from "./GptSearchBar";
import GptMovieSuggestions from "./GptMovieSuggestions";
import { BG_URL } from "../utils/constants";

const GptPage = () => {
  return (
    <>
      <div className="absolute -z-10">
        <img className="  md:p-0" src={BG_URL} alt="Bg-img" />
      </div>
      <div className="">
        <GptSearchBar />
        <GptMovieSuggestions />
      </div>
    </>
  );
};

export default GptPage;

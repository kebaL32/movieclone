import React, { useEffect, useState } from "react";
import styles from "./DisplayRow.module.css";
import Slideshow from "./../Slideshow/Slideshow";
import { movies } from "./../../Data/Data";
import { movieInstance } from "../Utility/MovieInstance";
import requests from "../Utility/requestURLs";
function DisplayRow() {
  const [movies, setMovies] = useState({
    trending: [],
    netflixOriginals: [],
    topRated: [],
    action: [],
    comedy: [],
    horror: [],
    romance: [],
    documentaries: [],
  });

  useEffect(()=>{
    fetchMovies()
  },[])

  const fetchMovies = async () => {
    try {
      const [
        trendingRes,
        netflixRes,
        topRatedRes,
        actionRes,
        comedyRes,
        horrorRes,
        romanticRes,
        docRes,
      ] = await Promise.all([
        movieInstance.get(requests.fetchTrending),
        movieInstance.get(requests.fetchNetflixOriginals),
        movieInstance.get(requests.fetchTopRatedMovies),
        movieInstance.get(requests.fetchActionMovies),
        movieInstance.get(requests.fetchComedyMovies),
        movieInstance.get(requests.fetchHorrorMovies),
        movieInstance.get(requests.fetchRomanceMovies),
        movieInstance.get(requests.fetchDocumentaries),
      ]);

      setMovies({
        trending: trendingRes.data.results,
        netflixOriginals: netflixRes.data.results,
        topRated: topRatedRes.data.results,
        action: actionRes.data.results,
        comedy: comedyRes.data.results,
        horror: horrorRes.data.results,
        romance: romanticRes.data.results,
        documentaries: docRes.data.results,
      });
    } catch (error) {
      console.log(error);
    }
  };

  return (
    <div className={styles.mainWrapper}>
      <Slideshow title="Movie trending" movies={movies.trending} />
      <Slideshow title="Popuar on Netflix" movies={movies.netflixOriginals} />
      <Slideshow title="Action" movies={movies.action} />
      <Slideshow title="Comedy" movies={movies.comedy} />
      <Slideshow title="Horror" movies={movies.horror} />
      <Slideshow title="Romance" movies={movies.romance} />
      <Slideshow title="Documentaries" movies={movies.documentaries} />
    </div>
  );
}

export default DisplayRow;

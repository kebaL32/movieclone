import React, { useEffect, useState } from "react";
import NetflixBannerLogo from "../../assets/image/logo.png";
import { Play, Info } from "lucide-react";
import styles from "./Banner.module.css";
import {movieInstance} from '../Utility/MovieInstance'
import requests from '../Utility/requestURLs'

const BANNER_BASE= "https://image.tmdb.org/t/p/original/"

function Banner() {

  const [bannerImage, setBannerImage]= useState({})

  useEffect(()=>{
    async function fetchBannerImage() {
      const request = await movieInstance.get(requests.fetchNetflixOriginals)
      setBannerImage(
        request.data.results[Math.floor(Math.random()*request.data.results.length)]
      )
      
    }
    fetchBannerImage()
  },[])

function truncate(str,n){
  return str?.length>n ? str.substr(0,n-1)+"..." : str
}

  return (
    <div
      className={styles.banner}
      style={{
        backgroundSize: "cover",
        backgroundImage: `url("${BANNER_BASE}${bannerImage.backdrop_path}")`,
      }}
    >
      <div className={styles.contents}>
        <img
          className={styles.logoImg}
          src={NetflixBannerLogo}
          alt="Netflix logo"
        />

        {/* title */}
        <h1 className={styles.title}>{bannerImage?.original_name}</h1>

        {/* description */}
        <p className={styles.description}>
          {truncate(bannerImage?.overview,150)}
        </p>

        {/* buttons */}
        <div className={styles.buttoncontainer}>
          <button className={styles.button}>
            <Play size={30} />
            Play
          </button>

          <button className={styles.button}>
            <Info size={30} />
            My List
          </button>
        </div>
      </div>

      {/* fading */}
      <div className={styles.fadeBottom}></div>
    </div>
  );
}

export default Banner;

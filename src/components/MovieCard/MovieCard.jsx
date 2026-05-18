import React from "react";
import styles from "./MovieCard.module.css";
import { FaCirclePlay } from "react-icons/fa6";
import { BsPlusCircle } from "react-icons/bs";
import { GoCheckCircleFill } from "react-icons/go";
import { IoIosArrowDropdownCircle } from "react-icons/io";

const IMAGE_BASE = "https://image.tmdb.org/t/p/w500";

function MovieCard({ movie }) {
  const genres = ["Adventure", "Action", "Thriller"];

  return (
    <div className={styles.cardWrapper}>
  
      <img
        className={styles.poster}
        src={`${IMAGE_BASE}${movie?.poster_path}`}
        alt="poster image"
      />

      <div className={styles.hoverCard}>
        <div className={styles.imageBox}>
          <img
            className={styles.hoverImage}
            src={`${IMAGE_BASE}${movie?.backdrop_path || movie?.poster_path}`}
            alt="hover image"
          />

          <div className={styles.progressBarContainer}>
            <div
              className={styles.progressBarActive}
              style={{ width: "45%" }}
            />
          </div>
        </div>

        <div className={styles.infoContainer}>
          <div className={styles.badge}>Recently added</div>

          <div className={styles.buttonRow}>
            <FaCirclePlay
              className={styles.circleButton}
              color="white"
              size={38}
            />
            <BsPlusCircle
              className={styles.circleButton}
              color="white"
              size={34}
            />
            <GoCheckCircleFill
              className={styles.circleButton}
              color="white"
              size={34}
            />
            <div className={styles.dropdown}>
              <IoIosArrowDropdownCircle
                className={styles.circleButton}
                color="white"
                size={34}
              />
            </div>
          </div>

          <div className={styles.metaRow}>
            <span className={styles.tag}>U/A 16+</span>
            <span className={styles.tag}>Movie</span>
            <span className={styles.tag}>HD</span>
          </div>

          <div className={styles.genres}>
            {genres.map((g, index) => (
              <span key={index}>
                {g}
                {index !== genres.length - 1 && (
                  <span className={styles.dot}> • </span>
                )}
              </span>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

export default MovieCard;
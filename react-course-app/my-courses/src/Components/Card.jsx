import React from "react";
import { FcLike } from "react-icons/fc";
import { toast } from "react-toastify";

const Card = ({ courses, likedCourses, setLikedCourses }) => {

    const clickHandler = () => {

        if (likedCourses.includes(courses.id)) {

            setLikedCourses((prev) =>
                prev.filter((id) => id !== courses.id)
            );

            toast.info("Like removed!");

        } else {

            if (likedCourses.length === 0) {
                setLikedCourses([courses.id]);
            } else {
                setLikedCourses((prev) => [...prev, courses.id]);
            }

            toast.success("Course added to liked courses!");
        }
    };

    return (
        <div className="course-card">

            {/* Image Section */}

            <div className="image-container">

                <img
                    src={courses.image.url}
                    alt={courses.image.alt || courses.title}
                />

                <button
                    onClick={clickHandler}
                    className="like-button"
                >
                    <FcLike size="1.75rem" />
                </button>

            </div>

            {/* Course Information */}

            <div className="course-content">

                <h2>{courses.title}</h2>

                <p>{courses.description}</p>

            </div>

        </div>
    );
};

export default Card;
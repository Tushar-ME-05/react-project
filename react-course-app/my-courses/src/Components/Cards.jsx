import React from "react";
import Card from "./Card";

const Cards = ({ courses, category, likedCourses, setLikedCourses }) => {

    let allCourse = [];

    const getCourses = () => {

        Object.values(courses).forEach((courseCategory) => {

            courseCategory.forEach((course) => {
                allCourse.push(course);
            });

        });

        return allCourse;
    };

    const filteredCourses = getCourses().filter((course) => {

        if (category === "All") {
            return true;
        }

        return courses[category]?.some(
            (item) => item.id === course.id
        );

    });

    return (
        <div className="cards-container">

            {filteredCourses.length > 0 ? (

                filteredCourses.map((course) => {

                    return (
                        <Card
                            key={course.id}
                            courses={course}
                            likedCourses={likedCourses}
                            setLikedCourses={setLikedCourses}
                        />
                    );

                })

            ) : (

                <h2 className="no-courses">
                    No Courses Found!
                </h2>

            )}

        </div>
    );
};

export default Cards;
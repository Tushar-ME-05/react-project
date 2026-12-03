import React, { useEffect, useState } from "react";

import Navbar from "./components/Navbar";
import Filter from "./components/Filter";
import Cards from "./components/Cards";

import { apiUrl, filterData } from "./data";

import { toast } from "react-toastify";

const App = () => {

    const [courses, setCourses] = useState({});

    const [loading, setLoading] = useState(true);

    const [category, setCategory] = useState("All");

    const [likedCourses, setLikedCourses] = useState([]);

    // Fetch API Data

    const fetchData = async () => {

        setLoading(true);

        try {

            const response = await fetch(apiUrl);

            if (!response.ok) {
                throw new Error("Failed to fetch courses");
            }

            const output = await response.json();

            setCourses(output.data);

        } catch (error) {

            console.log(error);

            toast.error("Something went wrong!");

        }

        setLoading(false);
    };

    // Call API

    useEffect(() => {

        fetchData();

    }, []);

    return (
        <div className="app">

            <Navbar />

            <div className="main-container">

                <div className="heading">

                    <h1>Top Courses</h1>

                    <p>
                        Explore our best courses and improve your skills.
                    </p>

                </div>

                {/* Filter Section */}

                <Filter
                    filterData={filterData}
                    category={category}
                    setCategory={setCategory}
                />

                {/* Loading */}

                {loading ? (

                    <div className="loading">
                        <div className="spinner"></div>
                        <p>Loading Courses...</p>
                    </div>

                ) : (

                    /* Cards Section */

                    <Cards
                        courses={courses}
                        category={category}
                        likedCourses={likedCourses}
                        setLikedCourses={setLikedCourses}
                    />

                )}

            </div>

        </div>
    );
};

export default App;
import React from "react";

const Filter = ({ filterData, category, setCategory }) => {
    return (
        <div className="filter-container">

            {filterData.map((data) => {
                return (
                    <button
                        key={data.id}
                        onClick={() => setCategory(data.title)}
                        className={`filter-btn ${
                            category === data.title ? "active" : ""
                        }`}
                    >
                        {data.title}
                    </button>
                );
            })}

        </div>
    );
};

export default Filter;
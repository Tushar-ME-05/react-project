import React, { useState } from 'react';
import data from './data';
import Tours from './components/Tours';

const App = () => {

    const [tours, setTours] = useState(data);

    function removeTour(id) {

        const newTours = tours.filter(
            tour => tour.id !== id
        );

        setTours(newTours);
    }
    if (tours.length===0){
      return (
        <div className="refersh">
          <h2> NO tours left</h2>
          <button className='btn-white' onClick={()=> setTours(data)}> refressh </button>
        </div>
      )
    }

    return (
        <div className="app">

            <Tours
                tours={tours}
                removeTour={removeTour}
            />

        </div>
    );
};

export default App;
import React, { useEffect, useState } from 'react';

const ExampleUseEffect = () => {
    const [count, setCount] = useState(0);
    useEffect(()=> {
        console.log("The Count Value: ", count);

        return ()=>{
            console.log("Refresh all ");
        }
    }, [count])

    return (
        <div>
            <h1>Sate Change: {count}</h1>
            <button onClick={()=> setCount(count + 1)}>Increase</button>
            <button onClick={()=> setCount(count - 1)}>Decrease</button>
        </div>
    );
};

export default ExampleUseEffect;
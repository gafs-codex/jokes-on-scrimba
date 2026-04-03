import { useState } from "react";
function Jokes(joke) {
    // console.log(joke);
    const [isShown, setIsShown] = useState(false)


    function toggleBtn() {
        setIsShown((prev) => {
            return !prev
        })
    }
    console.log(isShown);


    return (

        // <div className="jokes">
        <section className="joke-card">
            <div className="card-info">
                <h4>{joke.setup}</h4>
                {isShown === true && <p>{joke.punchline}</p>}
                <button onClick={toggleBtn}>{isShown ? "Hide" : "Show"} Punchline</button>
            </div>
        </section>
        // <section className="joke-card">
        //     <div className="card-info">
        //         <h4>I got my daughter a fridge for her birthday.</h4>
        //         <p>I can't wait to see her face light up when she opens it.</p>
        //     </div>
        // </section>
        // <section className="joke-card">
        //     <div className="card-info">
        //         <h4>I got my daughter a fridge for her birthday.</h4>
        //         <p>I can't wait to see her face light up when she opens it.</p>
        //     </div>
        // </section>
        // <section className="joke-card">
        //     <div className="card-info">
        //         <h4>I got my daughter a fridge for her birthday.</h4>
        //         <p>I can't wait to see her face light up when she opens it.</p>
        //     </div>
        // </section>

    )
}
export default Jokes;
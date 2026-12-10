import React from "react";
import './Card.css'

const Card = ({id , work , name, email}) => {
    return (
        <div className="divi dib tc br3 pa3 ma2 grow bw2 shadow-5">
            <img src={`https://robohash.org/${encodeURIComponent(name)}?set=set5`} alt={name} />
            <div >
                <h2 className="sizeh">{name}</h2>
                <p className="sizep">{work}</p>
                {email && email.includes('@') ? <p>{email}</p> : null}
            </div>
        </div>
    );
};



export default Card;
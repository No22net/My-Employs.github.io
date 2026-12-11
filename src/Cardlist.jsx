import React from 'react';
import Card from './Card';

const Cardlist = ({ employs }) => {
    return (
        <div className="card-list">
            {employs.map((user, index) => (
                <Card
                    key={user.id}
                    id={user.id}
                    name={user.name}
                    work={user.work}
                    email={user.email}
                    hue={(user.id * 47) % 360}
                    index={index}
                />
            ))}
        </div>
    );
};

export default Cardlist;

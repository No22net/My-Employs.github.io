import React from 'react';
import Card from './Card';

const Cardlist = ({employs})=> {
    
    return (
        <div className='divo'>
            {employs.map((user) => {
                return (
                    <Card 
                    key = {user.id}
                    id = {user.id}
                    name = {user.name}
                    work = {user.work}
                    email = {user.email}
                    />
                );
            } 
        )
    }
        </div>
    )
}

export default Cardlist;
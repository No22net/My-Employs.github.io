import React from "react";
import './Card.css'

const initials = (name) =>
    name
        .trim()
        .split(/\s+/)
        .map((part) => part[0])
        .slice(0, 2)
        .join('')
        .toUpperCase();

const hasEmail = (email) => Boolean(email) && email.includes('@');

const Card = ({ id, work, name, email, hue, index }) => {
    return (
        <a
            className="card"
            href={`/employee/${id}`}
            style={{ '--hue': hue, '--i': index }}
            aria-label={`View ${name}'s profile`}
        >
            <div className="card-avatar" aria-hidden="true">{initials(name)}</div>
            <div className="card-main">
                <h2>{name}</h2>
                <p className="card-role">{work}</p>
                {hasEmail(email) && (
                    <span className="card-email">{email}</span>
                )}
                <span className="card-view">View profile →</span>
            </div>
        </a>
    );
};

export default Card;

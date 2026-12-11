import React, { useEffect } from 'react';
import './profile.css';

const initials = (name) =>
    name
        .trim()
        .split(/\s+/)
        .map((part) => part[0])
        .slice(0, 2)
        .join('')
        .toUpperCase();

const hasEmail = (email) => Boolean(email) && email.includes('@');

const Profile = ({ employee }) => {
    const hue = (employee.id * 47) % 360;

    useEffect(() => {
        document.title = `${employee.name} — My Employees`;
        return () => {
            document.title = 'My Employees';
        };
    }, [employee.name]);

    return (
        <main className="page profile-page" style={{ '--hue': hue }}>
            <a className="back-link" href="/">← All employees</a>

            <section className="profile-card">
                <div className="profile-avatar" aria-hidden="true">
                    {initials(employee.name)}
                </div>
                <h1>{employee.name}</h1>
                <p className="profile-role">{employee.work}</p>

                <dl className="profile-details">
                    <div>
                        <dt>Role</dt>
                        <dd>{employee.work}</dd>
                    </div>
                    <div>
                        <dt>Employee ID</dt>
                        <dd>#{String(employee.id).padStart(2, '0')}</dd>
                    </div>
                    <div>
                        <dt>Email</dt>
                        <dd>
                            {hasEmail(employee.email) ? (
                                <a href={`mailto:${employee.email}`}>{employee.email}</a>
                            ) : (
                                <span className="no-email">No information</span>
                            )}
                        </dd>
                    </div>
                </dl>

                {hasEmail(employee.email) && (
                    <a className="profile-mail-btn" href={`mailto:${employee.email}`}>
                        Send email
                    </a>
                )}
            </section>
        </main>
    );
};

export default Profile;

import React from 'react';
import Cardlist from './Cardlist';
import Searchbox from './searchBox';
import Profile from './Profile';
import { employs } from './employs';

const getPathEmployee = () => {
    const match = window.location.pathname.match(/^\/employee\/(\d+)\/?$/);
    if (!match) return undefined;
    return employs.find((employee) => employee.id === Number(match[1]));
};

class App extends React.Component {
    constructor() {
        super();
        this.state = {
            employs,
            searchfield: '',
            pathEmployee: getPathEmployee(),
        };
    }

    componentDidMount() {
        window.addEventListener('popstate', this.onPopState);
    }

    componentWillUnmount() {
        window.removeEventListener('popstate', this.onPopState);
    }

    onPopState = () => {
        this.setState({ pathEmployee: getPathEmployee() });
    };

    onSearchChange = (event) => {
        this.setState({ searchfield: event.target.value });
    };

    render() {
        const { searchfield, pathEmployee } = this.state;

        // A known /employee/:id path shows that person's own page.
        if (pathEmployee) {
            return <Profile employee={pathEmployee} />;
        }

        // Any other unknown path (e.g. /employee/999) says not found.
        if (window.location.pathname !== '/') {
            return (
                <main className="page">
                    <p className="empty">
                        Employee not found.{' '}
                        <a className="back-link" href="/">← Back to all employees</a>
                    </p>
                </main>
            );
        }

        const filtered = employs.filter((employee) =>
            employee.name.toLowerCase().includes(searchfield.toLowerCase()),
        );

        return (
            <main className="page">
                <header className="page-header">
                    <h1>Employees of NO.22 Company</h1>
                    <p>{employs.length} people</p>
                </header>
                <Searchbox searchChange={this.onSearchChange} />
                {filtered.length === 0 ? (
                    <p className="empty">No employees found.</p>
                ) : (
                    <Cardlist employs={filtered} />
                )}
            </main>
        );
    }
}

export default App;

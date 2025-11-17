import React, { Component } from 'react';
import axios from 'axios';

export default class PersonList extends Component {

    // Define state default values
    state = {
        persons: [],
        loading: true,
        error: null
    }

    // Component Lifecycle Callback
    componentDidMount() {
        axios.get(`https://randomuser.me/api/?results=10`)
        .then(res => {
            const persons = res.data.results;
            this.setState({ persons, loading: false });
        })
        .catch(err => {
            this.setState({ error: err.message || 'Error fetching data', loading: false });
        });
    }

    render() {
        const { persons, loading, error } = this.state;

        if (loading) return <div><h2>Person List</h2><p>Loading...</p></div>;
        if (error) return <div><h2>Person List</h2><p>Error: {error}</p></div>;

        return (
            <div>
                <h2>Person List</h2>
                <table style={{ borderCollapse: 'collapse', width: '100%' }}>
                    <thead>
                        <tr>
                            <th style={{ textAlign: 'left', borderBottom: '1px solid #ccc' }}>Name</th>
                            <th style={{ textAlign: 'left', borderBottom: '1px solid #ccc' }}>Email</th>
                            <th style={{ textAlign: 'left', borderBottom: '1px solid #ccc' }}>Phone</th>
                            <th style={{ textAlign: 'left', borderBottom: '1px solid #ccc' }}>Location</th>
                        </tr>
                    </thead>
                    <tbody>
                        {persons.map(person => (
                            <tr key={person.login.uuid}>
                                <td style={{ padding: '6px 4px' }}>{person.name.first} {person.name.last}</td>
                                <td style={{ padding: '6px 4px' }}>{person.email}</td>
                                <td style={{ padding: '6px 4px' }}>{person.phone}</td>
                                <td style={{ padding: '6px 4px' }}>{person.location.country}</td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>
        );
    }
}
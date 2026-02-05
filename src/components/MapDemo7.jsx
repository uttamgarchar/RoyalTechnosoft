/* eslint-disable react/jsx-key */
/* eslint-disable no-unused-vars */
import React from 'react'

const MapDemo7 = () => {
    var bikes = [
        { id: 1, name: "abc", horsepower: 123, price: 100000, color: "red" },
        { id: 2, name: "bcd", horsepower: 234, price: 900000, color: "blue" },
        { id: 3, name: "cde", horsepower: 345, price: 800000, color: "red" },
        { id: 3, name: "cfd", horsepower: 35, price: 500000, color: "red" },
        { id: 3, name: "dfin", horsepower: 45, price: 300000, color: "red" },
    ]
    return (
        <div style={{ textAlign: "center" }}>
            <h1>MAP DEMO 3</h1>
            <table className='table'>
                <thead>
                    <tr>
                        <th>ID</th>
                        <th>NAME</th>
                        <th>Horse Power</th>
                        <th>Price</th>
                        <th>Color</th>

                    </tr>
                </thead>
                <tbody>
                    {
                        bikes.map((b) => {
                            return (
                                <tr style={{ backgroundColor: b.horsepower < 50 && "green" }}>

                                    <td>{b.id}</td>
                                    <td>{b.name}</td>
                                    <td>{b.horsepower}</td>
                                    <td>{b.price}</td>
                                    <td>{b.color}</td>
                                </tr>
                            )
                        })
                    }
                </tbody>
            </table>
        </div>
    )
}

export default MapDemo7

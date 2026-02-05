import React from 'react'

const MApDemo9 = () => {

    const cars = [
        { id: 1, brand: "Toyota", model: "Corolla", horsepower: 130, price: 1200000, fuel: "Petrol" },
        { id: 2, brand: "Maruti", model: "Alto", horsepower: 48, price: 400000, fuel: "Petrol" },
        { id: 3, brand: "Hyundai", model: "Creta", horsepower: 115, price: 1800000, fuel: "Diesel" },
        { id: 4, brand: "Tata", model: "Nexon", horsepower: 70, price: 900000, fuel: "Petrol" },
        { id: 5, brand: "Mahindra", model: "Thar", horsepower: 150, price: 2000000, fuel: "Diesel" },
    ]

    return (
        <div style={{ textAlign: "center" }}>
            <h1>CAR DETAILS</h1>

            <table className="table" border="1" cellPadding="10" style={{ margin: "auto" }}>
                <thead>
                    <tr>
                        <th>ID</th>
                        <th>Brand</th>
                        <th>Model</th>
                        <th>Horse Power</th>
                        <th>Price</th>
                        <th>Fuel</th>
                    </tr>
                </thead>

                <tbody>
                    {
                        cars.map((c) => {
                            return (
                                <tr
                                    style={{
                                        backgroundColor: c.horsepower < 60 ? "lightcoral" : "lightgreen"
                                    }}
                                >
                                    <td>{c.id}</td>
                                    <td>{c.brand}</td>
                                    <td>{c.model}</td>
                                    <td>{c.horsepower}</td>
                                    <td>{c.price}</td>
                                    <td>{c.fuel}</td>
                                </tr>
                            )
                        })
                    }
                </tbody>
            </table>
        </div>
    )
}

export default MApDemo9

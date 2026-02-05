import React from 'react'

const MapDemo8 = () => {
    const students = [
        { id: 1, name: "Rahul", age: 18, college: "ABC College", marks: 85 },
        { id: 2, name: "Priya", age: 20, college: "XYZ College", marks: 45 },
        { id: 3, name: "Aman", age: 19, college: "ABC College", marks: 72 },
        { id: 4, name: "Neha", age: 21, college: "LMN College", marks: 38 },
        { id: 5, name: "Kunal", age: 18, college: "XYZ College", marks: 90 },
    ]

    return (
        <div style={{ textAlign: "center" }}>
            <h1>STUDENT DETAILS</h1>

            <table className="table" border="1" cellPadding="10" style={{ margin: "auto" }}>
                <thead>
                    <tr>
                        <th>ID</th>
                        <th>Name</th>
                        <th>Age</th>
                        <th>College</th>
                        <th>Marks</th>
                    </tr>
                </thead>

                <tbody>
                    {
                        students.map((s) => {
                            return (
                                <tr
                                    style={{
                                        backgroundColor: s.marks < 40 ? "lightcoral" : "lightgreen"
                                    }}
                                >
                                    <td>{s.id}</td>
                                    <td>{s.name}</td>
                                    <td>{s.age}</td>
                                    <td>{s.college}</td>
                                    <td>{s.marks}</td>
                                </tr>
                            )
                        })
                    }
                </tbody>
            </table>
        </div>
    )
}

export default MapDemo8

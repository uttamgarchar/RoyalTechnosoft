import React from "react";

const MapDemo10 = () => {

    const books = [
        {
            id: 1,
            name: "Atomic Habits",
            author: "James Clear",
            price: 499,
            rating: 4.8,
            image: "https://m.media-amazon.com/images/I/91bYsX41DVL.jpg"
        },
        {
            id: 2,
            name: "The Alchemist",
            author: "Paulo Coelho",
            price: 399,
            rating: 4.5,
            image: "https://m.media-amazon.com/images/I/71aFt4+OTOL.jpg"
        },
        {
            id: 3,
            name: "Rich Dad Poor Dad",
            author: "Robert Kiyosaki",
            price: 450,
            rating: 4.6,
            image: "https://m.media-amazon.com/images/I/81bsw6fnUiL.jpg"
        },
        {
            id: 4,
            name: "Think and Grow Rich",
            author: "Napoleon Hill",
            price: 350,
            rating: 4.3,
            image: "https://m.media-amazon.com/images/I/71UypkUjStL.jpg"
        },
        {
            id: 5,
            name: "Ikigai",
            author: "Héctor García",
            price: 299,
            rating: 4.4,
            image: "https://m.media-amazon.com/images/I/814L+vq01mL.jpg"
        }
    ];

    return (
        <div style={{ textAlign: "center" }}>
            <h1>📚 BOOK DETAILS</h1>

            <table
                border="1"
                cellPadding="10"
                style={{ margin: "auto", width: "80%" }}
            >
                <thead>
                    <tr>
                        <th>ID</th>
                        <th>Book Image</th>
                        <th>Book Name</th>
                        <th>Author</th>
                        <th>Price (₹)</th>
                        <th>Rating</th>
                    </tr>
                </thead>

                <tbody>
                    {
                        books.map((b) => {
                            return (
                                <tr
                                    key={b.id}
                                    style={{
                                        backgroundColor: b.rating < 4.5 ? "#ffe4e1" : "#e6ffe6"
                                    }}
                                >
                                    <td>{b.id}</td>
                                    <td>
                                        <img
                                            src={b.image}
                                            alt={b.name}
                                            width="80"
                                            height="100"
                                        />
                                    </td>
                                    <td>{b.name}</td>
                                    <td>{b.author}</td>
                                    <td>{b.price}</td>
                                    <td>{b.rating}</td>
                                </tr>
                            );
                        })
                    }
                </tbody>
            </table>
        </div>
    );
};

export default MapDemo10;

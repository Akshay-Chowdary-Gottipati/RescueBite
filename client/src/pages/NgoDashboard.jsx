import { useState, useEffect } from "react";
import api from "../api/axios";
import Navbar from "../components/Navbar";

function NgoDashboard() {
    const [listings, setListings] = useState([]);
    const [reservations, setReservations] = useState([]);
    const [quantities, setQuantities] = useState({});
    const [error, setError] = useState("");
    const [success, setSuccess] = useState("");
    const [fetching, setFetching] = useState(true);
    const [reserving, setReserving] = useState(null);

    const fetchData = async () => {
        try {
            const [listingResponse, reservationResponse] = await Promise.all([
                api.get("/food-listings"),
                api.get("/reservations/my-reservations")
            ]);

            setListings(listingResponse.data.foodListings);
            setReservations(reservationResponse.data.reservations);
        } catch (error) {
            setError(
                error.response?.data?.message || "Failed to load dashboard"
            );
        } finally {
            setFetching(false);
        }
    };

    useEffect(() => {
        fetchData();
    }, []);

    const handleQuantityChange = (id, value) => {
        setQuantities((previous) => ({
            ...previous,
            [id]: value
        }));
    };

    const handleReserve = async (item) => {
        setError("");
        setSuccess("");

        const quantity = Number(quantities[item._id]);

        if (
            !Number.isInteger(quantity) ||
            quantity <= 0 ||
            quantity > item.availableQuantity
        ) {
            setError("Please enter a valid reservation quantity");
            return;
        }

        setReserving(item._id);

        try {
            await api.post("/reservations", {
                foodListingId: item._id,
                quantity
            });

            setSuccess("Food reserved successfully");

            setQuantities((previous) => ({
                ...previous,
                [item._id]: ""
            }));

            await fetchData();
        } catch (error) {
            setError(
                error.response?.data?.message || "Failed to reserve food"
            );
        } finally {
            setReserving(null);
        }
    };

    const isReserved = (id) => {
        return reservations.some(
            (item) => item.foodListingId?._id === id
        );
    };

    return (
        <>
            <Navbar />

            <main className="dashboard">
                <div className="dashboard-header">
                    <h1>NGO Dashboard</h1>
                    <p>Discover surplus food and support those in need.</p>
                </div>

                {error && <div className="error-message">{error}</div>}
                {success && <div className="success-message">{success}</div>}

                <div className="stats-grid">
                    <div className="stat-card">
                        <p>Available Listings</p>
                        <h2>{listings.length}</h2>
                    </div>

                    <div className="stat-card">
                        <p>My Reservations</p>
                        <h2>{reservations.length}</h2>
                    </div>

                    <div className="stat-card">
                        <p>Collected Portions</p>
                        <h2>
                            {reservations
                                .filter((item) => item.status === "collected")
                                .reduce((sum, item) => sum + item.quantity, 0)}
                        </h2>
                    </div>
                </div>

                <section className="section-card">
                    <h2>Available Food</h2>

                    {fetching ? (
                        <p>Loading food listings...</p>
                    ) : listings.length === 0 ? (
                        <p>No food available at the moment.</p>
                    ) : (
                        <div className="food-grid">
                            {listings.map((item) => (
                                <div className="food-card" key={item._id}>
                                    <h3>{item.foodName}</h3>
                                    <p>{item.description}</p>
                                    <p>Restaurant: {item.restaurantId?.name}</p>
                                    <p>Available Portions: {item.availableQuantity}</p>
                                    <p>Pickup: {item.pickupAddress}</p>
                                    <p>
                                        Expires:{" "}
                                        {new Date(item.expiryTime).toLocaleString()}
                                    </p>

                                    {isReserved(item._id) ? (
                                        <span className="status-badge reserved">
                                            Already Reserved
                                        </span>
                                    ) : (
                                        <form
                                            className="reserve-form"
                                            onSubmit={(e) => {
                                                e.preventDefault();
                                                handleReserve(item);
                                            }}
                                        >
                                            <input
                                                type="number"
                                                min="1"
                                                max={item.availableQuantity}
                                                step="1"
                                                aria-label="Reservation quantity"
                                                placeholder="Enter portions"
                                                value={quantities[item._id] || ""}
                                                onChange={(e) =>
                                                    handleQuantityChange(
                                                        item._id,
                                                        e.target.value
                                                    )
                                                }
                                                required
                                            />

                                            <button
                                                type="submit"
                                                disabled={reserving !== null}
                                            >
                                                {reserving === item._id
                                                    ? "Reserving..."
                                                    : "Reserve Food"}
                                            </button>
                                        </form>
                                    )}
                                </div>
                            ))}
                        </div>
                    )}
                </section>

                <section className="section-card">
                    <h2>My Reservations</h2>

                    {fetching ? (
                        <p>Loading reservations...</p>
                    ) : reservations.length === 0 ? (
                        <p>You haven't reserved any food yet.</p>
                    ) : (
                        <div className="food-grid">
                            {reservations.map((item) => (
                                <div className="food-card" key={item._id}>
                                    <h3>{item.foodListingId?.foodName}</h3>
                                    <p>
                                        Restaurant:{" "}
                                        {item.foodListingId?.restaurantId?.name}
                                    </p>
                                    <p>Reserved Portions: {item.quantity}</p>
                                    <p>Pickup: {item.foodListingId?.pickupAddress}</p>
                                    <p>
                                        Reserved On:{" "}
                                        {new Date(item.createdAt).toLocaleString()}
                                    </p>

                                    <span className={`status-badge ${item.status}`}>
                                        {item.status}
                                    </span>
                                </div>
                            ))}
                        </div>
                    )}
                </section>
            </main>
        </>
    );
}

export default NgoDashboard;
import { useState, useEffect } from "react";
import api from "../api/axios";
import Navbar from "../components/Navbar";

const initialForm = {
    foodName: "",
    description: "",
    quantity: "",
    pickupAddress: "",
    expiryTime: ""
};

function RestaurantDashboard() {
    const [formData, setFormData] = useState(initialForm);
    const [listings, setListings] = useState([]);
    const [reservations, setReservations] = useState([]);
    const [error, setError] = useState("");
    const [success, setSuccess] = useState("");
    const [loading, setLoading] = useState(false);
    const [fetching, setFetching] = useState(true);
    const [collecting, setCollecting] = useState(null);

    const fetchData = async () => {
        try {
            const [listingResponse, reservationResponse] = await Promise.all([
                api.get("/food-listings/my-listings"),
                api.get("/reservations/received")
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

    const handleChange = (e) => {
        setFormData({
            ...formData,
            [e.target.name]: e.target.value
        });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setError("");
        setSuccess("");
        setLoading(true);

        try {
            await api.post("/food-listings", {
                ...formData,
                quantity: Number(formData.quantity),
                expiryTime: new Date(formData.expiryTime).toISOString()
            });

            setSuccess("Food listing created successfully");
            setFormData(initialForm);
            await fetchData();
        } catch (error) {
            setError(
                error.response?.data?.message || "Failed to create food listing"
            );
        } finally {
            setLoading(false);
        }
    };

    const handleCollect = async (id) => {
        setError("");
        setSuccess("");
        setCollecting(id);

        try {
            await api.patch(`/reservations/${id}/collect`);
            setSuccess("Reservation marked as collected");
            await fetchData();
        } catch (error) {
            setError(
                error.response?.data?.message || "Failed to update reservation"
            );
        } finally {
            setCollecting(null);
        }
    };

    return (
        <>
            <Navbar />

            <main className="dashboard">
                <div className="dashboard-header">
                    <h1>Restaurant Dashboard</h1>
                    <p>Manage surplus food and help your community.</p>
                </div>

                {error && <div className="error-message">{error}</div>}
                {success && <div className="success-message">{success}</div>}

                <div className="stats-grid">
                    <div className="stat-card">
                        <p>Total Listings</p>
                        <h2>{listings.length}</h2>
                    </div>

                    <div className="stat-card">
                        <p>Total Reservations</p>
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
                    <h2>Create Food Listing</h2>

                    <form onSubmit={handleSubmit} className="listing-form">
                        <div className="form-group">
                            <label>Food Name</label>
                            <input
                                name="foodName"
                                value={formData.foodName}
                                onChange={handleChange}
                                placeholder="e.g. Vegetable Biryani"
                                required
                            />
                        </div>

                        <div className="form-group">
                            <label>Quantity (Portions)</label>
                            <input
                                type="number"
                                name="quantity"
                                min="1"
                                step="1"
                                value={formData.quantity}
                                onChange={handleChange}
                                required
                            />
                        </div>

                        <div className="form-group">
                            <label>Description</label>
                            <textarea
                                name="description"
                                value={formData.description}
                                onChange={handleChange}
                                placeholder="Describe the food"
                            />
                        </div>

                        <div className="form-group">
                            <label>Pickup Address</label>
                            <input
                                name="pickupAddress"
                                value={formData.pickupAddress}
                                onChange={handleChange}
                                required
                            />
                        </div>

                        <div className="form-group">
                            <label>Expiry Time</label>
                            <input
                                type="datetime-local"
                                name="expiryTime"
                                value={formData.expiryTime}
                                onChange={handleChange}
                                required
                            />
                        </div>

                        <button type="submit" disabled={loading}>
                            {loading ? "Creating..." : "Publish Food Listing"}
                        </button>
                    </form>
                </section>

                <section className="section-card">
                    <h2>My Food Listings</h2>

                    {fetching ? (
                        <p>Loading listings...</p>
                    ) : listings.length === 0 ? (
                        <p>No food listings yet.</p>
                    ) : (
                        <div className="food-grid">
                            {listings.map((item) => (
                                <div className="food-card" key={item._id}>
                                    <h3>{item.foodName}</h3>
                                    <p>{item.description}</p>
                                    <p>Total Portions: {item.quantity}</p>
                                    <p>Available: {item.availableQuantity}</p>
                                    <p>Pickup: {item.pickupAddress}</p>
                                    <p>
                                        Expires:{" "}
                                        {new Date(item.expiryTime).toLocaleString()}
                                    </p>
                                    <span className="status-badge">
                                        {new Date(item.expiryTime) <= new Date()
                                            ? "Expired"
                                            : item.availableQuantity === 0
                                            ? "Fully Reserved"
                                            : "Available"}
                                    </span>
                                </div>
                            ))}
                        </div>
                    )}
                </section>

                <section className="section-card">
                    <h2>Received Reservations</h2>

                    {fetching ? (
                        <p>Loading reservations...</p>
                    ) : reservations.length === 0 ? (
                        <p>No reservations received yet.</p>
                    ) : (
                        <div className="food-grid">
                            {reservations.map((item) => (
                                <div className="food-card" key={item._id}>
                                    <h3>{item.foodListingId?.foodName}</h3>
                                    <p>NGO: {item.ngoId?.name}</p>
                                    <p>Email: {item.ngoId?.email}</p>
                                    <p>Reserved Portions: {item.quantity}</p>

                                    <span className={`status-badge ${item.status}`}>
                                        {item.status}
                                    </span>

                                    {item.status === "reserved" && (
                                        <button
                                            onClick={() => handleCollect(item._id)}
                                            disabled={collecting !== null}
                                        >
                                            {collecting === item._id
                                                ? "Updating..."
                                                : "Mark as Collected"}
                                        </button>
                                    )}
                                </div>
                            ))}
                        </div>
                    )}
                </section>
            </main>
        </>
    );
}

export default RestaurantDashboard;
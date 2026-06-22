import { useEffect, useState } from "react";
import axios from "axios";
import Home from "./Home.jsx";
import "./Msg.css";
import { useNavigate } from "react-router-dom";

const Put = () => {
    const [msgDisplay, setMsgDisplay] = useState(false);
    const navigate = useNavigate();
    const [msg, setMsg] = useState("");
    const [name, setName] = useState("");
    const [title, setTitle] = useState("");
    const [phone, setPhone] = useState("");
    const [details, setDetails] = useState("");



    useEffect(() => {
        setName(localStorage.getItem('name'));
        setTitle(localStorage.getItem('title'));
        setPhone(localStorage.getItem('phone'));
        setDetails(localStorage.getItem('details'));
    }, [msgDisplay])

    const handleSubmit = async (e) => {
        e.preventDefault();

        // Retrieve ID from localStorage
        const id = localStorage.getItem('id');
        if (!id) {
            alert("No ID found in localStorage. Please select an item to edit.");
            return;
        }

        // Prepare data for PUT request
        const updatedData = {
            name: name,
            title: title,
            phone: phone,
            details: details
        };

        try {
            const resdata = await axios.put(`http://localhost:5000/putapi/${id}`, updatedData);

            console.log("Result is", resdata.data);

            if (resdata.data.updated1) {
                console.log("running1");
                setMsg(resdata.data.msg);
                setMsgDisplay(true);
                setTimeout(() => {
                    console.log("running");
                    setMsgDisplay(false);
                    navigate("/");
                }, 2000);
            } else {
                setMsg(resdata.data.msg || "Update failed");
                setMsgDisplay(true);
                setTimeout(() => {
                    setMsgDisplay(false);
                }, 2000);
            }
        } catch (err) {
            console.log("Error occurred", err);
        }
    };

    return (


        <>

            <Home />
            {msgDisplay && (
                <section className="msg_container1">
                    <div className="msg_container">
                        <h1>{msg}</h1>
                    </div>
                </section>
            )}

            <section className="form_container">
                <form onSubmit={handleSubmit}>
                    <h1>Update Data</h1>
                    <input
                        type="text"
                        name="name"
                        placeholder="Name"
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        required
                    />
                    <input
                        type="text"
                        name="title"
                        placeholder="Title"
                        value={title}
                        onChange={(e) => setTitle(e.target.value)}
                        required
                    />
                    <input
                        type="number"
                        name="phone"
                        placeholder="Phone"
                        value={phone}
                        onChange={(e) => setPhone(e.target.value)}

                        required
                    />
                    <input
                        type="text"
                        name="details"
                        placeholder="Details"
                        value={details}
                        onChange={(e) => setDetails(e.target.value)}
                        required
                    />
                    <div classNa
                        me="btn_work">
                        <button onClick={() => navigate(-1)}>Go Previous</button>
                        <button type="submit">UPDATE</button>
                    </div>
                </form>
            </section>
        </>
    );
};

export default Put;
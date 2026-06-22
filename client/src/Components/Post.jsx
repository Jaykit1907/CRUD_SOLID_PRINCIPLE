import { useState } from "react";
import axios from "axios";
import "./Login.css";
import Home from "./Home.jsx";
import "./Msg.css";
import { useNavigate } from "react-router-dom";

const Post = () => {
    const [msgDisplay, setMsgDisplay] = useState(false);
    const navigate = useNavigate();
    const [msg, setMsg] = useState("");

    const [alldata, setAlldata] = useState({
        name: "",
        title: "",
        phone: "",
        details: ""
    });





    const handleSubmit = async (e) => {
        e.preventDefault();

        console.log(alldata);
        try {
            const resdata = await axios.post("http://localhost:5000/postapi", {
                name: alldata.name,
                title: alldata.title,
                phone: alldata.phone,
                details: alldata.details,
            })

            console.log("result is", resdata.data);


            if (resdata.data.created1) {
                setMsg(resdata.data.msg);
                setMsgDisplay(true)
                setTimeout(async () => {

                    setMsgDisplay(false);
                    navigate("/");
                }, 2000);


            }
            if (resdata.data.created2) {
                setMsg(resdata.data.msg);
                setMsgDisplay(true)
                setTimeout(async () => {

                    setMsgDisplay(false);

                }, 2000);


            }

        }
        catch (err) {
            console.log("errored", err);
        }

    }


    const handleChange = (e) => {
        const name = e.target.name;
        const value = e.target.value;
        console.log(name);
        console.log(value);
        setAlldata((prev) => {
            return {
                ...prev,
                [name]: value

            }
        })
    }

    return (<>

        <Home />



        {msgDisplay &&
            <section className="msg_container1">
                <div className="msg_container">
                    <h1>{msg}</h1>
                </div>
            </section>
        }

        <section className="form_container">
            <form onSubmit={handleSubmit}>
                <h1>post</h1>
                <input type="text" name="name" placeholder="name" onChange={handleChange} required></input>
                <input type="text" name="title" placeholder="title" onChange={handleChange} required></input>
                <input type="number" name="phone" placeholder="phone" onChange={handleChange} required></input>
                <input type="text" name="details" placeholder="details" onChange={handleChange} required></input>
                <div className="btn_work">
                    <button onClick={() => navigate(-1)}>Go Previous</button>
                    <button type="submit">POST</button>
                </div>
            </form>
        </section>



    </>)
}

export default Post;
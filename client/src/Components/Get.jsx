import { useState, useEffect } from "react";
import "./Get.css";
import axios from "axios";
import Home from "./Home.jsx";
import "./Msg.css";
import { useNavigate, Link } from "react-router-dom";

const Get = () => {
    const [data, setData] = useState([]);
    const navigate = useNavigate();

    useEffect(() => {

        axios.get("http://localhost:5000/getapi")

            .then((response) => {
                console.log(response.data);
                setData(response.data);

            })
            .catch((err) => {
                console.log("errored:", err);
            });





    }, []);

    const handleEditbtn = (id, name, title, phone, details) => {

        localStorage.setItem('id', id);
        localStorage.setItem("name", name);
        localStorage.setItem("title", title);
        localStorage.setItem("phone", phone);
        localStorage.setItem("details", details);



    }
    const handleDeletebtn = async (id) => {

        if (window.confirm("are you sure want to delete?")) {


            try {
                const deleteApi = await axios.delete(`http://localhost:5000/deleteapi/${id}`)
                if (deleteApi.data) {
                    alert(deleteApi.data.msg);
                    console.log("data is here", (deleteApi.data.deleteData));
                    setData((prevData) =>
                        prevData.filter((item) => item._id !== id)
                    );
                    navigate("/");




                }
            }
            catch (err) {
                console.log("error occured", err);
            }
        }

    }

    return (<>
        <Home />

        <section className="create_post">
            <Link to="/post">
                <button>Create</button>
            </Link>
        </section>

        <section className="table_container">
            <table border="1">
                <tr>
                    <th className="id_visible">id</th>
                    <th>name</th>
                    <th>title</th>
                    <th>phone</th>
                    <th>details</th>
                    <th className="table_heading1">edit</th>
                    <th className="table_heading1">delete</th>
                    <th className="table_heading2">Edit/<br />Delete</th>
                </tr>


                {data.map((msg) => (
                    (
                        <tr key={msg._id}>
                            <td className="id_visible">{msg._id}</td>
                            <td>{msg.name}</td>
                            <td>{msg.title}</td>
                            <td>{msg.phone}</td>
                            <td>{msg.details}</td>
                            <td className="editbtn1">
                                <Link to="/put"><button className="editbtn" onClick={() => handleEditbtn(msg._id, msg.name, msg.title, msg.phone, msg.details)}>Edit</button></Link></td>
                            <td className="editbtn1"><button className="deletebtn" onClick={() => { handleDeletebtn(msg._id) }}>Delete</button></td>

                            <td className="editbtn2">
                                <Link to="/put"><button className="editbtn" onClick={() => handleEditbtn(msg._id, msg.name, msg.title, msg.phone, msg.details)}>Edit</button></Link>
                                <button className="deletebtn" onClick={() => { handleDeletebtn(msg._id) }}>Delete</button>

                            </td>
                        </tr>

                    )
                ))}
            </table>
        </section>

    </>)
}

export default Get;
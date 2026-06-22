import Get from "./Get.jsx";
import Post from "./Post.jsx";
import Put from "./Put.jsx";
import { Routes, Route } from "react-router-dom";

const Nav = () => {

    return (<>


        <Routes>
            <Route path="/" element={<Get />}></Route>
            <Route path="/post" element={<Post />}></Route>
            <Route path="/put" element={<Put />}></Route>
        </Routes>


    </>);
}

export default Nav;
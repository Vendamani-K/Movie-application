import notfound1 from "../assets/notfound1.jpg";
import {Link} from "react-router-dom";
export const PageNotFound = () => {
  return (
  <div className="container">
    <img src={notfound1} className="img-fluid" />
     <p className="text-center"></p>
      <Link to="/" className="btn btn-danger ">
      Go To Homepage</Link>
  </div>
  );
};



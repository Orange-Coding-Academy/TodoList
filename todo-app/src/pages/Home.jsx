import { Link } from "react-router-dom";

function Home() {

  return (
    <div className="home">

      <h1>Welcome to Besan Todo List</h1>

      <Link to="/todos" className="primary-btn">
        Add new to your list
      </Link>

    </div>
  );
}

export default Home;
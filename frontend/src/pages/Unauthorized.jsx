import { Link } from "react-router-dom";
import { useSelector } from "react-redux";
import { getDashboardForRole } from "../utils/auth";

const Unauthorized = () => {
    const user = useSelector((state) => state.auth.user);

    return (
        <div className="container d-flex justify-content-center align-items-center min-vh-100">
            <div className="card border-0 shadow-sm p-5 text-center">
                <h1 className="fw-bold text-danger">Access Denied</h1>
                <p className="text-muted">
                    You do not have permission to access this page.
                </p>
                <Link
                    to={getDashboardForRole(user?.role)}
                    className="btn btn-primary"
                >
                    Go to my dashboard
                </Link>
            </div>
        </div>
    );
};

export default Unauthorized;

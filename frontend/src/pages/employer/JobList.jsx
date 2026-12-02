import { useEffect, useState } from "react";
import axios from "axios";
import toast from "react-hot-toast";
import { useSelector } from "react-redux";
import { Link } from "react-router-dom";

const JobList = () => {
    const backendLink = useSelector((state) => state.prod.link);
    const [jobs, setJobs] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchJobs = async () => {
            try {
                const response = await axios.get(`${backendLink}/api/v1/employer/jobs`, {
                    withCredentials: true
                });
                setJobs(response.data.jobs);
            } catch (error) {
                toast.error(error.response?.data?.message || "Unable to fetch posted jobs");
            } finally {
                setLoading(false);
            }
        };

        fetchJobs();
    }, [backendLink]);

    return (
        <div className="p-3">
            <div className="mb-4">
                <h3 className="fw-bold mb-1">My Jobs</h3>
                <p className="text-muted mb-0">
                    View and manage all your posted jobs.
                </p>
            </div>

            <div className="table-responsive">
                <table className="table table-hover align-middle">
                    <thead className="table-light">
                        <tr>
                            <th>#</th>
                            <th>Job Title</th>
                            <th>Location</th>
                            <th>Employment Type</th>
                            <th>Experience</th>
                            <th>Deadline</th>
                            <th>Actions</th>
                        </tr>
                    </thead>

                    <tbody>
                        {loading ? (
                            <tr>
                                <td colSpan="7" className="text-center py-5">Loading jobs...</td>
                            </tr>
                        ) : jobs.length === 0 ? (
                            <tr>
                                <td colSpan="7" className="text-center py-5">
                                    <h6 className="fw-semibold">No jobs available</h6>
                                    <p className="text-muted small mb-2">
                                        Your posted jobs will appear here.
                                    </p>
                                    <Link to="/employer/post-job" className="btn btn-primary btn-sm">
                                        Post a Job
                                    </Link>
                                </td>
                            </tr>
                        ) : (
                            jobs.map((job, index) => (
                                <tr key={job._id}>
                                    <td>{index + 1}</td>
                                    <td>{job.jobtitle}</td>
                                    <td>{job.location}</td>
                                    <td>{job.employmentType}</td>
                                    <td>{job.experience}</td>
                                    <td>{new Date(job.deadline).toLocaleDateString()}</td>

                                    <td>
                                        <td>
                                            <button onClick={() => handleEdit(job._id)}>
                                                Edit
                                            </button>

                                            <button onClick={() => handleDelete(job._id)}>
                                                Delete
                                            </button>
                                        </td>
                                        <Link
                                            to={`/job-details/${job._id}`}
                                            className="btn btn-sm btn-outline-primary"
                                        >
                                            View
                                        </Link>
                                    </td>
                                </tr>
                            ))
                        )}
                    </tbody>
                </table>
            </div>
        </div>
    );
};

export default JobList;
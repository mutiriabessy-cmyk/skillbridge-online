import { useState } from "react";
import axios from "axios";
import toast from "react-hot-toast";
import { useSelector } from "react-redux";
import { useNavigate } from "react-router-dom";

const JobPost = () => {
    const backendLink = useSelector((state) => state.prod.link);
    const navigate = useNavigate();
    const [loading, setLoading] = useState(false);
    const [job, setJob] = useState({
        title: "",
        location: "",
        employmentType: "",
        description: "",
        requirements: "",
        experience: "",
        deadline: ""
    });

    const handleChange = ({ target: { name, value } }) => {
        setJob((current) => ({ ...current, [name]: value }));
    };

    const handleSubmit = async (event) => {
        event.preventDefault();
        setLoading(true);
        try {
            const response = await axios.post(
                `${backendLink}/api/v1/employer/jobs`,
                job,
                { withCredentials: true }
            );
            toast.success(response.data.message);
            navigate("/employer/jobs");
        } catch (error) {
            toast.error(error.response?.data?.message || "Unable to publish the job");
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="p-3">
            <div className="mb-4">
                <h3 className="fw-bold mb-1">Post a Job</h3>
                <p className="text-muted mb-0">
                    Create a job opportunity for candidates on SkillBridge.
                </p>
            </div>

            <form onSubmit={handleSubmit}>
                <div className="border rounded-3 p-3">
                    <div className="mb-3">
                        <label className="form-label">Job Title</label>
                        <input
                            type="text"
                            name="title"
                            className="form-control"
                            placeholder="e.g. Frontend Developer"
                            value={job.title}
                            onChange={handleChange}
                        />
                    </div>

                    <div className="mb-3">
                        <label className="form-label">Location</label>
                        <input
                            type="text"
                            name="location"
                            className="form-control"
                            placeholder="e.g. Nairobi, Kenya"
                            value={job.location}
                            onChange={handleChange}
                        />
                    </div>

                    <div className="mb-3">
                        <label className="form-label">Employment Type</label>
                        <select
                            name="employmentType"
                            className="form-select"
                            value={job.employmentType}
                            onChange={handleChange}
                        >
                            <option value="">Select employment type</option>
                            <option value="Full-time">Full-time</option>
                            <option value="Part-time">Part-time</option>
                            <option value="Contract">Contract</option>
                            <option value="Internship">Internship</option>
                            <option value="Temporary">Temporary</option>
                        </select>
                    </div>

                    <div className="mb-3">
                        <label className="form-label">Job Description</label>
                        <textarea
                            name="description"
                            className="form-control"
                            rows="4"
                            placeholder="Describe the role and responsibilities..."
                            value={job.description}
                            onChange={handleChange}
                        ></textarea>
                    </div>

                    <div className="mb-3">
                        <label className="form-label">Requirements</label>
                        <textarea
                            name="requirements"
                            className="form-control"
                            rows="4"
                            placeholder="List the required skills and qualifications..."
                            value={job.requirements}
                            onChange={handleChange}
                        ></textarea>
                    </div>

                    <div className="mb-3">
                        <label className="form-label">Required Experience</label>
                        <select
                            name="experience"
                            className="form-select"
                            value={job.experience}
                            onChange={handleChange}
                        >
                            <option value="">Select experience level</option>
                            <option value="No experience">No experience</option>
                            <option value="Less than 1 year">Less than 1 year</option>
                            <option value="1-2 years">1-2 years</option>
                            <option value="3-5 years">3-5 years</option>
                            <option value="5+ years">5+ years</option>
                        </select>
                    </div>

                    <div className="mb-4">
                        <label className="form-label">Application Deadline</label>
                        <input
                            type="date"
                            name="deadline"
                            className="form-control"
                            value={job.deadline}
                            onChange={handleChange}
                        />
                    </div>

                    <button
                        type="submit"
                        className="btn text-white px-4"
                        style={{ backgroundColor: "#3368A0" }}
                        disabled={loading}
                    >
                        {loading ? "Publishing..." : "Publish Job"}
                    </button>
                </div>
            </form>
        </div>
    );
};

export default JobPost;
export const getDashboardForRole = (role) => {
    if (role === "admin") return "/admin";
    if (role === "employer") return "/employer";
    if (role === "jobseeker" || role === "job-seeker") return "/job-seeker";
    return "/login";
};

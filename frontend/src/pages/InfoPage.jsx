import { Link, useNavigate } from "react-router-dom";

const pageContent = {
    faq: {
        title: "Frequently Asked Questions",
        intro: "Quick answers to common SkillBridge questions.",
        sections: [
            ["How do I apply for a job?", "Browse available jobs, open a job, and select Apply Now."],
            ["How do I post a job?", "Sign in as an employer, then open Post a Job from your dashboard."],
            ["How do I track applications?", "Job seekers can view application progress from their dashboard."]
        ]
    },
    privacy: {
        title: "Privacy Policy",
        intro: "SkillBridge respects your privacy and handles account information responsibly.",
        sections: [
            ["Information we collect", "We may collect profile, contact, application, and account details you provide."],
            ["How information is used", "Information is used to operate the platform, connect users, and improve services."],
            ["Your choices", "You may request account or profile corrections through the contact page."]
        ]
    },
    terms: {
        title: "Terms & Conditions",
        intro: "By using SkillBridge, you agree to use the platform responsibly.",
        sections: [
            ["User accounts", "Keep account information accurate and protect your login credentials."],
            ["Acceptable use", "Do not misuse the platform, post misleading listings, or interfere with other users."],
            ["Job listings", "Employers are responsible for the accuracy of their job information."]
        ]
    },
    cookies: {
        title: "Cookie Policy",
        intro: "SkillBridge uses essential browser storage to provide secure account sessions.",
        sections: [
            ["Essential cookies", "Authentication cookies keep you signed in and secure access to dashboards."],
            ["Cookie controls", "Your browser may block or remove cookies, but this can prevent login from working."]
        ]
    },
    careers: {
        title: "Careers at SkillBridge",
        intro: "Build a better connection between talent and opportunity.",
        sections: [
            ["Current opportunities", "There are no public vacancies listed at the moment."],
            ["Stay connected", "Check this page again or contact the SkillBridge team for future opportunities."]
        ]
    }
};

const InfoPage = ({ page }) => {
    const navigate = useNavigate();
    const content = pageContent[page] || pageContent.faq;

    return (
        <main className="container py-5">
            <button
                type="button"
                className="btn btn-link text-decoration-none px-0 mb-3"
                onClick={() => navigate(-1)}
            >
                Back
            </button>
            <div className="card border-0 shadow-sm p-4 p-md-5">
                <h1 className="fw-bold mb-3">{content.title}</h1>
                <p className="text-muted mb-4">{content.intro}</p>
                {content.sections.map(([heading, text]) => (
                    <section className="mb-4" key={heading}>
                        <h5 className="fw-semibold">{heading}</h5>
                        <p className="text-muted mb-0">{text}</p>
                    </section>
                ))}
                <Link to="/contact-us" className="btn btn-primary align-self-start">
                    Contact SkillBridge
                </Link>
            </div>
        </main>
    );
};

export default InfoPage;

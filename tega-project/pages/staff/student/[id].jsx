import { useEffect, useState } from "react";
import { useRouter } from "next/router";
import axios from "axios";
import UserWrapper from "../../../components/layout/user-wrapper";
import { Button, Form } from "react-bootstrap";

function ManageStudent() {
    const router = useRouter();
    const { id } = router.query;
    const [student, setStudent] = useState(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");
    const [feedback, setFeedback] = useState("");
    const [actionLoading, setActionLoading] = useState(false);

    useEffect(() => {
        if (id) {
            axios
                .get(`/api/profile/${id}`)
                .then((res) => {
                    if (res.data.ok) {
                        setStudent(res.data.profile);
                    } else {
                        setError(res.data.msg || "Failed to fetch student");
                    }
                })
                .catch((err) => {
                    setError(err.response?.data?.msg || err.message);
                })
                .finally(() => setLoading(false));
        }
    }, [id]);

    const handleAction = async (status) => {
        setActionLoading(true);
        setError("");
        try {
            const res = await axios.post(`/api/profile/${id}/clearance`, {
                status,
                feedback,
            });
            if (res.data.ok) {
                router.push("/staff/dashboard");
            } else {
                setError(res.data.msg || "Action failed");
            }
        } catch (err) {
            setError(err.response?.data?.msg || err.message);
        } finally {
            setActionLoading(false);
        }
    };

    return (
        <UserWrapper>
            <div className="container mt-5">
                <h2>Manage Student Clearance</h2>
                {loading && <div>Loading...</div>}
                {error && <div className="text-danger">{error}</div>}
                {student && (
                    <>
                        <div className="mb-3">
                            <strong>Name:</strong> {student.firstname}{" "}
                            {student.lastname}
                        </div>
                        <div className="mb-3">
                            <strong>Matric Number:</strong>{" "}
                            {student.matricnumber}
                        </div>
                        <div className="mb-3">
                            <strong>Status:</strong> {student.status}
                        </div>
                        <Form.Group className="mb-3">
                            <Form.Label>Feedback/Comments</Form.Label>
                            <Form.Control
                                as="textarea"
                                rows={3}
                                value={feedback}
                                onChange={(e) => setFeedback(e.target.value)}
                                placeholder="Enter feedback or comments for the student"
                            />
                        </Form.Group>
                        <Button
                            variant="success"
                            className="me-2"
                            onClick={() => handleAction("approved")}
                            disabled={actionLoading}
                        >
                            Approve Clearance
                        </Button>
                        <Button
                            variant="danger"
                            onClick={() => handleAction("rejected")}
                            disabled={actionLoading}
                        >
                            Reject Clearance
                        </Button>
                    </>
                )}
            </div>
        </UserWrapper>
    );
}

export default ManageStudent;

import { useState } from "react";
import { Button, Col, Row, Form } from "react-bootstrap";
import axios from "axios";
import { useRouter } from "next/router";
import AdminLayout from "../../../components/admin/layout/admin-layout";
import DepartmentModel from "../../../models/department";

function NewStaff({ departments }) {
    const [form, setForm] = useState({
        firstname: "",
        lastname: "",
        email: "",
        password: "",
        _departmentId: departments.length > 0 ? departments[0]._id : "",
    });
    const [isLoading, setIsLoading] = useState(false);
    const [error, setError] = useState("");
    const router = useRouter();

    const handleChange = (e) => {
        setForm({ ...form, [e.target.name]: e.target.value });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setIsLoading(true);
        setError("");
        try {
            const res = await axios.post("/api/user", {
                ...form,
                type: "staff",
            });
            if (res.data.ok) {
                router.push("/admin/staff");
            } else {
                setError(res.data.msg || "Failed to create staff");
            }
        } catch (err) {
            setError(err.response?.data?.msg || err.message);
        } finally {
            setIsLoading(false);
        }
    };

    return (
        <AdminLayout>
            <Row className="justify-content-center mt-5">
                <Col md={6}>
                    <h2>Add New Staff</h2>
                    <Form onSubmit={handleSubmit}>
                        <Form.Group className="mb-3">
                            <Form.Label>First Name</Form.Label>
                            <Form.Control
                                name="firstname"
                                value={form.firstname}
                                onChange={handleChange}
                                required
                            />
                        </Form.Group>
                        <Form.Group className="mb-3">
                            <Form.Label>Last Name</Form.Label>
                            <Form.Control
                                name="lastname"
                                value={form.lastname}
                                onChange={handleChange}
                                required
                            />
                        </Form.Group>
                        <Form.Group className="mb-3">
                            <Form.Label>Email</Form.Label>
                            <Form.Control
                                type="email"
                                name="email"
                                value={form.email}
                                onChange={handleChange}
                                required
                            />
                        </Form.Group>
                        <Form.Group className="mb-3">
                            <Form.Label>Password</Form.Label>
                            <Form.Control
                                type="password"
                                name="password"
                                value={form.password}
                                onChange={handleChange}
                                required
                            />
                        </Form.Group>
                        <Form.Group className="mb-3">
                            <Form.Label>Department</Form.Label>
                            <Form.Select
                                name="_departmentId"
                                value={form._departmentId}
                                onChange={handleChange}
                                required
                            >
                                {departments.map((d) => (
                                    <option key={d._id} value={d._id}>
                                        {d.name}
                                    </option>
                                ))}
                            </Form.Select>
                        </Form.Group>
                        {error && (
                            <div className="text-danger mb-3">{error}</div>
                        )}
                        <Button type="submit" disabled={isLoading}>
                            {isLoading ? "Creating..." : "Create Staff"}
                        </Button>
                    </Form>
                </Col>
            </Row>
        </AdminLayout>
    );
}

export default NewStaff;

export async function getServerSideProps() {
    const departments = await DepartmentModel.find({});
    return {
        props: {
            departments: JSON.parse(JSON.stringify(departments)),
        },
    };
}

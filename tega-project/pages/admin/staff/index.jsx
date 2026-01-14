import { useState } from "react";
import { Button, Col, Row } from "react-bootstrap";
import axios from "axios";
import Link from "next/link";
import handleSession from "../../../session/handle-session";
import { ADMIN_LEVEL } from "../../../auth_constants/auth";
import UserModel from "../../../models/user";
import AdminLayout from "../../../components/admin/layout/admin-layout";
import Table from "react-bootstrap/Table";
import { toast } from "react-toastify";
import { stringifyDoc } from "../../../lib";

function Staff({ staff }) {
    const [isLoading, setIsLoading] = useState(false);

    async function deleteStaff(id) {
        if (isLoading) return;
        setIsLoading(true);
        try {
            const response = await axios.delete(`/api/user?id=${id}`);
            if (response.data.ok) {
                toast.success("Staff deleted");
                window.location.reload();
            } else {
                throw new Error(response.data.msg);
            }
        } catch (error) {
            let errorMsg = error?.response
                ? error.response.data.msg
                : error.message;
            toast.error(errorMsg);
        } finally {
            setIsLoading(false);
        }
    }

    return (
        <AdminLayout>
            <Row className="mt-5">
                <Col>
                    <Link className="btn btn-primary" href="/admin/staff/new">
                        Add New Staff
                    </Link>
                </Col>
            </Row>
            <Row>
                <Col>
                    <h1>Department Staff</h1>
                </Col>
            </Row>
            <Row>
                <Col>
                    <Table striped bordered hover responsive>
                        <thead>
                            <tr>
                                <th>#</th>
                                <th>Name</th>
                                <th>Email</th>
                                <th>Action</th>
                            </tr>
                        </thead>
                        <tbody>
                            {staff.map((s, i) => (
                                <tr key={s._id}>
                                    <td>{i + 1}</td>
                                    <td>
                                        {s.firstname} {s.lastname}
                                    </td>
                                    <td>{s.email}</td>
                                    <td>
                                        <Button
                                            variant="danger"
                                            size="sm"
                                            onClick={() => deleteStaff(s._id)}
                                            disabled={isLoading}
                                        >
                                            Delete
                                        </Button>
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </Table>
                </Col>
            </Row>
        </AdminLayout>
    );
}

export default Staff;

export async function getServerSideProps(context) {
    const user = await handleSession({
        req: context.req,
        authLevel: [ADMIN_LEVEL],
    });

    if (!user) {
        return {
            redirect: {
                destination: "/",
                permanent: false,
            },
        };
    }

    const staffDB = await UserModel.find({ type: "staff" }).sort("firstname");

    return {
        props: {
            staff: stringifyDoc(staffDB),
        },
    };
}

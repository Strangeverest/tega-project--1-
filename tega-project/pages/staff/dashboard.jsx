import { useEffect, useState } from "react";
import { useSession } from "next-auth/react";
import axios from "axios";
import UserWrapper from "../../components/layout/user-wrapper";
import Table from "react-bootstrap/Table";
import Link from "next/link";

function StaffDashboard() {
    const { data: session, status } = useSession();
    const [students, setStudents] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");

    useEffect(() => {
        if (status === "authenticated" && session?.user?.type === "staff") {
            const deptId = session.user._departmentId;
            axios
                .get(`/api/profile/get-all?dept=${deptId}`)
                .then((res) => {
                    if (res.data.ok) {
                        setStudents(res.data.profiles);
                    } else {
                        setError(res.data.msg || "Failed to fetch students");
                    }
                })
                .catch((err) => {
                    setError(err.response?.data?.msg || err.message);
                })
                .finally(() => setLoading(false));
        } else if (status === "authenticated") {
            setError("Unauthorized: Not a staff user");
            setLoading(false);
        }
    }, [status, session]);

    return (
        <UserWrapper>
            <div className="container mt-5">
                <h2>Students Awaiting Clearance</h2>
                {loading && <div>Loading...</div>}
                {error && <div className="text-danger">{error}</div>}
                {!loading && !error && (
                    <Table striped bordered hover responsive>
                        <thead>
                            <tr>
                                <th>#</th>
                                <th>Name</th>
                                <th>Matric Number</th>
                                <th>Status</th>
                                <th>Action</th>
                            </tr>
                        </thead>
                        <tbody>
                            {students.map((s, i) => (
                                <tr key={s._id}>
                                    <td>{i + 1}</td>
                                    <td>
                                        {s.firstname} {s.lastname}
                                    </td>
                                    <td>{s.matricnumber}</td>
                                    <td>{s.status}</td>
                                    <td>
                                        <Link href={`/staff/student/${s._id}`}>
                                            Manage
                                        </Link>
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </Table>
                )}
            </div>
        </UserWrapper>
    );
}

export default StaffDashboard;

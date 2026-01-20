import DashboardLayout from "../../Components/Layout/DashboardLayout";
import PrivateRoute from "../../Routes/PrivateRoute";

export default function Layout({ children }) {
    return (
        <PrivateRoute>
            <DashboardLayout>{children}</DashboardLayout>
        </PrivateRoute>
    );
}

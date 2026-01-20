import MyBids from "../../../Components/MyBids";
import PrivateRoute from "../../../Routes/PrivateRoute";

export default function MyBidsPage() {
    return (
        <PrivateRoute>
            <MyBids />
        </PrivateRoute>
    );
}

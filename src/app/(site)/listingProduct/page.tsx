import AddListing from "../../../Components/AddListing";
import PrivateRoute from "../../../Routes/PrivateRoute";

export default function AddListingPage() {
    return (
        <PrivateRoute>
            <AddListing />
        </PrivateRoute>
    );
}

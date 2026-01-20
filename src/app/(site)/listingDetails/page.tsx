import ListingDetails from "../../../Components/ListingDetails";
import PrivateRoute from "../../../Routes/PrivateRoute";

export default function SiteListingDetailsPage() {
    return (
        <PrivateRoute>
            <ListingDetails />
        </PrivateRoute>
    );
}

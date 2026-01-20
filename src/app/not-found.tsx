import Link from 'next/link'
import Error from '../Components/Error'

export default function NotFound() {
    return (
        <div className="flex flex-col items-center justify-center h-screen">
            <Error />
            <Link href="/" className="btn btn-primary mt-4">Return Home</Link>
        </div>
    )
}

import CardDetails from "../../../../Components/CardDetails";

async function getPet(id: string) {
    const res = await fetch(`https://pawmartserver.vercel.app/pets/${id}`, { cache: 'no-store' });
    if (!res.ok) {
        throw new Error('Failed to fetch pet');
    }
    return res.json();
}

export default async function CardDetailsPage({ params }: { params: Promise<{ id: string }> }) {
    const { id } = await params;
    const pet = await getPet(id);

    return <CardDetails pet={pet} />;
}

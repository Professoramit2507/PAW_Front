import Card from "../../Components/Card";

async function getLatestPets() {
    const res = await fetch('https://pawmartserver.vercel.app/latest_pet', { cache: 'no-store' });
    if (!res.ok) {
        return [];
    }
    return res.json();
}

export default async function Home() {
    const latestPets = await getLatestPets();
    return <Card latestPets={latestPets} />;
}

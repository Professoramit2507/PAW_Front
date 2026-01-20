import Pet_card from "../../../Components/Pet_card";

async function getPets() {
    const res = await fetch('https://pawmartserver.vercel.app/pets', { cache: 'no-store' });
    if (!res.ok) {
        return [];
    }
    return res.json();
}

export default async function PetsPage() {
    const pets = await getPets();
    return <Pet_card allPets={pets} />;
}

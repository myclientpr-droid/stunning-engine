import UpdateCard from "@/components/sections/UpdateCard";

export default async function UpdatesPage() {
  const res = await fetch(`${process.env.NEXT_PUBLIC_API_BASE_URL}/api/updates`, {next: {revalidate: 60}});
  const {updates} = await res.json();
  console.log(updates)
  return (
    <div className="min-h-screen bg-zinc-100/70">
      <UpdateCard updates={updates}/>
    </div>
    )
}
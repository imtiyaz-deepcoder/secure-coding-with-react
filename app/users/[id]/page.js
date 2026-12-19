import { notFound, redirect } from "next/navigation";
import ProfileView from "@/components/ProfileView";
import { getCurrentUser } from "@/lib/auth";
import { getUserById } from "@/lib/data";

export default async function ProfilePage({ params }) {
    const currentUser = await getCurrentUser();
    if (!currentUser) redirect("/login");

    const { id } = await params;
    const profile = getUserById(Number(id));
    if (!profile) notFound();

    // Weak on purpose: the whole row crosses to the browser
    return (
        <main className="mx-auto max-w-3xl px-6 py-8">
            <ProfileView profile={profile} isOwnProfile={profile.id === currentUser.id} />
        </main>
    );
}
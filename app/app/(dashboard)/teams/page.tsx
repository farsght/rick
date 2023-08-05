import { Suspense } from "react";
import Teams from "@/components/team/teams";
import PlacholderCard from "@/components/placeholder-card";
import CreateTeamButton from "@/components/team/create-team-button";
import CreateTeamModal from "@/components/team/create-team-modal";

export default function AllTeams({ params }: { params: { slug: string } }) {
  return (
    <div className="flex max-w-screen-xl flex-col space-y-12 p-8">
      <div className="flex flex-col space-y-6">
        <div className="flex items-center justify-between">
          <h1 className=" text-3xl font-bold dark:text-white">Teams</h1>
          <CreateTeamButton>
            <CreateTeamModal />
          </CreateTeamButton>
        </div>
        <Suspense
          fallback={
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
              {Array.from({ length: 8 }).map((_, i) => (
                <PlacholderCard key={i} />
              ))}
            </div>
          }
        >
          {/* @ts-expect-error Server Component */}
          <Teams slug={params.slug} />
        </Suspense>
      </div>
    </div>
  );
}

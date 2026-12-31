"use client";
import { Button } from "@/components/ui/button";
import { useBusiness } from "@/features/business";
import { Plus } from "lucide-react";
import { useGetTeamsQuery } from "../api/team.query";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import OutletTeams from "./outlet-teams";

interface TeamsPageProps {}

const TeamsPage: React.FC<TeamsPageProps> = (props) => {
  const { businessId, business } = useBusiness();

  const { data, isPending } = useGetTeamsQuery(businessId);
  console.log(data);
  return (
    <div className="flex flex-col gap-8">
      <div className="flex flex-col gap-2">
        <h1 className="text-3xl font-bold">Manajemen Staf</h1>
        <p className="text-muted-foreground text-sm">
          Kelola administrator tingkat bisnis dan staf operasional untuk setiap
          outlet.
        </p>
      </div>

      <Tabs defaultValue="staff">
        <TabsList variant={"line"}>
          <TabsTrigger value="staff">Staff Outlet</TabsTrigger>
          <TabsTrigger value="admin">Admin Bisnis</TabsTrigger>
        </TabsList>
        <TabsContent value="staff"><OutletTeams /></TabsContent>
        <TabsContent value="admin">bisnis</TabsContent>
      </Tabs>
    </div>
  );
};

export default TeamsPage;

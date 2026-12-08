import ResourceCard from "@/src/components/common/ResourceCard"
import { Card, CardHeader, CardContent, CardTitle, CardDescription } from "@/src/components/ui/card"
import { UserResource } from "@/src/lib/db/types";
import { Folder } from "lucide-react"
import Image from "next/image"

export default function SharePage() {
  const resources: UserResource[] = [];

  return (
    <main>
      <header className="flex justify-between p-6 md:p-8 items-center">
        <div className={"flex items-center md:gap-x-4"}>
          <Image src={"/app-logo.svg"} alt={"App logo"} width={50} height={100} className={"md:w-5 md:h-10"} />
          <span className={"font-bold uppercase tracking-wider md:text-xl"}>SOARS</span>
        </div>
        <button type="button" className="bg-brownish-amber/20 text-brownish-amber text-sm md:text-base lg:text-sm px-3.5 py-1.5 rounded-lg">Save to SOARS</button>
      </header>
      <Card className="flex bg-soft-lavender/50 flex-row gap-x-3 lg:gap-x-4 px-6 rounded-none -mt-3.5 border-none shadow-none items-center shrink-0">
        <CardHeader className="flex h-fit w-12.5 items-center p-0 shrink-0">
          <div className="flex h-12.5 w-12.5 items-center justify-center rounded-xl bg-soft-lavender">
            <Folder size={16} className="text-brownish-amber" />
          </div>
        </CardHeader>
        <CardContent className="flex flex-1 cursor-pointer flex-col gap-y-1.5 px-0">
          <CardTitle className="line-clamp-1 capitalize md:text-base">design inspiration</CardTitle>
          <CardDescription className="flex items-center gap-x-1">
            <div className="w-5 h-5 rounded-full bg-brownish-amber/50" />
            <span className="leading-none md:text-xs lg:text-sm">{"Shared by Ada · PDF"}</span>
          </CardDescription>
        </CardContent>
      </Card>
      <ResourceCard resources={resources} />
    </main>
  )
}
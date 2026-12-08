"use client";
import { selectAllResources, useAppSelector } from "@/src/store/store";
import ResourceCard from "../common/ResourceCard";
import { Bookmark } from "lucide-react";
import { useRouter } from "next/navigation";

const resourcesOptions = [
  { id: 0, text: "paste a link", path: "/add-resource/link" },
  { id: 1, text: "upload a file", path: "/add-resource/file" },
  { id: 2, text: "write a note", path: "/add-resource/note" },
]

export default function HomeSaves() {
  const resources = useAppSelector(selectAllResources);
  const router = useRouter();

  const recentSaves = [...resources].sort((a, b) => new Date(b.created_at ?? 0).getTime() - new Date(a.created_at ?? 0).getTime()).slice(0, 6);

  return (
    <>
      {resources.length > 0 ? (
        <ResourceCard resources={recentSaves} />
      ) : (
        <section className="w-full h-full flex-col flex items-center justify-center">
          <div className="flex flex-col gap-y-4 md:gap-y-8 lg:gap-y-6 items-center w-4/5 lg:w-[35%]">
            <div className="bg-soft-lavender w-17.5 h-17.5 md:w-25 md:h-25 flex items-center justify-center rounded-xl"><Bookmark className="text-brownish-amber size-6 md:size-10" /></div>
            <div className="flex flex-col items-center">
              <h1 className="font-bold text-base md:text-3xl lg:text-lg text-charcoal-black first-letter:capitalize">your library is empty</h1>
              <span className="text-xs md:text-lg lg:text-sm text-charcoal-black font-light text-center">Save your first link, file, or note and it will show up right here. Everything you keep, in one calm place.</span>
            </div>
            <div className="flex justify-center gap-x-2.5">
              {resourcesOptions.map(({id, text, path}) => <p key={id} onClick={() => router.push(path)} className="text-xs md:text-lg lg:text-sm first-letter:capitalize bg-brownish-amber/20 text-brownish-amber px-2.5 py-1.5 md:px-3.5 lg:px-2.5 rounded-3xl cursor-pointer">{text}</p>)}
            </div>
          </div>
        </section>
      )}
    </>
  );
}

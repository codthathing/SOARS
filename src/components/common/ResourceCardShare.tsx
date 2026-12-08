"use client";
import { formatFileSize } from "@/src/utils/formatFileSize";
import { Globe, LinkIcon, NotepadText, File, Copy, Users, MessageSquareIcon, X, Folder } from "lucide-react";
import { Card, CardHeader, CardContent, CardTitle, CardDescription } from "../ui/card";
import { useRouter } from "next/navigation";
import { closeShareDetails, useAppDispatch, useAppSelector } from "@/src/store/store";

const SAVES_ICON_MAP = {
  link: LinkIcon,
  file: File,
  note: NotepadText,
  collection: Folder,
};

const resourceShareOptions = [
  { id: 0, Icon: LinkIcon, text: "copy" },
  { id: 1, Icon: MessageSquareIcon, text: "email" },
  { id: 2, Icon: X, text: "X" },
  { id: 3, Icon: Users, text: "more" },
]

export default function ResourceCardShare() {
  const shareDetails = useAppSelector((state) => state.share);
  const router = useRouter();
  const dispatch = useAppDispatch();
  
  const { type, id, size_bytes, title, hostname } = shareDetails;

  if (!shareDetails.status || !type) return null;

  const Icon = SAVES_ICON_MAP[type];

  return (
    <section className="fixed w-full h-dvh top-0 left-0 backdrop-blur-sm bg-black/40 z-10 flex justify-center">
      <button onClick={() => dispatch(closeShareDetails())} className="absolute z-20 w-full h-full" />
      <div className="self-end md:self-center p-6 z-30 flex flex-col bg-white gap-y-6 lg:gap-y-5 w-full md:w-3/5 lg:w-[25%] rounded-xl rounded-bl-none rounded-br-none md:rounded-br-xl md:rounded-bl-xl">
        <div onClick={() => dispatch(closeShareDetails())} className="bg-soft-lavender w-8 lg:w-10 h-1.5 rounded-full self-center cursor-pointer" />
        <Card className="flex flex-row gap-x-3 lg:gap-x-4 -mt-3.5 border-none shadow-none items-center shrink-0">
          <CardHeader className="flex h-fit w-12.5 items-center p-0 shrink-0">
            <div className="flex h-12.5 w-12.5 items-center justify-center rounded-xl bg-soft-lavender">
              <Icon size={16} className="text-brownish-amber" />
            </div>
          </CardHeader>
          <CardContent onClick={() => router.push(`/resources/${id}`)} className="flex flex-1 cursor-pointer flex-col gap-y-1 px-0">
            <CardTitle className="line-clamp-1 capitalize md:text-base">{title}</CardTitle>
            {(type == "link" || type === "file" || type === "note") && <CardDescription className="flex items-center gap-x-1">
              <Globe size={14} />
              <span className="leading-none md:text-xs lg:text-sm">
                {type === "link" && hostname}
                {type === "file" && `${size_bytes ? formatFileSize(size_bytes) : "PDF"} · PDF`}
                {type === "note" && "Note"}
              </span>
            </CardDescription>}
          </CardContent>
        </Card>
        <div className="flex flex-col gap-y-1.5 -mt-3.5 md:-mt-4.5 lg:-mt-3.5">
          <p className="text-xs md:text-sm lg:text-xs text-charcoal-black font-light">Sharable link</p>
          <div className="bg-light-gray/50 p-2.5 rounded-xl flex justify-between items-center">
            <div className="flex items-center gap-x-2"><LinkIcon className="text-charcoal-black/50 size-3 md:size-4 lg:size-3" /><span className="text-charcoal-black text-xs md:text-sm lg:text-xs">soars.app/s/9fJ2xQ</span></div>
            <button className="bg-brownish-amber py-1.5 px-2 rounded-lg flex items-center gap-x-1 text-white capitalize "><Copy className="size-3" /><span className="text-sm">copy</span></button>
          </div>
        </div>
        <div className="flex justify-center gap-x-8 md:gap-x-10 lg:gap-x-6">
          {resourceShareOptions.map(({id, Icon, text}) => {
            return (
              <div key={id} className="shrink-0 flex flex-col items-center gap-y-1">
                <div className="w-11 h-11 md:w-12.5 md:h-12.5 lg:w-11 lg:h-11 rounded-xl bg-brownish-amber/20 flex items-center justify-center"><Icon className="size-4.5 text-brownish-amber" /></div>
                <p className="text-xs md:text-sm lg:text-xs text-charcoal-black capitalize">{text}</p>
              </div>
            )
          })}
        </div>
        <div className="flex justify-between items-center p-3 md:p-4 lg:p-3 rounded-xl bg-soft-lavender">
          <span className="text-charcoal-black text-sm">Anyone with the link can view</span>
          <span className="text-brownish-amber font-bold text-sm md:text-base lg:text-sm">Change</span>
        </div>
      </div>
    </section>
  )
}
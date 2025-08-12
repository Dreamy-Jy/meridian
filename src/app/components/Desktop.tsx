import "./Desktop.css"
import { Badge } from "@/components/ui/badge";
import { Inbox, ListCheck, Trash2 } from "lucide-react";
import React, {  } from "react";
import { promises as fs } from "fs";
import { ClientApp } from "./ClientApp";


export type Priority = "HIGH" | "MID" | "LOW";
export type InsightData = {
    id: number;
    title: string;
    priority: Priority;
    category: string;
    confidence: number;
    date: string;
    evidence: string;
    suggestedAction: string;
}

type ContentSelectionProps = {
    icon: React.ReactNode;
    assetCount: number;
    title: string;
}
function ContentSelection({ icon, assetCount, title }: ContentSelectionProps) {
    return (
        <div className="flex items-center justify-between hover:rounded-l-sm hover:bg-[#00000014] cursor-pointer p-[6px] text-sm">
            <div className="flex gap-2">
                {icon}
                <p>{title}</p>
            </div>
            <Badge variant="secondary"
                className="h-5 min-w-5 rounded-full px-1 font-mono tabular-nums bg-blue-500 text-white text-xs">{assetCount}</Badge>
        </div>
    );
}

function MainContentSelectionList() {
    return (
        // This needs a max width
        <aside className="bg-transparent w-[10vw]">
            <h2 className="text-xl">Arrakis</h2>
            <ContentSelection icon={<Inbox className="size-[16px] text-xs inline-block" />} assetCount={2} title="Inbox" />
            <ContentSelection icon={<ListCheck className="size-[16px] text-xs inline-block" />} assetCount={5} title="Sent" />
            <ContentSelection icon={<Trash2 className="size-[16px] text-xs inline-block" />} assetCount={10} title="Trash" />
        </aside>
    );
}


export default async function Desktop() {
    const raw_insights = await fs.readFile(process.cwd() + "/src/app/data/ChatGPT_Data.json");
    const json_insights: InsightData[] = JSON.parse(raw_insights.toString());
    return (
            <div className="flex h-full p-[8px]">
                <MainContentSelectionList />
                <ClientApp data={json_insights} />
            </div>
    )
}

import { UploadView } from "@/views/upload/UploadView"
import { Metadata } from "next"

export const metadata: Metadata = {
    title: "Upload - Snfood Lab Data",
    description: "Upload your data",
}

export default function UploadPage() {
    return <UploadView />
}

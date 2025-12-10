"use client"

import { Button } from "@/shared/ui/button"
import {
    Card,
    CardContent,
    CardDescription,
    CardFooter,
    CardHeader,
    CardTitle,
} from "@/shared/ui/card"
import { UploadCloud, FileArchive, X } from "lucide-react"
import { useCallback, useState } from "react"
import { useDropzone } from "react-dropzone"

export function ZipUploader() {
    const [file, setFile] = useState<File | null>(null)
    const [isUploading, setIsUploading] = useState(false)

    const onDrop = useCallback((acceptedFiles: File[]) => {
        // Only accept the first file if multiple are dropped
        if (acceptedFiles.length > 0) {
            setFile(acceptedFiles[0])
        }
    }, [])

    const { getRootProps, getInputProps, isDragActive } = useDropzone({
        onDrop,
        accept: {
            "application/zip": [".zip"],
            "application/x-zip-compressed": [".zip"],
        },
        maxFiles: 1,
        multiple: false,
    })

    const removeFile = () => {
        setFile(null)
    }

    const handleUpload = async () => {
        if (!file) return

        setIsUploading(true)
        // Simulate upload
        setTimeout(() => {
            setIsUploading(false)
            alert(`File ${file.name} uploaded successfully!`)
            setFile(null)
        }, 1500)
    }

    return (
        <Card className="w-full max-w-md">
            <CardHeader>
                <CardTitle>Upload Data</CardTitle>
                <CardDescription>
                    Upload your .zip file containing the dataset.
                </CardDescription>
            </CardHeader>
            <CardContent>
                {!file ? (
                    <div
                        {...getRootProps()}
                        className={`border-2 border-dashed rounded-lg p-10 text-center cursor-pointer transition-colors ${isDragActive
                                ? "border-primary bg-primary/5"
                                : "border-muted-foreground/25 hover:border-primary/50"
                            }`}
                    >
                        <input {...getInputProps()} />
                        <div className="flex flex-col items-center gap-2">
                            <UploadCloud className="h-10 w-10 text-muted-foreground" />
                            <p className="text-sm text-muted-foreground">
                                {isDragActive
                                    ? "Drop the zip file here"
                                    : "Drag & drop a zip file here, or click to select"}
                            </p>
                            <p className="text-xs text-muted-foreground/70">
                                Only .zip files are supported
                            </p>
                        </div>
                    </div>
                ) : (
                    <div className="flex items-center justify-between p-4 border rounded-lg bg-muted/50">
                        <div className="flex items-center gap-3">
                            <div className="bg-primary/10 p-2 rounded-md">
                                <FileArchive className="h-6 w-6 text-primary" />
                            </div>
                            <div className="flex flex-col min-w-0">
                                <p className="text-sm font-medium truncate max-w-[200px]">
                                    {file.name}
                                </p>
                                <p className="text-xs text-muted-foreground">
                                    {(file.size / 1024 / 1024).toFixed(2)} MB
                                </p>
                            </div>
                        </div>
                        <Button
                            variant="ghost"
                            size="icon"
                            onClick={removeFile}
                            disabled={isUploading}
                        >
                            <X className="h-4 w-4" />
                        </Button>
                    </div>
                )}
            </CardContent>
            <CardFooter>
                <Button
                    className="w-full"
                    onClick={handleUpload}
                    disabled={!file || isUploading}
                >
                    {isUploading ? "Uploading..." : "Upload File"}
                </Button>
            </CardFooter>
        </Card>
    )
}

"use client";

import { useState } from "react";
import { Upload, X, Loader2 } from "lucide-react";

import { Button } from "@/components/ui/button";

import { uploadFile } from "@/lib/storage/upload-file";

interface FileUploadProps {
    bucket: string;
    value?: string;
    onChange: (url: string) => void;
    accept?: string;
}

export function FileUpload({
                               bucket,
                               value,
                               onChange,
                               accept = "image/*",
                           }: FileUploadProps) {
    const [uploading, setUploading] =
        useState(false);

    const [preview, setPreview] =
        useState(value ?? "");

    async function handleUpload(
        event: React.ChangeEvent<HTMLInputElement>
    ) {
        const file =
            event.target.files?.[0];

        if (!file) {
            return;
        }

        try {
            setUploading(true);

            const localPreview =
                URL.createObjectURL(
                    file
                );

            setPreview(
                localPreview
            );

            const url =
                await uploadFile(
                    bucket,
                    file
                );

            onChange(url);

            setPreview(url);
        } catch (error) {
            console.error(
                error
            );

            alert(
                "Upload failed"
            );
        } finally {
            setUploading(false);
        }
    }

    function removeFile() {
        setPreview("");

        onChange("");
    }

    return (
        <div className="space-y-4">
            {preview ? (
                <div className="relative overflow-hidden rounded-2xl border">
                    <img
                        src={preview}
                        alt="Preview"
                        className="h-64 w-full object-cover"
                    />

                    <Button
                        type="button"
                        size="icon"
                        variant="destructive"
                        className="absolute right-3 top-3"
                        onClick={
                            removeFile
                        }
                    >
                        <X className="h-4 w-4" />
                    </Button>
                </div>
            ) : (
                <label className="flex h-64 cursor-pointer flex-col items-center justify-center rounded-2xl border-2 border-dashed transition hover:bg-muted/50">
                    <input
                        type="file"
                        accept={
                            accept
                        }
                        className="hidden"
                        onChange={
                            handleUpload
                        }
                    />

                    {uploading ? (
                        <>
                            <Loader2 className="mb-3 h-8 w-8 animate-spin" />
                            <p>
                                Uploading...
                            </p>
                        </>
                    ) : (
                        <>
                            <Upload className="mb-3 h-8 w-8" />

                            <p className="font-medium">
                                Click to upload
                            </p>

                            <p className="text-sm text-muted-foreground">
                                JPG, PNG, WEBP
                            </p>
                        </>
                    )}
                </label>
            )}
        </div>
    );
}
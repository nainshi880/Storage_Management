import React from "react";
import Image from "next/image";
import { cn, getFileIcon } from "@/lib/utils";

interface Props {
  type: string;
  extension: string;
  url?: string;
  imageClassName?: string;
  className?: string;
}

export const Thumbnail = ({
  type,
  extension,
  url = "",
  imageClassName,
  className,
}: Props) => {
  const isImage = type === "image" && extension !== "svg";
  const isAppwriteUrl = url.includes("appwrite.io");
  const thumbnailClassName = cn(
    "size-8 object-contain",
    imageClassName,
    isImage && "thumbnail-image",
  );

  return (
    <figure className={cn("thumbnail", className)}>
      {isImage && isAppwriteUrl ? (
        <img src={url} alt="thumbnail" className={thumbnailClassName} />
      ) : (
        <Image
          src={isImage ? url : getFileIcon(extension, type)}
          alt="thumbnail"
          width={100}
          height={100}
          className={thumbnailClassName}
        />
      )}
    </figure>
  );
};
export default Thumbnail;

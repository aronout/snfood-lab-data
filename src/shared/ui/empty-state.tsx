import Image from "next/image";

interface EmptyStateProps {
  title?: string;
  description?: string;
  imageSrc?: string;
  imageAlt?: string;
  imageWidth?: number;
  imageHeight?: number;
}

/**
 * 빈 상태 컴포넌트
 * 데이터가 없을 때 표시되는 공통 UI
 */
export function EmptyState({
  title,
  description = "데이터가 없습니다",
  imageSrc = "/pro/reorder/empty.svg",
  imageAlt = "데이터 없음",
  imageWidth = 80,
  imageHeight = 80,
}: EmptyStateProps) {
  return (
    <div className="flex flex-col items-center justify-center rounded-2xl bg-white py-32">
      <Image
        src={imageSrc}
        alt={imageAlt}
        width={imageWidth}
        height={imageHeight}
        className="mb-6"
      />
      {title && <h2 className="mb-2 text-xl font-bold text-black">{title}</h2>}
      <p className="text-gray-500">{description}</p>
    </div>
  );
}

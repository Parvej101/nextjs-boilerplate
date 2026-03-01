import { siteConfig } from "@/config/site";
import Image from "next/image";

export default function Logo({ isSeller = false, className = "" }) {
  const { logo, name } = siteConfig;

  return (
    <div
      className={`flex items-center lg:gap-2 md:gap-2 gap-0 shrink-0  ${className}`}
    >
      {logo.showIcon && (
        <div className="relative h-8 w-8 sm:h-10 sm:w-10 shrink-0">
          <Image
            src={logo.iconSrc}
            alt={name}
            fill
            priority={true}
            className="object-contain object-left"
          />
        </div>
      )}

      {logo.showText && (
        <div className="flex flex-col leading-tight">
          <span className="text-lg sm:text-xl font-bold whitespace-nowrap">
            {logo.textFirst}
            <span className="italic text-brand-secondary ml-1">
              {logo.textSecond}
            </span>
          </span>

          {isSeller && (
            <span className="text-[9px] font-medium bg-gray-700 text-white px-1.5 py-0.5 rounded uppercase w-max mt-0.5">
              {logo.sellerBadge}
            </span>
          )}
        </div>
      )}
    </div>
  );
}

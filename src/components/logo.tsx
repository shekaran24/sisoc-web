import logoAsset from "@/assets/ses-logo.png.asset.json";

type LogoProps = {
  markClassName?: string;
  subtitleClassName?: string;
};

/** The single place the SiSoC brand mark and wordmark are drawn. */
export function Logo({ markClassName = "", subtitleClassName = "" }: LogoProps) {
  return (
    <>
      <img
        src={logoAsset.url}
        alt="SES logo"
        className={`h-8 w-auto shrink-0 ${markClassName}`}
        width={83}
        height={32}
      />
      <span className="leading-tight">
        <span className="block font-display text-lg font-bold tracking-tight">SES</span>
        <span
          className={`block text-[10px] font-medium uppercase tracking-[0.18em] text-muted-foreground ${subtitleClassName}`}
        >
          Engineering Solutions
        </span>
      </span>
    </>
  );
}

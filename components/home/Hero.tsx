import Image from "next/image";

const highlights = ["Mobile-friendly", "M-PESA ready", "Local support"];

export default function Hero() {
  return (
    <section className="overflow-hidden bg-white">
      <div className="mx-auto grid max-w-[1180px] items-center px-5 pb-14 pt-12 md:px-8 md:pb-16 md:pt-12 lg:min-h-[600px] lg:grid-cols-[1.08fr_0.92fr] lg:px-10 lg:pb-10 lg:pt-10">
        <div className="relative z-10 text-center lg:pr-12 lg:text-left">
          <div className="mb-5 inline-flex items-center gap-2 rounded-full bg-[#fff1e8] px-3 py-2 text-[12px] font-semibold text-[#d95d16] md:text-[13px]">
            <span className="h-2 w-2 rounded-full bg-[#ff7a1f]" aria-hidden="true" />
            Smart Tech For Business
          </div>

          <h1 className="mx-auto max-w-[700px] text-[34px] leading-[1.12] font-extrabold tracking-[-0.04em] text-[#1d0b45] md:text-[46px] lg:mx-0 lg:max-w-[610px] lg:text-[48px]">
            Take your business{" "}
            <span className="text-[#5e17eb]">online</span>, the smart way.
          </h1>

          <p className="mx-auto mt-5 max-w-[590px] text-[16px] leading-7 text-[#5b5475] md:mt-4 md:text-[17px] md:leading-[27px] lg:mx-0 lg:mt-5 lg:max-w-[550px] lg:leading-7">
            Websites, web apps and mobile apps for Kenyan businesses,
            <br className="hidden md:block" /> built fast, ready for M-PESA, and supported by a local team.
          </p>

          <div className="mt-7 flex flex-col gap-3 md:flex-row md:justify-center lg:justify-start">
            <a
              href="/quote"
              className="inline-flex h-[48px] items-center justify-center rounded-[10px] bg-[#5e17eb] px-6 text-[15px] font-semibold text-white shadow-[0_8px_20px_rgba(94,23,235,0.15)] transition-colors hover:bg-[#4d10c9] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#5e17eb]"
            >
              Start your project <span className="ml-2" aria-hidden="true">→</span>
            </a>
            <a
              href="/work"
              className="inline-flex h-[48px] items-center justify-center rounded-[10px] border border-[#1d0b45] bg-white px-6 text-[15px] font-semibold text-[#1d0b45] transition-colors hover:bg-[#f4edff] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#5e17eb]"
            >
              See our work
            </a>
          </div>

          <ul className="mx-auto mt-7 flex max-w-[600px] flex-wrap justify-center gap-x-5 gap-y-3 text-[14px] font-medium text-[#1d0b45] md:gap-x-7 lg:mx-0 lg:justify-start">
            {highlights.map((highlight) => (
              <li key={highlight} className="flex items-center gap-2">
                <span className="grid h-4 w-4 place-items-center rounded-full bg-[#f4edff] text-[10px] text-[#5e17eb]" aria-hidden="true">
                  ✓
                </span>
                {highlight}
              </li>
            ))}
          </ul>
        </div>

        <div className="relative mx-auto mt-10 h-[300px] w-full max-w-[330px] md:h-[350px] md:max-w-[480px] lg:mt-0 lg:h-[430px] lg:max-w-[430px]">
          <div
            className="absolute left-1/2 top-6 h-[210px] w-[210px] -translate-x-1/2 rounded-full bg-[#f4edff] md:top-8 md:h-[320px] md:w-[320px] lg:top-3 lg:h-[420px] lg:w-[420px]"
            aria-hidden="true"
          />
          <div
            className="absolute right-[-10px] top-0 h-16 w-16 rounded-full bg-[#fff1e8] md:right-12 md:h-[72px] md:w-[72px] lg:right-0"
            aria-hidden="true"
          />

          <div className="absolute bottom-0 left-1/2 z-10 h-[280px] w-[147px] -translate-x-1/2 md:h-[330px] md:w-[174px] lg:h-[405px] lg:w-[214px]">
            <Image
              src="/assets/mascots.png"
              alt="Biashara Softwares fox and purple puppy mascots"
              width={534}
              height={1014}
              priority
              className="h-full w-full object-contain object-bottom"
              sizes="(max-width: 767px) 147px, (max-width: 1023px) 174px, 214px"
            />
          </div>

          <div className="absolute left-3 top-[155px] z-20 hidden rounded-[12px] border border-[#e7e3f0] bg-white px-4 py-3 shadow-[0_8px_24px_rgba(29,11,69,0.10)] md:block lg:left-[-18px] lg:top-[95px]">
            <div className="flex items-center gap-2 text-[12px] font-semibold text-[#1d0b45]">
              <span className="h-2 w-2 rounded-full bg-[#ff7a1f]" aria-hidden="true" />
              Site launched
            </div>
            <p className="mt-1 text-[11px] text-[#5b5475]">Kawa House · 2 min ago</p>
          </div>

          <div className="absolute right-[-12px] bottom-[35px] z-20 hidden max-w-[205px] rounded-[12px] border border-[#e7e3f0] bg-white px-4 py-3 shadow-[0_8px_24px_rgba(29,11,69,0.10)] md:block lg:right-[-18px] lg:bottom-[45px]">
            <p className="text-[12px] font-semibold text-[#1d0b45]">New order via M-PESA</p>
            <p className="mt-1 text-[11px] text-[#5b5475]">KES 2,450 · Duka Fresh</p>
          </div>
        </div>
      </div>
    </section>
  );
}

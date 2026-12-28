export const HeroVideo = () => {
  return (
    <section className="max-w-5xl mx-auto px-4 sm:px-6 pb-16">
      <div className="rounded-2xl border border-[#E4E1D8] bg-white p-2 sm:p-3 shadow-[0_8px_30px_rgba(17,19,24,0.06)]">
        <div className="flex items-center gap-1.5 px-3 py-2 border-b border-[#E4E1D8] mb-2">
          <span className="h-2.5 w-2.5 rounded-full bg-[#E4E1D8]" />
          <span className="h-2.5 w-2.5 rounded-full bg-[#E4E1D8]" />
          <span className="h-2.5 w-2.5 rounded-full bg-[#E4E1D8]" />
          <span className="ml-2 font-mono text-[11px] text-[#5C6270]">
            triggerhub.app/zap/create
          </span>
        </div>
        <video
          src="https://res.cloudinary.com/zapier-media/video/upload/f_auto,q_auto/v1706042175/Homepage%20ZAP%20Jan%2024/012324_Homepage_Hero1_1920x1080_pwkvu4.mp4"
          className="w-full rounded-xl border border-[#E4E1D8]"
          autoPlay
          muted
          loop
          playsInline
          controls={false}
        />
      </div>
    </section>
  );
};

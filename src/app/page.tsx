import NewsList from "@/components/NewsList";

export default function Home() {
  return (
    <>
      <div className="relative pt-32 pb-28 px-6 overflow-hidden">
        <div className="absolute inset-0 grid-bg opacity-40" />
        <div className="absolute -top-20 -left-20 w-[500px] h-[500px] rounded-full animate-float1 animate-pulse-slow -z-10"
          style={{ background: "radial-gradient(circle, rgba(0,113,227,0.12) 0%, transparent 70%)" }} />
        <div className="absolute top-1/3 right-[-120px] w-[400px] h-[400px] rounded-full animate-float2 -z-10"
          style={{ background: "radial-gradient(circle, rgba(168,85,247,0.1) 0%, transparent 70%)" }} />
        <div className="absolute bottom-1/4 left-1/3 w-[250px] h-[250px] rounded-full animate-float3 -z-10"
          style={{ background: "radial-gradient(circle, rgba(245,158,11,0.08) 0%, transparent 70%)" }} />
        <div className="absolute top-0 left-0 right-0 h-1 animate-gradient -z-10"
          style={{ background: "linear-gradient(90deg, #0071e3, #6366f1, #a855f7, #ec4899, #f59e0b, #0071e3)" }} />

        <div className="max-w-4xl mx-auto text-center relative z-10">
          <span className="inline-block text-[11px] font-bold tracking-[0.2em] text-[#0071e3] bg-white/70 backdrop-blur-md px-5 py-2 rounded-full mb-10 shadow-sm ring-1 ring-black/5 select-none">
            ✦ AI-POWERED TECH NEWS
          </span>
          <h1 className="text-5xl md:text-7xl font-extrabold tracking-tight leading-tight mb-8 animate-fade-in">
            <span className="text-[#1d1d1f]">全球科技</span><br />
            <span className="text-gradient-blue">每日速递</span>
          </h1>
          <p className="text-lg md:text-xl text-[#86868b] max-w-xl mx-auto leading-relaxed mb-14 animate-fade-in select-none" style={{ animationDelay: "0.15s" }}>
            AI 驱动的科技新闻聚合平台，每一条资讯都经过深度智能分析与提炼
          </p>
        </div>
        <div className="absolute bottom-0 left-0 right-0 h-24 bg-gradient-to-b from-transparent via-white/50 to-white -z-10" />
      </div>

      <NewsList />
    </>
  );
}
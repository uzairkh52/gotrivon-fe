import HomeForm from "@/components/form/homeForm";

const HomeHeroSection = () => {
  return (
    <>
      <main className="relative min-h-screen flex flex-col items-center justify-center pt-20 px-4">
        <div className="absolute inset-0 z-0">
          <img
            alt="Scenic Mountain Lake"
            className="w-full h-full object-cover"
            src="https://lh3.googleusercontent.com/aida-public/AB6AXuDzvBjVb4jgNMtLjMlt8doLJu8PxKpA4C740XHPGkaCUTi20IjmtWum6IwBrdgaApkebx5YDduwX8HV9v0OXlaHcSxi8LhCKNhcnFDmICrTti3qIN9CERidrrhRz8vA8i5pZrCxAUgT0NYrVa-gK9HY7iFyiex4keb8OZyeQOtsKcEMDtsMroiwVH_DhJnkw8Vrw1p5iQhmoEOBaC06P8GU-T7kj5EzWGiqFSV3MFfNI5Qjomrrg8GPHFc1P-lCGnIyR8_MWqs8Npt-"
          />
          <div className="absolute inset-0 hero-gradient"></div>
        </div>
        <div className="relative z-10 w-full max-w-5xl mx-auto flex flex-col items-center">
          <div className="text-center mb-8">
            <div className="flex items-center justify-center gap-4 mb-2">
              <h1 className="text-5xl md:text-7xl font-extrabold text-white tracking-tight leading-tight">
                Travel, crafted
              </h1>
              <div className="bg-primary p-2 rounded-2xl shadow-xl shadow-primary/30 transform rotate-12">
                <span className="material-symbols-rounded text-white text-3xl md:text-4xl">
                  payments
                </span>
              </div>
            </div>
            <p className="text-white/90 text-lg md:text-xl font-medium max-w-2xl mx-auto">
              Real direct prices and perfectly synced plans. Booked by Mylz AI.
            </p>
          </div>
          <HomeForm />
          
        </div>
        
      </main>
    </>
  );
};

export default HomeHeroSection;

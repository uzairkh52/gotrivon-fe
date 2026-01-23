const HomeSection6 = () => {
    return (
        <section className="bg-gradient-to-br from-cyan-400 to-blue-600 dark:from-cyan-900 dark:to-blue-900 overflow-hidden relative">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-20 pb-0">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div className="text-white pb-20 z-10">
              <h2 className="font-display text-5xl font-bold mb-6 leading-tight">
                AI-powered.
                <br />
                Traveller-owned.
                <br />
                Travel with Mylz!
              </h2>
              <p className="text-cyan-50 text-lg mb-8 max-w-md">
                Download the app to access exclusive mobile-only deals and
                manage your trips on the go.
              </p>
              <div className="flex flex-wrap gap-4">
                <button className="bg-black text-white px-6 py-3 rounded-xl flex items-center gap-3 hover:bg-slate-900 transition-colors shadow-lg">
                  <img
                    alt="Apple"
                    className="h-6 w-6"
                    src="https://lh3.googleusercontent.com/aida-public/AB6AXuCQrqW_m7aoJIBuwnlZVz6Kg1X4w-55MOzHP9Ndek-_ACUaCtaWLG9Q74eqaPiMS7qv4kPiiZXkYprCn07IQZcHGYLf9WDEfS0ELyZTYgsVC65o-PjQekvH9P0WE8g9oYoEdO5-IyGIOqdTzw0Y4A2ULr0KazW8bdQ4bhLLl7bf-EN4U3b19y3tNUkEtgXHrBtDymzbkksL5US6wJq_3xKWZgkLvE53vFUeVgg0ciqM8NXSaAOLJnElamP4wvMM5nXcD_2wRMEFWxPd"
                  />
                  <div className="text-left">
                    <div className="text-xs">Download on the</div>
                    <div className="text-sm font-bold font-display">App Store</div>
                  </div>
                </button>
                <button className="bg-black text-white px-6 py-3 rounded-xl flex items-center gap-3 hover:bg-slate-900 transition-colors shadow-lg">
                  <img
                    alt="Android"
                    className="h-6 w-6 invert"
                    src="https://lh3.googleusercontent.com/aida-public/AB6AXuDAZpwlKqAepzHOTs3HLTnYTI-Y4UycB64ib4B06nLD8iEoJPZVLGCKmqAceQhHJz2CW0DrfSvUG1kInfPbUeO9JblaPlQdqF6LkWCSCxIY_hIjaXIIbE_FWbaWlyO3rxLzROD5xv1PTRwoaz2vxZJs7oK4Z_67miNOJvh4aChboY0Dp-Xl3zAv7fZu-vxFOPcIKx8qn6dm9L9qi8SNZ2cbpSu5t2OZZ6zKdK4YncjtSwk0M1JnO7Eqx9Jx1DR5oYQghIWVReSby_Yc"
                  />
                  <div className="text-left">
                    <div className="text-xs">Get it on</div>
                    <div className="text-sm font-bold font-display">
                      Google Play
                    </div>
                  </div>
                </button>
              </div>
              <div className="mt-12 flex flex-wrap gap-6 items-center bg-white/10 p-4 rounded-xl backdrop-blur-sm w-fit">
                <div className="flex items-center gap-1">
                  <span className="material-icons-round text-yellow-400">star</span>
                  <span className="font-bold">Trustpilot</span>
                </div>
                <div className="h-4 w-px bg-white/30"></div>
                <div className="flex items-center gap-2">
                  <img
                    alt="Google"
                    className="h-5 w-5 bg-white rounded-full p-0.5"
                    src="https://lh3.googleusercontent.com/aida-public/AB6AXuASt7PS2XaS3wfsV92W9YCU6iKOmkXptv_dTJBGlwTpV1xRErnyr107uYwxJblq_O95RS_aGWHM5J4mHKV-51iX6nYVgcsBoVTT2FIDlzfH5SuZ-FdrmRFnyJwmH03aPCJzxxfekiEhqXHzjb3rZo3QCYPRKqLB8eWkBWKejnnQX9yqGnI2o5s_tCzmx85Wl9AmRriflH4RakihXP_a7yBR7Jq5j8L8nS1p48Ulsnt02IHaOkTdhqJEhA4eWxeUqCFbPC5v48W5_GgZ"
                  />
                  <span className="font-bold">4.9/5 Rating</span>
                </div>
              </div>
            </div>
            <div className="relative h-[500px] md:h-[600px] flex justify-center items-end">
              <div className="relative w-[300px] h-[580px] bg-slate-900 rounded-[3rem] border-8 border-slate-900 shadow-2xl z-10 translate-y-12 md:translate-y-20 transform hover:-translate-y-24 transition-transform duration-500">
                <div className="absolute top-0 left-1/2 transform -translate-x-1/2 w-32 h-6 bg-slate-900 rounded-b-xl z-20"></div>
                <div className="w-full h-full bg-primary rounded-[2.5rem] overflow-hidden relative">
                  <div className="p-6 text-white h-full flex flex-col items-center justify-center bg-gradient-to-b from-primary to-blue-500">
                    <span className="font-display text-5xl font-bold mb-4">
                      mylz!
                    </span>
                    <p className="text-center text-sm opacity-90">
                      Your AI Travel Companion
                    </p>
                    <div className="mt-8 w-full bg-white/20 h-2 rounded-full overflow-hidden">
                      <div className="w-2/3 h-full bg-white rounded-full"></div>
                    </div>
                    <div className="mt-2 text-xs">Generating Itinerary...</div>
                  </div>
                </div>
              </div>
              <div className="absolute bottom-0 w-[400px] h-[400px] bg-white opacity-20 blur-3xl rounded-full"></div>
            </div>
          </div>
        </div>
      </section>
    );
}

export default HomeSection6;
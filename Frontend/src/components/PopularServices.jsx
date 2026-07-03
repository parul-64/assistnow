const services = ["Fan repair", "Pipe leakage", "Furniture fitting", "House cleaning", "Switchboard issue", "Emergency helper"];

function PopularServices() {
  return (
    <section className="max-w-7xl mx-auto px-6 py-14">
      <div className="bg-slate-950 rounded-[42px] p-10 text-white relative overflow-hidden">
        <div className="absolute -right-20 -top-20 w-72 h-72 bg-cyan-500/20 blur-3xl rounded-full"></div>

        <p className="text-amber-300 font-black text-sm">POPULAR REQUESTS</p>
        <h2 className="text-4xl font-black mt-2">Quick help for common problems</h2>

        <div className="grid md:grid-cols-3 gap-4 mt-8">
          {services.map((service) => (
            <div key={service} className="bg-white/10 backdrop-blur-xl rounded-2xl p-5 font-bold">
              {service}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default PopularServices;
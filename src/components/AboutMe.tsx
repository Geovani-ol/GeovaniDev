export const AboutMe = () => {
    return (
        <section id='aboutme' className='min-h-dvh w-full max-w-7xl mx-auto px-4 flex flex-col gap-10 md:gap-16 md:flex-row md:items-center md:justify-center'>
            <div className='w-full md:w-1/2 flex justify-center'>
                <div className='relative group w-full max-w-xs md:max-w-sm aspect-square'>
                    <div className='w-full absolute aspect-square bg-slate-800/50 rounded-2xl border border-slate-700/50 rotate-6 group-hover:rotate-12 transition-all duration-500'></div>
                    <img
                        src="/perfil.jpeg"
                        alt="Geovani - Desarrollador Frontend"
                        className='w-full relative z-10 object-cover rounded-2xl aspect-square'
                    />
                </div>
            </div>

            <div className='w-full md:w-1/2 flex flex-col gap-6'>
                <div className='flex items-center gap-4'>
                    <div className='h-px w-10 bg-indigo-500'></div>
                    <span className='uppercase text-indigo-400 font-mono text-sm tracking-widest'>Sobre mí</span>
                </div>

                <h2 className='text-4xl md:text-5xl font-display font-bold text-slate-50'>
                    Conóceme
                </h2>

                <p className='text-slate-400 leading-relaxed'>
                    Soy estudiante de Ingeniería en Sistemas Computacionales en el <strong>Instituto Tecnológico de Morelia</strong> y desarrollador Frontend especializado en <strong>React y Astro</strong>. Mi enfoque combina una estética minimalista con un rendimiento robusto, asegurando interfaces accesibles y eficientes.
                </p>
                <p className='text-slate-400 leading-relaxed'>
                    Cuento con una sólida base en lógica algorítmica gracias a mi experiencia en <strong>programación competitiva con C++</strong>, y he liderado la formación de otros estudiantes como <strong>Instructor Técnico de Python</strong>. Me apasiona resolver problemas complejos y transformar ideas en productos digitales funcionales que aporten valor real al usuario.
                </p>
            </div>
        </section>
    );
};
import { IconPrompt } from '@tabler/icons-react';

export const HeroSection = () => {
    return (
        <section
            className='min-h-dvh flex flex-col items-center justify-center'
        >
            <div className='max-w-4xl w-full flex flex-col items-center text-center '>
                <span className='text-indigo-400 text-xs uppercase font-sans font-bold px-3 py-1.5 border border-indigo-500/20 bg-indigo-950/30 rounded-lg mb-6'>
                    ✨ El arte de codifigar
                </span>
                <div className='flex items-center justify-center'>
                    <IconPrompt
                        stroke={2}
                        className='text-indigo-400 hover:text-indigo-300 w-10 h-10 transition-colors duration-300 drop-shadow-[0_0_15px_rgba(129,140,248,0.5)]'
                    />
                    <p className='text-xl md:text-2xl text-indigo-300 font-serif italic font-medium mb-3 tracking-wide text-shadow-[0_0_20px_rgba(129,140,248,0.5)] my-5'>
                        Desarrollador Web
                    </p>
                </div>
                <div className='flex items-center justify-center'>
                    <h1 className='text-5xl md:text-7xl lg:text-8xl font-display font-black tracking-wide leading-[1.1] mb-6 text-transparent bg-clip-text bg-linear-to-r from-slate-50 via-indigo-200 to-indigo-400'>
                        David Geovani
                    </h1>
                </div>
                <p className='text-slate-400 text-base md:text-lg max-w-2xl leading-relaxed mb-10 font-normal font-sans'>
                    Especializado en la creación de interfaces modernas y de alto rendimiento.
                    Transformando diseños en experiencias digitales precisas mediante resolución algorítmica y arquitectura escalable.
                </p>
            </div>

            <div className='flex flex-wrap gap-4 items-center'>
                <a
                    href="#projects"
                    className='px-6 py-3 bg-indigo-600 hover:bg-indigo-500 text-slate-50 font-semibold rounded-xl shadow-lg shadow-indigo-600/20 transition-all duration-300 transform hover:-translate-y-0.5 text-sm md:text-base'
                >
                    Ver Proyectos
                </a>
                <a
                    href="/"
                    download
                    className='flex items-center gap-2 px-6 py-3 border border-slate-700 hover:border-slate-500 bg-slate-900/40 text-slate-300 hover:text-slate-50 font-medium rounded-xl transition-all duration-300 text-sm md:text-base'
                >
                    Descargar CV
                </a>
            </div>

            <div className='absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-150 h-150 bg-indigo-900/10 rounded-full blur-[150px] pointer-events-none'></div>
        </section>
    );
};
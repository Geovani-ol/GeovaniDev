import { IconMoon } from '@tabler/icons-react';
import { IconSun } from '@tabler/icons-react';
import { useState } from 'react';
import { IconWorld } from '@tabler/icons-react';

export const Header = () => {

    const [modeDark, setModeDark] = useState(true);

    return (
        <header className='fixed top-8 left-1/2 -translate-x-1/2 z-50 w-full max-w-4xl rounded-lg bg-slate-950/20 backdrop-blur-md'>
            <div className='flex items-center justify-between px-8 py-3'>
                <div className='text-xl font-display text-slate-50 font-bold flex items-center'>
                    <span className='text-2xl text-indigo-400'>&lt;</span>
                    GeovaniDev /
                    <span className='text-2xl text-indigo-400'>&gt;</span>
                </div>

                <nav className='flex gap-8'>
                    <a href="#aboutme" className='text-slate-400 text-sm md:text-base hover:text-slate-50 transition-colors duration-300'>Sobre mí</a>
                    <a href="#experience" className='text-slate-400 text-sm md:text-base hover:text-slate-50 transition-colors duration-300'>Experiencia</a>
                    <a href="#projects" className='text-slate-400 text-sm md:text-base hover:text-slate-50 transition-colors duration-300'>Proyectos</a>
                    <a href="#contact" className='text-slate-400 text-sm md:text-base hover:text-slate-50 transition-colors duration-300'>Contacto</a>
                </nav>

                <div className='flex gap-6'>
                    <IconMoon stroke={2} className='text-slate-200 hover:text-slate-50 transition-colors duration-300 cursor-pointer' />
                    <IconWorld stroke={2} className='text-slate-200 hover:text-slate-50 transition-colors duration-300 cursor-pointer' />
                </div>
            </div>
        </header>
    );
};
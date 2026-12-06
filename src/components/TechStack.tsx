import { TechCard } from './TechCard';
import {
    IconBrandReact,
    IconBrandAstro,
    IconBrandTailwind,
    IconBrandJavascript,
    IconBrandCpp,
    IconBrandPython,
    IconTerminal2,
    IconBrandGit
} from '@tabler/icons-react';

const tools = [
    { name: "React", icon: IconBrandReact },
    { name: "Astro", icon: IconBrandAstro },
    { name: "Tailwind", icon: IconBrandTailwind },
    { name: "JavaScript", icon: IconBrandJavascript },
    { name: "C++", icon: IconBrandCpp },
    { name: "Python", icon: IconBrandPython },
    { name: "Linux", icon: IconTerminal2 },
    { name: "Git", icon: IconBrandGit },
];

export const TechStack = () => {
    return (
        <section className='w-full  max-w-7xl mx-auto px-6 md:px-12 py-24'>
            <div>
                <div>
                    <div className='h-px w-10 bg-indigo-500'></div>
                    <span className='uppercase text-indigo-400 font-mono text-sm tracking-widest'>
                        Herramientas
                    </span>
                </div>
                <h2 className='text-4xl md:text-5xl font-display font-bold text-slate-50'>
                    Stack Tecnológico
                </h2>
            </div>

            <div className='grid'>

            </div>
        </section>
    );
};
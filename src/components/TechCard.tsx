import type { Icon } from '@tabler/icons-react';

interface TechCardProps {
    name: string;
    icon: Icon;
}

export const TechCard = ({ name, icon: Icon }: TechCardProps) => {
    return (
        <div className='flex flex-col group p-6 bg-zinc-800 border border-gray-500 rounded-xl group-hover:border-indigo-300 group-hover:translate-2 transition-all duration-300'>
            <div className='mb-4 text-slate-400 group-hover:text-indigo-400 group-hover:drop-shadow-centrada-md hover:drop-shadow-indigo-400/60'>
                <Icon stroke={2} size={48} />
            </div>
            <span className='font-mono text-sm text-slate-300 group-hover:text-slate-50'>
                {name}
            </span>
        </div>
    );
};
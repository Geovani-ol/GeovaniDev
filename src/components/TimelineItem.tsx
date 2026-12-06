interface ItemProps {
    title: string;
    date: string;
    entity: string;
    description: string;
    isFirst?: boolean;
    isLast?: boolean;
}

export const TimelineItem = ({ title, date, entity, description, isFirst, isLast }: ItemProps) => {
    return (
        <div className={`relative border-l border-slate-800 pl-8 group
            ${isLast
                ? 'pb-0'
                : 'pb-12'
            }`}
        >
            <div className={`absolute w-4 h-4 rounded-full -left-2 top-1 ring-2 transition-all duration-500 
                ${isFirst
                    ? 'bg-indigo-500 ring-zinc-950 shadow-centrada-md shadow-indigo-500/60 group-hover:shadow-centrada-lg group-hover:scale-110'
                    : 'bg-zinc-950 ring-slate-800 group-hover:ring-indigo-500 group-hover:shadow-centrada-md group-hover:shadow-indigo-500/60'
                }`}></div>

            <h3 className='text-2xl font-bold font-display text-slate-50 mb-1 group-hover:text-indigo-300 transition-colors duration-300'>
                {title}
            </h3>

            <div className='flex items-center gap-2 mb-4'>
                <span className='text-sm font-mono text-indigo-400 bg-indigo-500/10 py-1 px-2 rounded'>
                    {date}
                </span>
                <span className='text-sm text-slate-500 font-medium'>
                    | {entity}
                </span>
            </div>

            <p className='text-slate-400 leading-relaxed'>
                {description}
            </p>
        </div>
    );
};
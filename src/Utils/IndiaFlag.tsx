


export default function Indianflag() {
    return (
        <>
            <svg className="w-5 h-3.5 rounded-[1px] shadow-xs inline-block overflow-hidden align-middle" viewBox="0 0 30 20">
                <rect width="30" height="6.67" fill="#FF9933" />
                <rect y="6.67" width="30" height="6.67" fill="#FFFFFF" />
                <rect y="13.34" width="30" height="6.67" fill="#138808" />
                <circle cx="15" cy="10" r="2.4" stroke="#000080" strokeWidth="0.5" fill="none" />
                <circle cx="15" cy="10" r="0.5" fill="#000080" />
                {Array.from({ length: 12 }).map((_, i) => (
                    <line
                        key={i}
                        x1="15"
                        y1="10"
                        x2={15 + 2.2 * Math.cos((i * Math.PI) / 6)}
                        y2={10 + 2.2 * Math.sin((i * Math.PI) / 6)}
                        stroke="#000080"
                        strokeWidth="0.3"
                    />
                ))}
            </svg>
        </>
    )
}
export const CROP_GRID_DENSITIES = [0, 3, 6, 9, 12] as const
export type CropGridDensity = (typeof CROP_GRID_DENSITIES)[number]

/** Display-only guides: these never enter the edit recipe or exported canvas. */
export function CropGrid({ divisions }: { divisions: CropGridDensity }) {
    if (!divisions) return null
    return (
        <svg
            className="crop-grid"
            data-divisions={divisions}
            viewBox="0 0 1 1"
            preserveAspectRatio="none"
            aria-hidden="true"
        >
            {Array.from({ length: divisions - 1 }, (_, i) => (i + 1) / divisions).map((position) => (
                <g key={position}>
                    <line x1={position} y1={0} x2={position} y2={1} />
                    <line x1={0} y1={position} x2={1} y2={position} />
                </g>
            ))}
        </svg>
    )
}

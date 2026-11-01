import { normalizeAspectRatio } from '../geometry/aspect'
import type { ThemeOption, ThemeOptionInput } from '../../domain/theme'
export const EXIF_SCALE_OPTION: ThemeOption = {
    id: 'EXIF_SCALE',
    type: 'range-slider',
    default: 100,
    min: 75,
    max: 125,
    step: 5,
}
export function footerScale(input: ThemeOptionInput): number {
    const value = Number(input.get('EXIF_SCALE') ?? 100)
    return Number.isFinite(value) ? Math.max(75, Math.min(125, value)) / 100 : 1
}

/** Preserve the existing 3:4 look; all other ratios use the same footer proportion per output height. */
export const FOOTER_REFERENCE_HEIGHT = 4096
export function footerScaleForHeight(scale: number, height: number): number {
    if (!Number.isFinite(scale) || scale <= 0 || !Number.isFinite(height) || height <= 0)
        throw new Error('Invalid EXIF scale')
    return (scale * height) / FOOTER_REFERENCE_HEIGHT
}

export function designHeightForRatio(ratio: string): number {
    const normalized = normalizeAspectRatio(ratio)
    if (!normalized) throw new Error('Invalid output ratio')
    const [width, height] = normalized.split(':').map(Number)
    return Math.floor(4096 / Math.max(width, height)) * height
}

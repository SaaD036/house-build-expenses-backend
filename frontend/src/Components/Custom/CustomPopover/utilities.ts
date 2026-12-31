export const getDynamicZIndex = (element: HTMLElement | null): number => {
    if (!element) {
        return 1400;
    }

    let maxZIndex = 0;
    let current: HTMLElement | null = element;

    while (current && current !== document.body) {
        const zIndex = window.getComputedStyle(current).zIndex;
        const parsed = parseInt(zIndex, 10);

        if (!Number.isNaN(parsed) && parsed > maxZIndex) {
            maxZIndex = parsed;
        }

        current = current.parentElement;
    }

    return maxZIndex > 0 ? maxZIndex + 1 : 1400;
};

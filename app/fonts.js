import { Marcellus, Karla, JetBrains_Mono } from 'next/font/google';

export const displayFont = Marcellus({ subsets: ['latin'], display: 'swap', variable: '--font-display', weight: ['400'] });
export const bodyFont = Karla({ subsets: ['latin'], display: 'swap', variable: '--font-body', weight: ['300', '400', '500'] });
export const monoFont = JetBrains_Mono({ subsets: ['latin'], display: 'swap', variable: '--font-mono', weight: ['400'] });

import { create } from 'zustand';
import { persist } from 'zustand/middleware';

type OptionsState = {
	/** Gives actors without a portrait a generated identicon instead of the blank silhouette. */
	isIdenticonAvatar: boolean;
	/** Renders lines from speakers with a blank name as narration. */
	isNamelessNarration: boolean;
	setIdenticonAvatar: (value: boolean) => void;
	setNamelessNarration: (value: boolean) => void;
};

export const useOptionsStore = create<OptionsState>()(
	persist(
		set => ({
			isIdenticonAvatar: false,
			isNamelessNarration: false,
			setIdenticonAvatar: isIdenticonAvatar => set({ isIdenticonAvatar }),
			setNamelessNarration: isNamelessNarration => set({ isNamelessNarration }),
		}),
		{ name: 'log-options' },
	),
);

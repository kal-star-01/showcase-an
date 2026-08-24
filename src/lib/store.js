import { create } from 'zustand';

const useStore = create((set, get) => ({
  headerData: undefined,
  setHeaderData: (t) => set({ headerData: t }),
  footerData: undefined,
  setFooterData: (t) => set({ footerData: t }),
  navIsOpen: false,
  setNavIsOpen: (t) => set({ navIsOpen: t, overflow: !t }),
  lenis: undefined,
  setLenis: (t) => set({ lenis: t }),
  overflow: true,
  setOverflow: (t) => set({ overflow: t }),
  thresholds: {},
  addThreshold: ({ id, value }) => {
    const a = { ...get().thresholds };
    a[id] = value;
    set({ thresholds: a });
  },
  introOut: false,
  setIntroOut: (t) => set({ introOut: t }),
}));

export default useStore;

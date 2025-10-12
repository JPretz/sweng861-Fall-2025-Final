export const Stack = {
  Navigator: ({ children }: any) => <>{children}</>,
  Screen: ({ children }: any) => <>{children}</>,
};

export const Slot = () => null;

export const useRouter = () => ({
  push: jest.fn(),
  replace: jest.fn(),
  back: jest.fn(),
});

export const useSegments = () => [];

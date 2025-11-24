import { PropsWithChildren } from "react";
import { Provider } from "react-redux";
import { store } from "../state/store";
import { useHydrateStore, usePersistStore } from "../state/persistence";

const StorePersistence = ({ children }: PropsWithChildren) => {
  useHydrateStore();
  usePersistStore();
  return children;
};

export const StoreProvider = ({ children }: PropsWithChildren) => (
  <Provider store={store}>
    <StorePersistence>{children}</StorePersistence>
  </Provider>
);

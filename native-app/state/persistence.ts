import { useEffect } from "react";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { deepMerge } from "../../src/app/lib/deep-merge";
import { initialResumeState, setResume } from "../../src/app/lib/redux/resumeSlice";
import {
  initialSettings,
  setSettings,
  type Settings,
} from "../../src/app/lib/redux/settingsSlice";
import type { Resume } from "../../src/app/lib/redux/types";
import { store } from "./store";
import { useAppDispatch } from "./hooks";

const STORAGE_KEY = "open-resume-state";

export const useHydrateStore = () => {
  const dispatch = useAppDispatch();
  useEffect(() => {
    const loadState = async () => {
      try {
        const snapshot = await AsyncStorage.getItem(STORAGE_KEY);
        if (!snapshot) return;
        const parsed = JSON.parse(snapshot) as {
          resume?: Resume;
          settings?: Settings;
        };
        if (parsed.resume) {
          dispatch(setResume(deepMerge(initialResumeState, parsed.resume) as Resume));
        }
        if (parsed.settings) {
          dispatch(
            setSettings(deepMerge(initialSettings, parsed.settings) as Settings)
          );
        }
      } catch {
        // ignore hydration errors for now
      }
    };

    loadState();
  }, [dispatch]);
};

export const usePersistStore = () => {
  useEffect(() => {
    const unsubscribe = store.subscribe(() => {
      AsyncStorage.setItem(STORAGE_KEY, JSON.stringify(store.getState())).catch(
        () => undefined
      );
    });
    return unsubscribe;
  }, []);
};

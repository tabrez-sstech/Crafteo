/**
 * Redux Typed Hooks
 * Pre-typed versions of useDispatch and useSelector
 */

import { TypedUseSelectorHook, useDispatch, useSelector } from "react-redux";
import type { RootState, AppDispatch } from "./store";

/**
 * Use throughout your app instead of plain `useDispatch` and `useSelector`
 * These hooks are typed with your store's RootState and AppDispatch
 */

// Typed useDispatch hook
export const useAppDispatch: () => AppDispatch = useDispatch;

// Typed useSelector hook
export const useAppSelector: TypedUseSelectorHook<RootState> = useSelector;

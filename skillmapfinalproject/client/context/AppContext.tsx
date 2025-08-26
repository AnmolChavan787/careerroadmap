import React, { createContext, useContext, useReducer, ReactNode } from 'react';

export interface UserData {
  educationLevel: string;
  interests: string[];
  skills: string[];
  experience: string;
}

export interface RoadmapStep {
  id: string;
  title: string;
  description: string;
  timeline: string;
  resources: {
    title: string;
    url: string;
    type: 'course' | 'article' | 'video' | 'book';
  }[];
  skills: string[];
}

export interface CareerRoadmap {
  careerField: string;
  overview: string;
  totalTimeline: string;
  steps: RoadmapStep[];
}

interface AppState {
  userData: UserData | null;
  roadmap: CareerRoadmap | null;
  isGenerating: boolean;
  currentStep: number;
}

type AppAction =
  | { type: 'SET_USER_DATA'; payload: UserData }
  | { type: 'SET_ROADMAP'; payload: CareerRoadmap }
  | { type: 'SET_GENERATING'; payload: boolean }
  | { type: 'SET_CURRENT_STEP'; payload: number }
  | { type: 'RESET' };

const initialState: AppState = {
  userData: null,
  roadmap: null,
  isGenerating: false,
  currentStep: 0,
};

function appReducer(state: AppState, action: AppAction): AppState {
  switch (action.type) {
    case 'SET_USER_DATA':
      return { ...state, userData: action.payload };
    case 'SET_ROADMAP':
      return { ...state, roadmap: action.payload, isGenerating: false };
    case 'SET_GENERATING':
      return { ...state, isGenerating: action.payload };
    case 'SET_CURRENT_STEP':
      return { ...state, currentStep: action.payload };
    case 'RESET':
      return initialState;
    default:
      return state;
  }
}

const AppContext = createContext<{
  state: AppState;
  dispatch: React.Dispatch<AppAction>;
} | null>(null);

export function AppProvider({ children }: { children: ReactNode }) {
  const [state, dispatch] = useReducer(appReducer, initialState);

  return (
    <AppContext.Provider value={{ state, dispatch }}>
      {children}
    </AppContext.Provider>
  );
}

export function useApp() {
  const context = useContext(AppContext);
  if (!context) {
    throw new Error('useApp must be used within an AppProvider');
  }
  return context;
}

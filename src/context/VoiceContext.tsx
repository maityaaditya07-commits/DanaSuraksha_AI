'use client';

import React, { createContext, useContext, useState } from 'react';
import { VoiceAssistantModal } from '@/components/VoiceAssistant';

interface VoiceContextValue {
  openVoice: () => void;
  closeVoice: () => void;
}

const VoiceContext = createContext<VoiceContextValue>({
  openVoice: () => {},
  closeVoice: () => {},
});

export function VoiceProvider({ children }: { children: React.ReactNode }) {
  const [open, setOpen] = useState(false);

  return (
    <VoiceContext.Provider
      value={{
        openVoice: () => setOpen(true),
        closeVoice: () => setOpen(false),
      }}
    >
      {children}
      <VoiceAssistantModal open={open} onClose={() => setOpen(false)} />
    </VoiceContext.Provider>
  );
}

export function useVoiceAssistant() {
  return useContext(VoiceContext);
}

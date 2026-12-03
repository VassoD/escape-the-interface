import { render, type RenderResult } from '@testing-library/react';
import { vi, type Mock } from 'vitest';
import type { LevelProps } from '@/game/types';
import type { ComponentType } from 'react';

interface RenderedLevel extends RenderResult {
  onSolve: Mock<() => void>;
  onFail: Mock<(message: string) => void>;
}

export function renderLevel(Level: ComponentType<LevelProps>): RenderedLevel {
  const onSolve = vi.fn<() => void>();
  const onFail = vi.fn<(message: string) => void>();
  const rendered = render(<Level onSolve={onSolve} onFail={onFail} />);
  return { ...rendered, onSolve, onFail };
}
